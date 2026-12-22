#!/usr/bin/env node
/* global process, console */
// Phase 1 of the PR-based release flow (task_1788457898992, Aaron ruling
// "pipeline: pr-flow"). Computes the next version + release notes via
// semantic-release's own Node API in --dry-run mode -- this is the safe,
// documented, side-effect-free primitive (no git write, no tag push, no npm
// publish, no GitHub release; verified this is a real behavioral guarantee
// of dry-run, not something this script has to enforce itself). Bumps
// package.json and CHANGELOG.md locally so the caller workflow can commit
// them to a PR branch instead of semantic-release's own @semantic-release/git
// pushing straight to protected main (GH006).
//
// Writes GITHUB_OUTPUT keys: release_needed, version. Notes are written to
// CHANGELOG.md directly (same as @semantic-release/changelog would) rather
// than passed through GITHUB_OUTPUT, since release notes can contain
// characters/length that don't survive that path cleanly.
//
// insertReleaseNotes is header-aware (fleet-wide changelogTitle-orphaning
// fix, 2026-10-12, CodeRabbit catch on the sweep that first tried fixing
// this via .releaserc.json's changelogTitle alone): dryRun:true skips
// semantic-release's own `prepare` lifecycle step entirely, so
// @semantic-release/changelog's changelogTitle-aware insert logic never
// runs in this flow -- changelogTitle config has zero effect here. This
// function is what actually has to recognize an existing title/preamble/
// Unreleased scaffold, remove the Unreleased marker (keeping any manual notes under it), and keep new notes
// below the remaining header instead of prepending at column zero.
import semanticRelease from "semantic-release";
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export function insertReleaseNotes(notes, existing) {
  if (!existing) {
    return `${notes}\n`;
  }
  // A real release heading can be linked ("## [X.Y.Z](...)") or bare/unlinked
  // ("## X.Y.Z" / "# X.Y.Z (date)"). Anything before the first heading is
  // release scaffold, including an optional Unreleased section.
  const headingRe = /^#{1,2} (?:\[\d+\.\d+\.\d+\](?:\([^)]*\))?|\d+\.\d+\.\d+)(?:\s|$)/m;
  const match = headingRe.exec(existing);
  if (!match) {
    // No release heading anywhere -- header-only scaffold with no releases
    // yet, or an unrecognized shape. Append after whatever's there rather
    // than guessing further.
    return `${existing.trimEnd()}\n\n${notes}\n`;
  }
  if (match.index === 0) {
    // No scaffold before the first entry -- original prepend behavior,
    // unchanged for any repo that doesn't have this header pattern.
    return `${notes}\n\n${existing}`.trimEnd() + "\n";
  }
  const scaffold = existing.slice(0, match.index).trimEnd();
  const rest = existing.slice(match.index);
  const unreleasedMatch = /^## \[Unreleased\]$/m.exec(scaffold);
  const header = unreleasedMatch
    ? scaffold.slice(0, unreleasedMatch.index).trimEnd()
    : scaffold;
  // Drop only the "## [Unreleased]" marker. Manual notes written under it are
  // not necessarily part of the generated notes, so keep them below the new
  // release entry instead of deleting them.
  const unreleasedBody = unreleasedMatch
    ? scaffold
        .slice(unreleasedMatch.index + unreleasedMatch[0].length)
        // Drop surrounding blank lines only; keep indentation so an indented
        // code block at the start of the manual notes stays intact.
        .replace(/^\s*\n/, "")
        .replace(/\s+$/, "")
    : "";

  return (
    `${header ? `${header}\n\n` : ""}${notes.trimEnd()}\n\n` +
    `${unreleasedBody ? `${unreleasedBody}\n\n` : ""}${rest}`
  ).trimEnd() + "\n";
}

async function main() {
  const result = await semanticRelease({ dryRun: true, ci: false });

  const githubOutput = process.env.GITHUB_OUTPUT;
  if (!result) {
    console.log("No release needed.");
    if (githubOutput) appendFileSync(githubOutput, "release_needed=false\n");
    process.exit(0);
  }

  const { version, notes } = result.nextRelease;
  console.log(`Next release: ${version}`);

  // Bump package.json without creating a git tag or committing -- pure file
  // write, same command @semantic-release/npm uses internally for this step.
  execSync(`npm version ${version} --no-git-tag-version --allow-same-version`, {
    stdio: "inherit",
  });

  const changelogPath = "CHANGELOG.md";
  let existing = "";
  try {
    existing = readFileSync(changelogPath, "utf8");
  } catch {
    // No CHANGELOG.md yet -- fine, this is the first entry.
  }
  writeFileSync(changelogPath, insertReleaseNotes(notes, existing));

  if (githubOutput) {
    appendFileSync(githubOutput, "release_needed=true\n");
    appendFileSync(githubOutput, `version=${version}\n`);
  }
}

// Compare import.meta.url to the encoded filesystem URL for argv[1] via
// pathToFileURL, so paths containing spaces or "#" are handled correctly.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
