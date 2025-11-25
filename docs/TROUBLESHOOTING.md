# Troubleshooting

Common issues and solutions for AI Chat Exporter v0.0.2.

## Table of Contents

1. [Installation Issues](#installation-issues)
2. [Export Problems](#export-problems)
3. [Data Issues](#data-issues)
4. [Browser Compatibility](#browser-compatibility)
5. [Getting Help](#getting-help)

## Installation Issues

### Extension Won't Load

**Symptoms**: Error message when loading unpacked extension

**Solutions**:
1. Verify you're in the correct directory (`ai-chat-exporter_v0.0.2/`)
2. Check that `manifest.json` exists at root level
3. Ensure Chrome version is 88+ (for Manifest V3 support)
4. Try refreshing the extensions page (`chrome://extensions/`)

### "Manifest Not Valid" Error

**Symptoms**: Chrome rejects manifest.json

**Solutions**:
1. Verify manifest.json is properly formatted (no syntax errors)
2. Check that `manifest_version` is set to `3`
3. Validate JSON format using [JSONLint](https://jsonlint.com/)
4. Ensure all required fields are present

### Extension Icon Not Appearing

**Symptoms**: Extension installs but icon doesn't show

**Solutions**:
1. Make sure "Developer mode" is enabled
2. Click the puzzle piece icon and pin the extension
3. Check if extension is enabled (not grayed out)
4. Try reloading the extension (click refresh icon)

## Export Problems

### "No Messages Found" Error

**Symptoms**: Extension reports no messages found

**Solutions**:
1. Make sure you're on a Gemini chat page
2. Refresh the page and try again
3. Wait for page to fully load before exporting
4. Check if Gemini's UI has changed (report issue)

### Export Stalls/Freezes

**Symptoms**: Export starts but doesn't complete

**Solutions**:
1. **For Full History**: This is normal - wait 30-60 seconds
2. Don't navigate away from the page during export
3. Check Chrome console (F12) for errors
4. Try Current Chat mode instead (faster)

### Incomplete Export

**Symptoms**: Some messages missing from export

**Solutions**:
1. Use **Full History** mode for complete export
2. Scroll manually through chat before exporting
3. Refresh page and try again
4. Check if chat has very long messages (may timeout)

### Download Fails

**Symptoms**: Processing completes but file doesn't download

**Solutions**:
1. Check Chrome's download settings
2. Ensure pop-ups are allowed for the extension
3. Try right-clicking and "Save As" on completion
4. Check available disk space

## Data Issues

### Truncated Messages

**Symptoms**: Message content is cut off

**Solutions**:
1. This is usually a Gemini UI limitation
2. Try Full History mode for complete loading
3. Report issue if reproducible

### Incorrect Formatting

**Symptoms**: JSON structure looks wrong

**Solutions**:
1. Validate JSON using [JSONLint](https://jsonlint.com/)
2. Check if Gemini UI has changed
3. Report issue with screenshot

### Missing Code Blocks

**Symptoms**: Code blocks not preserved

**Solutions**:
1. Code blocks should be preserved in content field
2. Check if code block formatting changed in Gemini
3. Report issue with example

## Browser Compatibility

### Not Working on Brave

**Symptoms**: Extension fails on Brave browser

**Solutions**:
1. Ensure Brave is up-to-date (Chromium-based)
2. Enable "Shields down" for gemini.google.com
3. Allow extension in private windows
4. Try standard Chrome for comparison

### Not Working on Edge

**Symptoms**: Extension fails on Microsoft Edge

**Solutions**:
1. Ensure Edge is Chromium-based version
2. Enable extensions from other stores
3. Check Edge's extension permissions
4. Try Chrome for comparison

### Firefox Not Supported

**Symptoms**: Extension won't install on Firefox

**Explanation**: Firefox uses WebExtension format (different from Chrome)

**Solutions**:
1. Use Chrome, Edge, or Brave instead
2. Firefox version would require separate build
3. Consider using Firefox with Chrome Extension Helper

## Debug Mode

### Enable Debug Logging

1. Open Chrome DevTools (F12)
2. Go to Console tab
3. Run export operation
4. Look for log messages and errors

### Check Extension Background

1. Go to `chrome://extensions/`
2. Find "AI Chat Exporter"
3. Click "Service worker" or "background page"
4. Check console for errors

## Getting Help

### Before Reporting Issues

1. Check this troubleshooting guide
2. Search existing [GitHub Issues](../../issues)
3. Try basic fixes (refresh, reinstall)
4. Gather information (Chrome version, error messages)

### When Reporting Issues

Include:
- Chrome version (`chrome://version/`)
- Extension version (v0.0.2)
- Error messages (screenshots helpful)
- Steps to reproduce
- Expected vs actual behavior

### Contact

- **GitHub Issues**: [Report a bug](../../issues/new)
- **Documentation**: See [full docs](README.md)

---

*Still having issues? See [Development Guide](DEVELOPMENT.md)*
