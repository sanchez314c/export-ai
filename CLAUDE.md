# Project: export-ai

## Overview
Chrome extension for exporting Gemini AI chat conversations. Allows users to download their chat history from Google's Gemini AI interface.

## Tech Stack
- **Extension Type**: Chrome Manifest V3
- **Languages**: JavaScript, HTML, CSS
- **Target**: Google Gemini (gemini.google.com)
- **Permissions**: activeTab, storage

## Development Commands
- Install: No build required (pure extension)
- Run: Load unpacked extension in Chrome DevTools
- Test: Manual testing in browser
- Package: Chrome Web Store upload

## Key Files
- Entry: `manifest.json` (extension manifest)
- Content Script: `content.js` (injects into Gemini pages)
- Popup: `popup.html` + `popup.js` (extension UI)
- Config: None (simple extension)

## Project Structure
- `content.js` - Main content script for chat extraction
- `popup.html/popup.js` - Extension popup interface
- `manifest.json` - Extension configuration
- `docs/` - Documentation (if exists)
- `archive/` - Local backups
- `legacy/` - Previous versions

## Notes
This is a browser extension that injects JavaScript into Google's Gemini AI pages to extract and export chat conversations. Uses Chrome extension APIs for permissions and storage.