# Change Log

All notable changes to the "vscode-splunk-soar" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

## [0.0.38] - 2026-12-29

### Fixed

- Update semver to address CVE-2026-137201.
- Update parse5, domutils, and http-cache-semantics in the documentation build to address dependency vulnerabilities.

## [0.0.37] - 2026-12-14

### Fixed

- Update Axios, form-data, and tar to address dependency vulnerabilities.
- Check that the release tag matches the packaged extension version before publishing.

### Changed

- Use npm for extension and documentation development, CI, and releases.
- Use Node.js 24 LTS for development, CI, and releases.
- Upgrade the App Wizard template engine to EJS 7 and the extension compiler to TypeScript 6.

## [0.0.35] - 2026-11-19

### Fixed

- Upgrade axios, follow-redirects, fast-uri, and packaging dependencies to patched versions.
- Fix playbook request selection for the updated axios types.

### Changed

- Upgrade the App Wizard and documentation site to React 19.
- Require Node.js 26.13.1 LTS for development and CI, with Yarn 1.22.22 and Corepack 0.36.0.
- Upgrade Babel, ESLint, webpack tooling, and the documentation video player.
- Pin GitHub Actions to commit SHAs and the CI runner to Ubuntu 24.04.
