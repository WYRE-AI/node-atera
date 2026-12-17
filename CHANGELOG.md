## [1.1.3](https://github.com/WYRE-AI/node-atera/compare/v1.1.2...v1.1.3) (2026-12-17)


### Bug Fixes

* **dependabot:** ungroup msw/vitest majors from auto-merged dev-dependencies ([#99](https://github.com/WYRE-AI/node-atera/issues/99)) ([7673eaf](https://github.com/WYRE-AI/node-atera/commit/7673eafef281431612db12fc226cbbca3f7194dc))
* **deps:** bump vite to a patched version (CVE-2026-140097) ([#121](https://github.com/WYRE-AI/node-atera/issues/121)) ([bdec715](https://github.com/WYRE-AI/node-atera/commit/bdec715a0abcfd6a7dd602de18bd5046277b47ce))
* **release:** push release/next with App token + recognize unbracketed CHANGELOG headings ([#93](https://github.com/WYRE-AI/node-atera/issues/93)) ([53f3a60](https://github.com/WYRE-AI/node-atera/commit/53f3a60ab1dd7124fe7cfaf7bc66a0b422e00737)), closes [WYRE-AI/node-domotz#52](https://github.com/WYRE-AI/node-domotz/issues/52)


## [1.1.2](https://github.com/WYRE-AI/node-atera/compare/v1.1.1...v1.1.2) (2026-10-07)


### Bug Fixes

* **release:** disable http.followRedirects on authenticated git commands ([#88](https://github.com/WYRE-AI/node-atera/issues/88)) ([51066a2](https://github.com/WYRE-AI/node-atera/commit/51066a215e64f8959c137bb3c3bbfe69fab9fe27))
* send JWT Atera API keys as Authorization Bearer ([#92](https://github.com/WYRE-AI/node-atera/issues/92)) ([f7b702b](https://github.com/WYRE-AI/node-atera/commit/f7b702b90cf824c4e6754282ea611358c152c2e7))


## [1.1.1](https://github.com/WYRE-AI/node-atera/compare/v1.1.0...v1.1.1) (2026-09-15)


### Bug Fixes

* **deps:** resolve js-yaml CVE-2026-84375 ([#86](https://github.com/WYRE-AI/node-atera/issues/86)) ([4e1c7ed](https://github.com/WYRE-AI/node-atera/commit/4e1c7ed355e516287bafa96307add6ffd7c86876))


## [Unreleased]

### Security


- Bump vite to 8.4.3 (via lockfile refresh) to fix CVE-2026-140097 / GHSA-p4f5-76q4-ffq7 in the dev server (WYREAI-2194).
- **Resolved js-yaml high-severity advisory CVE-2026-84375** (fixed in js-yaml >= 4.3.2). js-yaml is only a transitive devDependency, pulled on the 4.x line via `cosmiconfig`. Added a scoped npm `override` (`cosmiconfig` → `js-yaml ^4.3.2`) to force the patched line. `npm audit` reports 0 vulnerabilities.

# [1.1.0](https://github.com/WYRE-AI/node-atera/compare/v1.0.9...v1.1.0) (2026-09-04)


### Features

* **release:** use extracted CHANGELOG notes instead of --generate-notes ([#82](https://github.com/WYRE-AI/node-atera/issues/82)) ([1efff7d](https://github.com/WYRE-AI/node-atera/commit/1efff7d73f71f85235da53b59334f963cb66c24a)), closes [node-datto-rmm#77](https://github.com/node-datto-rmm/issues/77)


## [1.0.9](https://github.com/WYRE-AI/node-atera/compare/v1.0.8...v1.0.9) (2026-09-04)


### Bug Fixes

* **release:** add contents:read to the App token for gh pr create ([#80](https://github.com/WYRE-AI/node-atera/issues/80)) ([d4029f2](https://github.com/WYRE-AI/node-atera/commit/d4029f2d9b7e555a43db63c9843d0da414ba8582)), closes [WYRE-AI/node-crewhu#46](https://github.com/WYRE-AI/node-crewhu/issues/46)
* **release:** restore persist-credentials:false, re-auth only for release ops ([#81](https://github.com/WYRE-AI/node-atera/issues/81)) ([92e2211](https://github.com/WYRE-AI/node-atera/commit/92e22111aa473a5dc2a9910b209799631e74ddf4))
* **security:** resolve dependabot alerts via npm audit fix ([#77](https://github.com/WYRE-AI/node-atera/issues/77)) ([635ddd9](https://github.com/WYRE-AI/node-atera/commit/635ddd942bfd58ca0a7e69d520849c3fb60897d5))


## [1.0.8](https://github.com/WYRE-AI/node-atera/compare/v1.0.7...v1.0.8) (2026-08-25)


### Bug Fixes

* **deps:** ignore undici in dependabot -- nested unreachable copy in npm's bundled tree ([#72](https://github.com/WYRE-AI/node-atera/issues/72)) ([9298f7a](https://github.com/WYRE-AI/node-atera/commit/9298f7a0ce13b9d586e24151f92dd65deee9c445))
* migrate to WYRE-AI org (npm scope, ghcr namespace, registry) ([#74](https://github.com/WYRE-AI/node-atera/issues/74)) ([3094f1c](https://github.com/WYRE-AI/node-atera/commit/3094f1cc755f16ec9319871f8d261dad202b2a76))

## [1.0.7](https://github.com/WYRE-AI/node-atera/compare/v1.0.6...v1.0.7) (2026-08-06)


### Bug Fixes

* **deps:** ignore unreachable ip-address advisory in dependabot config ([#64](https://github.com/WYRE-AI/node-atera/issues/64)) ([c3249d8](https://github.com/WYRE-AI/node-atera/commit/c3249d8e3c82ec4ef6baa23b810237a6987cf36c))

## [1.0.6](https://github.com/WYRE-AI/node-atera/compare/v1.0.5...v1.0.6) (2026-07-18)


### Bug Fixes

* read HTTP response bodies exactly once ([#54](https://github.com/WYRE-AI/node-atera/issues/54)) ([82a4d6e](https://github.com/WYRE-AI/node-atera/commit/82a4d6e7faceda18de3ae1751d210c68d804c437))

## [1.0.5](https://github.com/WYRE-AI/node-atera/compare/v1.0.4...v1.0.5) (2026-07-18)


### Bug Fixes

* **tsconfig:** restore include/exclude globs ([#44](https://github.com/WYRE-AI/node-atera/issues/44)) ([56ba0aa](https://github.com/WYRE-AI/node-atera/commit/56ba0aa06156ec54357d8cd27161b60befd48b73))

## [1.0.4](https://github.com/WYRE-AI/node-atera/compare/v1.0.3...v1.0.4) (2026-06-08)


### Bug Fixes

* **security:** bump vitest + @vitest/coverage-v8 1.x -> 3.2.6 ([#28](https://github.com/WYRE-AI/node-atera/issues/28)) ([19ea1b7](https://github.com/WYRE-AI/node-atera/commit/19ea1b73c2699872803eb8585d3b19b69a4c5e9e))

## [1.0.3](https://github.com/WYRE-AI/node-atera/compare/v1.0.2...v1.0.3) (2026-05-20)


### Bug Fixes

* standardize on Node 22, harden HTTP layer, add dependabot ([#2](https://github.com/WYRE-AI/node-atera/issues/2)) ([d93bf58](https://github.com/WYRE-AI/node-atera/commit/d93bf58588888b925581ca4cfc6be53d6742ae87))

## [1.0.2](https://github.com/WYRE-AI/node-atera/compare/v1.0.1...v1.0.2) (2026-03-02)


### Bug Fixes

* require Node 22+ (semantic-release@25 compatibility) ([631a887](https://github.com/WYRE-AI/node-atera/commit/631a887a5117eb12666e409f4e7fd1f9d8b4051d))
* require Node 22+ (semantic-release@25 compatibility) ([b6a70f7](https://github.com/WYRE-AI/node-atera/commit/b6a70f75aef602e5137d7345d32d31571a2399ff))

## [1.0.1](https://github.com/asachs01/node-atera/compare/v1.0.0...v1.0.1) (2026-02-05)


### Bug Fixes

* Wrap case block with lexical declaration in braces ([a728e10](https://github.com/asachs01/node-atera/commit/a728e103a246024ec45b163afbf49614bf2ba11d))

# 1.0.0 (2026-02-05)


### Bug Fixes

* Add semantic-release configuration for GitHub Packages publishing ([7164ce7](https://github.com/asachs01/node-atera/commit/7164ce767761888ca8ece2ebc316c97854933c02))


### Features

* Initial implementation of node-atera TypeScript library ([bcc14db](https://github.com/asachs01/node-atera/commit/bcc14db42eac831e081f34673eb3b74e85e9b9e9))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Configurable request timeout (`timeoutMs`, default 30s) enforced via `AbortSignal.timeout`
- `.github/dependabot.yml` for weekly npm and GitHub Actions dependency updates

### Changed

- Standardized on a Node.js 22 baseline: CI matrix now `[22.x, 24.x]`, `tsup` target `node22`, `@types/node` bumped to `^22`
- Network/transport failures and timeouts in the HTTP layer are now converted into typed `AteraError` instances instead of throwing raw `TypeError`

### Security

- Ran `npm audit fix`; remaining advisories are confined to the bundled `npm` CLI and `esbuild`/`vite` dev tooling (transitive, dev-only, require breaking major bumps)

## [0.1.0] - 2026-02-04

### Added

- Initial release with complete Atera API v3 coverage
- Full TypeScript type definitions for all entities
- API key authentication via X-API-KEY header
- Automatic pagination with async iterators
- Built-in rate limiting (700 req/min) with configurable thresholds
- Exponential backoff retry logic for rate limit errors

#### Endpoints Implemented

- **Agents**: list, get, getByMachineName, delete, runPowerShell
- **Tickets**: full CRUD, comments, work hours, timesheets, billable durations, filters, statuses
- **Devices**: generic CRUD, HTTP monitors, SNMP devices, TCP monitors
- **Customers**: full CRUD, list agents, list alerts
- **Contacts**: full CRUD, list by customer
- **Alerts**: list, get, list by agent, list by device
- **Custom Values**: full support for agent, ticket, customer, contact, contract custom values
- **Contracts**: list, get, list by customer
- **Billing**: list invoices, get invoice
- **Rates**: full CRUD, products, expenses
- **Knowledge Base**: list articles

#### Error Handling

- `AteraError` - Base error class
- `AteraAuthenticationError` - 401 unauthorized
- `AteraNotFoundError` - 404 not found
- `AteraValidationError` - 400 bad request with validation errors
- `AteraRateLimitError` - 429 rate limit exceeded
- `AteraServerError` - 500+ server errors

### Testing

- Full test suite using Vitest and MSW for mocked HTTP responses
- Zero live API calls in tests
- Coverage targets: 80%+ lines, functions, branches, statements

[unreleased]: https://github.com/asachs01/node-atera/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/asachs01/node-atera/releases/tag/v0.1.0
