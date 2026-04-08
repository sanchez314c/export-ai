# Changelog

All notable changes to the AI Chat Exporter project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Multi-platform support (Firefox, Safari)
- Export to additional formats (PDF, Markdown)
- Chat search and filtering
- Cloud backup integration

---

## [1.1.2] - 2026-03-07

### Added
- SECURITY.md with full security policy covering permissions model, content script injection scope, data handling, and vulnerability reporting process

---

## [1.1.1] - 2026-03-07

### Changed
- Rewrote README.md from scratch with accurate export format documentation, real project structure, and working troubleshooting steps
- Updated CHANGELOG.md to follow Keep a Changelog format consistently
- Removed inaccurate JSON example from README that didn't match actual ChatGPT-format output
- Added helper scripts table and "How It Works" technical breakdown to README
- Cleaned up all documentation to remove filler language
- Fixed README project structure to include all scripts (build.bat, install.bat, clean.sh)
- Removed broken CODE_OF_CONDUCT.md link from CONTRIBUTING.md (file does not exist)
- Fixed incorrect version reference "v3.0.0" in CONTRIBUTING.md debugging section
- Corrected misleading changelog footer text

---

## [1.1.0] - 2025-02-07

### Added
- Chrome extension format (Manifest V3)
- Full chat history export with auto-scroll
- Export all chats (sidebar history)
- Progress feedback during long exports
- Enhanced error handling
- Privacy-first design (local processing)
- Complete documentation suite
- GitHub workflows for CI/CD
- Cross-platform development scripts

### Changed
- Migration from userscript to Chrome extension
- Improved DOM selectors for current Gemini interface
- Better message detection with fallback patterns

### Removed
- ChatGPT support (Gemini-only focus)
- Userscript format

---

## [0.0.1] - 2023-12-15

### Added
- Initial userscript release
- ChatGPT chat export
- Gemini chat export
- JSON format with metadata
- Basic error handling
- DOM reference files for debugging

---

## Version Summary

| Version | Date | Type | Status |
|---------|------|------|--------|
| **1.1.2** | 2026-03 | Chrome Extension (security) | **Active** |
| 1.1.1 | 2026-03 | Chrome Extension (docs) | Active |
| 1.1.0 | 2025-02 | Chrome Extension | Active |
| 0.0.1 | 2023-12 | Userscript | Archived |

---

*This changelog covers all versions of the project.*
