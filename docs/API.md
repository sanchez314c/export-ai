# API Reference

Chrome Extension API reference for AI Chat Exporter v0.0.2.

## Extension API

### Main Export Function

```javascript
// Export current chat
exportCurrentChat()

// Export all chats (sidebar history)
exportAllChats()

// Export with auto-scroll (full history)
exportFullHistory()
```

### Message Extraction

```javascript
// Extract messages from DOM
extractMessages(domElement)

// Parse individual message
parseMessage(messageElement)

// Get chat metadata
getChatMetadata()
```

### Data Structures

#### Export Format

```javascript
{
  "export_info": {
    "timestamp": "2024-01-20T10:30:00.000Z",
    "source": "AI Chat Exporter v0.0.2",
    "total_chats": 1,
    "total_messages": 10
  },
  "chats": [
    {
      "id": "current-chat-1234567890",
      "title": "Chat Title",
      "timestamp": "2024-01-20T10:30:00.000Z",
      "url": "https://gemini.google.com/chat/...",
      "messageCount": 10,
      "messages": [
        {
          "role": "user|assistant",
          "content": "Message text",
          "timestamp": "2024-01-20T10:30:00.000Z",
          "word_count": 150
        }
      ]
    }
  ]
}
```

#### Message Schema

| Field | Type | Description |
|-------|------|-------------|
| role | string | "user" or "assistant" |
| content | string | Message text content |
| timestamp | string | ISO 8601 timestamp |
| word_count | number | Word count in message |

## Chrome Extension APIs Used

### chrome.tabs

```javascript
// Query current tab
chrome.tabs.query({active: true, currentWindow: true})

// Execute script in tab
chrome.scripting.executeScript({
  target: {tabId: tabId},
  files: ['content.js']
})
```

### chrome.downloads

```javascript
// Download JSON file
chrome.downloads.download({
  url: URL.createObjectURL(blob),
  filename: `chat-export-${date}.json`,
  saveAs: true
})
```

### chrome.storage

```javascript
// Save settings
chrome.storage.local.set({key: value})

// Retrieve settings
chrome.storage.local.get(['key'], (result) => {
  console.log(result.key)
})
```

## DOM Selectors

### Gemini Chat Selectors

```javascript
// Chat container
const chatContainer = document.querySelector('[data-test-id="chat-container"]')

// Individual messages
const messages = document.querySelectorAll('[data-test-id="user-turn"], [data-test-id="model-turn"]')

// Message content
const content = message.querySelector('[data-test-id="bubble-content"]')
```

## Utility Functions

### Text Processing

```javascript
// Clean and format text
function cleanText(text) {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\\n/g, ' ')
    .trim()
}

// Remove markdown artifacts
function removeMarkdownArtifacts(text) {
  return text
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim()
}
```

### Export Helpers

```javascript
// Generate filename with date
function generateFilename(prefix = 'chat-export') {
  const date = new Date().toISOString().split('T')[0]
  return `${prefix}-${date}.json`
}

// Download JSON file
function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json'
  })
  const url = URL.createObjectURL(blob)
  chrome.downloads.download({
    url: url,
    filename: filename
  })
}
```

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| No messages found | DOM structure changed | Update selectors |
| Permission denied | Missing permissions | Check manifest.json |
| Download failed | File system issue | Try different filename |

### Error Codes

```javascript
const ERROR_CODES = {
  NO_MESSAGES: 'NO_MESSAGES',
  DOM_CHANGED: 'DOM_CHANGED',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  DOWNLOAD_FAILED: 'DOWNLOAD_FAILED'
}
```

## Manifest V3 Structure

```json
{
  "manifest_version": 3,
  "name": "AI Chat Exporter",
  "version": "0.0.2",
  "description": "Export Gemini chats to JSON",
  "permissions": ["activeTab", "storage", "downloads"],
  "host_permissions": ["https://gemini.google.com/*"],
  "action": {
    "default_popup": "popup.html"
  },
  "content_scripts": [
    {
      "matches": ["https://gemini.google.com/*"],
      "js": ["content.js"]
    }
  ]
}
```

## Extension Events

### Message Passing

```javascript
// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'export') {
    exportChat(request.mode)
    sendResponse({status: 'success'})
  }
})
```

---

*For usage examples, see [User Guide](USER_GUIDE.md)*
