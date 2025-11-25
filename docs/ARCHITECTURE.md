# Architecture

System architecture for AI Chat Exporter v0.0.2.

## Overview

AI Chat Exporter is a Chrome Extension (Manifest V3) that extracts chat conversations from Google Gemini and exports them to JSON format.

## System Design

### Components

```
┌─────────────────────────────────────────────────────────┐
│                   Chrome Browser                         │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────┐         ┌──────────────┐            │
│  │   Popup UI   │◄────────┤  content.js  │◄─── DOM     │
│  │  (popup.js)  │         │              │            │
│  └──────────────┘         └──────────────┘            │
│         │                         │                    │
│         └─────────────────────────┼──────────────┐    │
│                                 ▼              │    │
│                        ┌──────────────┐        │    │
│                        │  JSON Data   │        │    │
│                        │   Export     │        │    │
│                        └──────────────┘        │    │
│                                                  │    │
│  manifest.json (Extension Config)                │    │
└──────────────────────────────────────────────────┘
```

### Data Flow

1. **User Interaction**: User clicks extension icon → Popup UI appears
2. **Content Script Injection**: `content.js` is injected into Gemini page
3. **DOM Extraction**: Script traverses Gemini DOM to extract chat data
4. **Data Processing**: Messages are parsed and structured
5. **JSON Generation**: Data is formatted into JSON
6. **File Download**: Browser downloads JSON file

## Technology Stack

### Core Technologies

| Component | Technology |
|-----------|------------|
| Extension Type | Chrome Extension (Manifest V3) |
| Language | JavaScript (ES6+) |
| Runtime | Chrome Extension APIs |
| DOM Parsing | Native JavaScript DOM API |
| File Format | JSON |

### Chrome Extension APIs

- **activeTab**: Access current tab
- **storage**: Local settings storage
- **downloads**: File download capability
- **scripting**: Content script injection

## File Structure

```
ai-chat-exporter_v0.0.2/
├── manifest.json          # Extension configuration
├── content.js             # Main extraction logic
├── popup.html             # Popup UI layout
├── popup.js               # Popup functionality
├── src/                   # Utility scripts
│   ├── combine-exports.js
│   ├── debug-helper.js
│   ├── export-visible-chat.js
│   └── manual-export-helper.js
├── assets/                # Icons, images
├── docs/                  # Documentation
└── archive/               # Archived experimental scripts
```

## Key Modules

### content.js

**Purpose**: Main content script for extracting chat data

**Responsibilities**:
- DOM traversal and parsing
- Message extraction
- JSON formatting
- Export trigger

### popup.js

**Purpose**: Popup UI controller

**Responsibilities**:
- User interaction handling
- Export mode selection
- Progress feedback
- Error messaging

### src/ Utilities

**Purpose**: Helper scripts for specific export scenarios

**Modules**:
- `combine-exports.js`: Merge multiple exports
- `debug-helper.js`: Debugging utilities
- `export-visible-chat.js`: Export only visible messages
- `manual-export-helper.js`: Manual export assistance

## Security Considerations

### Local Processing Only

- All chat extraction happens in the browser
- No data sent to external servers
- No analytics or tracking

### Permissions

Extension requires:
- `activeTab`: Access to current Gemini tab
- `storage`: Settings persistence
- Host permissions for `https://gemini.google.com/*`

### Privacy

- No user data collection
- No third-party services
- Open source code

## Performance Considerations

### Large Conversations

- Progressive scrolling for lazy-loaded content
- Batch processing for message extraction
- Memory-efficient DOM traversal

### Export Optimization

- Streaming JSON generation
- Minimal memory footprint
- Fast file download

## Extension Constraints

### Chrome Extension Limitations

- Manifest V3 CSP restrictions
- No background service workers (uses event pages)
- Limited storage (use localStorage for large data)

### Browser Compatibility

- Chrome 88+ (Manifest V3 support)
- Microsoft Edge (Chromium-based)
- Brave Browser
- Other Chromium-based browsers

---

*For technical details, see [API Reference](API.md)*
