# Development Guide

Developer documentation for AI Chat Exporter v0.0.2.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Development Workflow](#development-workflow)
4. [Testing](#testing)
5. [Building](#building)
6. [Contributing](#contributing)

## Getting Started

### Prerequisites

- Chrome 88+ (for Manifest V3 support)
- Basic JavaScript knowledge
- Understanding of Chrome Extension APIs
- Git for version control

### Clone and Setup

```bash
# Clone repository
git clone https://github.com/username/export-ai.git
cd export-ai/ai-chat-exporter_v0.0.2

# Load in Chrome
# 1. Open chrome://extensions/
# 2. Enable "Developer mode"
# 3. Click "Load unpacked"
# 4. Select this folder
```

### Development Tools

- **Chrome DevTools**: F12 for debugging
- **Extensions Page**: chrome://extensions/ for management
- **JavaScript Console**: For logging and errors

## Project Structure

```
ai-chat-exporter_v0.0.2/
├── manifest.json          # Extension configuration
├── content.js             # Main content script
├── popup.html             # Popup UI
├── popup.js               # Popup controller
├── src/                   # Utility modules
│   ├── combine-exports.js
│   ├── debug-helper.js
│   ├── export-visible-chat.js
│   └── manual-export-helper.js
├── docs/                  # Documentation
├── assets/                # Icons and images
└── archive/               # Archived experimental code
```

## Development Workflow

### Making Changes

1. **Edit source files**
2. **Reload extension** in Chrome
   - Go to chrome://extensions/
   - Click reload icon on extension card
3. **Test changes** on gemini.google.com
4. **Iterate** based on results

### Content Script (content.js)

The main extraction logic:

```javascript
// Main entry point
function exportChat(mode) {
  const messages = extractMessages()
  const data = formatExport(messages)
  downloadJSON(data)
}

// DOM extraction
function extractMessages() {
  const selectors = {
    chatContainer: '[data-test-id="chat-container"]',
    userTurn: '[data-test-id="user-turn"]',
    modelTurn: '[data-test-id="model-turn"]'
  }
  // ... extraction logic
}
```

### Popup Controller (popup.js)

User interaction handling:

```javascript
// Event listeners
document.getElementById('export-current').addEventListener('click', () => {
  chrome.tabs.query({active: true}, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {action: 'exportCurrent'})
  })
})
```

### Updating Selectors

When Gemini UI changes:

1. Inspect new DOM structure (F12 → Elements)
2. Update selectors in content.js
3. Test with various conversation types
4. Update docs/ARCHITECTURE.md if needed

## Testing

### Manual Testing

1. **Test export modes**:
   - Current chat
   - All chats
   - Full history

2. **Test scenarios**:
   - Short conversations
   - Long conversations (scrolling)
   - Conversations with code blocks
   - Conversations with images

3. **Test edge cases**:
   - Empty chat
   - Very long messages
   - Special characters
   - Multiple languages

### Debugging

**Chrome Console**:
```javascript
// Log messages
console.log('Exporting messages:', messages)

// Debug DOM
console.log('Chat container:', document.querySelector('[data-test-id="chat-container"]'))

// Trace execution
console.trace('Export started')
```

**Extension Background**:
1. Go to chrome://extensions/
2. Click "Service worker" link
3. View console for background errors

## Building

### No Build Process

This project uses vanilla JavaScript - no build step required!

### For Distribution

1. **Zip the extension folder**:
   ```bash
   cd ai-chat-exporter_v0.0.2
   zip -r ../ai-chat-exporter-v0.0.2.zip . -x "*.git*" "*DS_Store*"
   ```

2. **Upload to Chrome Web Store**:
   - Go to Chrome Web Store Developer Dashboard
   - Create new extension
   - Upload zip file
   - Fill in store listing details

### Version Bump

To release new version:

1. Update `manifest.json`:
   ```json
   {
     "version": "0.0.3"
   }
   ```

2. Update README.md and docs/

3. Commit changes:
   ```bash
   git add .
   git commit -m "Bump version to 0.0.3"
   git tag v0.0.3
   git push && git push --tags
   ```

## Contributing

### Code Style

- Use ES6+ syntax
- camelCase for variables and functions
- Comment complex logic
- Use strict mode

### Pull Request Process

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit PR with description

### What to Include in PR

- Clear description of changes
- Testing performed
- Screenshot if UI change
- Updated documentation

## Common Tasks

### Adding New Export Format

1. Create formatter function in content.js
2. Add UI option in popup.html
3. Wire up handler in popup.js
4. Test with sample data
5. Update docs/API.md

### Updating Selectors

1. Inspect Gemini DOM (F12)
2. Find new selectors
3. Update content.js
4. Test with multiple chats
5. Document in ARCHITECTURE.md

### Adding New Feature

1. Design feature (write issue first)
2. Implement in appropriate file
3. Add user documentation
4. Add developer documentation
5. Test thoroughly
6. Submit PR

## Troubleshooting Development Issues

### Extension Not Reloading

1. Completely remove and reload
2. Check for syntax errors in files
3. Look for console errors
4. Try closing and reopening Chrome

### Selectors Not Working

1. Verify Gemini hasn't changed
2. Check selector specificity
3. Test different conversation types
4. Use DevTools to verify elements exist

### Download Not Working

1. Check downloads permission in manifest
2. Verify chrome.downloads API is available
3. Test blob creation
4. Check browser download settings

---

*For contribution guidelines, see [CONTRIBUTING.md](../CONTRIBUTING.md)*
