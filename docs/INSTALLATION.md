# Installation Guide

Complete installation instructions for AI Chat Exporter v0.0.2.

## Prerequisites

- Google Chrome (recommended) or Chromium-based browser
- Chrome Developer Mode access

## Installation Steps

### Method 1: Load Unpacked (Recommended for Development)

1. **Download the extension:**
   ```bash
   git clone https://github.com/username/export-ai.git
   cd export-ai/ai-chat-exporter_v0.0.2
   ```

2. **Open Chrome Extensions:**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)

3. **Load the extension:**
   - Click "Load unpacked"
   - Select the `ai-chat-exporter_v0.0.2` folder
   - Extension will appear in your extensions list

4. **Pin the extension (optional):**
   - Click the puzzle piece icon in Chrome toolbar
   - Find "AI Chat Exporter" and click the pin icon

### Method 2: From Chrome Web Store (When Published)

1. Visit the Chrome Web Store
2. Search for "AI Chat Exporter"
3. Click "Add to Chrome"
4. Confirm installation

## Verification

1. Visit [gemini.google.com](https://gemini.google.com)
2. Open a conversation
3. Click the extension icon in your toolbar
4. You should see export options

## Troubleshooting

### Extension Not Loading?

1. Verify you're in the correct directory (`ai-chat-exporter_v0.0.2/`)
2. Check that `manifest.json` exists at the root
3. Look for errors in Chrome Extensions page
4. Try refreshing the extensions page

### Extension Icon Not Appearing?

1. Make sure Developer Mode is enabled
2. Try reloading the extension
3. Check if extension is enabled (not grayed out)
4. Pin the extension to toolbar

### "Manifest Not Valid" Error?

1. Verify you're using Chrome 88+ (Manifest V3 support)
2. Check that manifest.json is properly formatted
3. Look for syntax errors in the manifest file

## Uninstallation

1. Go to `chrome://extensions/`
2. Find "AI Chat Exporter"
3. Click "Remove"
4. Confirm removal

## Updates

### Manual Update

1. Pull latest changes: `git pull`
2. Go to `chrome://extensions/`
3. Click refresh icon on the extension card

### Automatic Update

For Chrome Web Store installations, updates happen automatically.

---

*For issues, see [Troubleshooting](TROUBLESHOOTING.md)*
