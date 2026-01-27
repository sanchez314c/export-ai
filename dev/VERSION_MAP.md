# Version Map

## Repository Overview

This repository contains the AI Chat Exporter project with version history maintained in the `legacy/` folder.

## Version Summary

| Version | Type | Platforms | Status | Release Date |
|---------|------|-----------|--------|--------------|
| **1.1.0** | Chrome Extension | Gemini | **Active** | 2025-02 |
| v0.0.1 | Userscript | ChatGPT, Gemini | Archived | 2023-12 |

## Version Details

### 1.1.0 (Current/Latest)

**Location**: Repository root (`/`)

**Type**: Chrome Extension (Manifest V3)

**Platform Support**:
- Google Chrome (Primary)
- Microsoft Edge
- Brave Browser
- Other Chromium-based browsers

**Features**:
- Full chat history export with auto-scroll
- Export all chats (sidebar history)
- JSON format with metadata
- Local processing only (privacy-first)
- Progress feedback during export
- Comprehensive error handling

**Key Files**:
- `content.js` - Main extraction logic
- `popup.js` - Extension popup interface
- `popup.html` - UI layout
- `manifest.json` - Extension configuration (if present)

**Documentation**:
- [README](README.md)
- [Tech Stack](TECH-STACK.md)
- [Improvements](IMPROVEMENTS.md)

**Install**: Load unpacked in Chrome from the repository root

---

### 0.0.1 (Legacy)

**Location**: `legacy/ai-chat-exporter_v0.0.1/`

**Type**: Userscript (Tampermonkey/Greasemonkey)

**Platform Support**:
- ChatGPT
- Gemini

**Features**:
- Basic chat export
- Userscript format
- DOM-based extraction

**Key Files**:
- `ai-chat-exporter.user.js` - Main userscript
- `test-ai-chat-exporter.user.js` - Test userscript
- `reference-html-dom/` - DOM reference files
- `images/` - Screenshots and icons

**Documentation**:
- [README](legacy/ai-chat-exporter_v0.0.1/README.md)
- [CHANGELOG](legacy/ai-chat-exporter_v0.0.1/CHANGELOG.md)

**Install**: Install via Tampermonkey/Greasemonkey

---

## Migration Guide

### From v0.0.1 to v0.0.2

1. **Export any existing data** from the old version before uninstalling
2. **Uninstall the old userscript** from Tampermonkey
3. **Install the new Chrome extension**:
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Load unpacked from the repository root
4. **Verify functionality** on [gemini.google.com](https://gemini.google.com)

### Breaking Changes

- v1.1.0 is a Chrome extension, not a userscript
- v0.0.2 supports Gemini only (ChatGPT support removed)
- Different installation method required

---

## Development Workflow

### Working with Multiple Versions

**Each version is an independent project** with its own:
- Source code
- Documentation
- Tests
- Configuration

**To develop on a specific version**:

```bash
# Navigate to the version folder
cd ai-chat-exporter_v0.0.2/

# Work within that folder
# All paths are relative to the version root
```

**To compare versions**:

```bash
# Compare specific files between versions
diff ai-chat-exporter_v0.0.1/README.md ai-chat-exporter_v0.0.2/README.md

# Compare directory structures
tree ai-chat-exporter_v0.0.1/
tree ai-chat-exporter_v0.0.2/
```

---

## Archive Policy

- Older versions are kept for historical reference
- Version folders are never deleted (archival policy)
- Each version contains its complete original state
- Backup archives stored in `archive/` at repository root

---

## Future Versions

When releasing a new version:

1. **Create new folder**: `ai-chat-exporter_v0.0.3/`
2. **Copy structure** from previous version or start fresh
3. **Update this file** with new version details
4. **Mark previous version** as "Archived" or "Maintenance"
5. **Update root README.md** to point to latest version

---

*Last updated: 2025-12-25*
