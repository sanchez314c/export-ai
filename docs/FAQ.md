# Frequently Asked Questions (FAQ)

**Project:** Gemini Chat Exporter
**Version:** 1.1.0

---

## General Questions

### What does this extension do?

This Chrome extension exports your chat history from Google Gemini (gemini.google.com) to JSON format. It automatically scrolls through your conversations, extracts all messages, and downloads them as a file.

### Is my data sent anywhere?

**No.** All processing happens locally in your browser. The extension:
- Runs entirely on your machine
- Does not make network requests to external servers
- Does not collect or transmit your chat data
- Only reads what is displayed in your browser

### Does Google know I'm using this?

The extension runs client-side and does not interact with Google's servers beyond loading the Gemini page normally. It acts like a user scrolling through chats.

---

## Installation & Setup

### How do I install this extension?

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked"
5. Select the folder containing `manifest.json`

### Do I need to restart Chrome?

No. After loading the extension, it's immediately active.

### Where is the extension icon?

The extension icon appears in Chrome's toolbar. If you don't see it:
1. Click the puzzle piece icon (extensions menu)
2. Pin "Gemini Chat Exporter" to your toolbar

---

## Usage

### How do I export my chats?

1. Go to [gemini.google.com](https://gemini.google.com)
2. Open a conversation you want to export
3. Click the extension icon in your toolbar
4. Click "Export Chat" button
5. Wait for the export to complete
6. The JSON file will download automatically

### Can I export all chats at once?

Currently, the extension exports the **currently open conversation**. To export all chats:
1. Open each conversation individually
2. Run the export for each one
3. Combine the JSON files manually if needed

### What format is the exported file?

The export is a **JSON file** containing:
- Chat title
- Timestamps
- All messages (user and assistant)
- Message metadata

Example structure:
```json
{
  "title": "Chat Title",
  "exportDate": "2025-02-07T18:00:00Z",
  "messages": [
    {
      "role": "user",
      "content": "Your message",
      "timestamp": "2025-02-07T17:30:00Z"
    },
    {
      "role": "assistant",
      "content": "AI response",
      "timestamp": "2025-02-07T17:30:05Z"
    }
  ]
}
```

---

## Troubleshooting

### The extension isn't working

**Check:**
1. You're on `https://gemini.google.com/*` (not http)
2. Developer mode is enabled in `chrome://extensions/`
3. No errors appear in the extension card
4. Chrome's console (F12) doesn't show errors

### "Export Chat" button does nothing

**Possible causes:**
- No conversation is open (open a chat first)
- The page hasn't fully loaded (wait a few seconds)
- Chrome restricted the extension (check permissions)
- Gemini's UI changed (extension may need update)

### Export stops halfway

The extension auto-scrolls to load messages. If it stops:
1. Manually scroll down to trigger more messages
2. Click "Export" again
3. Check if you've reached the beginning of the conversation

### "Could not load extension" error

**Solutions:**
- Verify all files exist (manifest.json, content.js, popup.html, popup.js)
- Check `manifest.json` has valid JSON syntax
- Ensure you selected the correct folder when loading

---

## Compatibility

### Does this work with other AI chat sites?

**Currently:** Google Gemini only

**Previous version (v0.0.1):** Supported ChatGPT and Gemini (as a userscript)

### Which browsers are supported?

| Browser | Support | Notes |
|---------|---------|-------|
| Google Chrome | ✅ Full | Primary target |
| Microsoft Edge | ✅ Full | Chromium-based |
| Brave | ✅ Full | Chromium-based |
| Opera | ✅ Full | Chromium-based |
| Firefox | ❌ No | Manifest V3 differences |
| Safari | ❌ No | Different extension system |

### Will this work on mobile?

Chrome extensions do not work on mobile browsers (Android Chrome, iOS Safari). This extension is for desktop Chrome only.

---

## Privacy & Security

### Does this extension access my other data?

**Permissions requested:**
- `activeTab`: Only access the active Gemini tab
- `storage`: Store extension settings locally

The extension **cannot**:
- Read your passwords
- Access other websites
- Access other Chrome tabs
- Send data to external servers

### Is my chat history stored?

No. The extension:
- Does not store or cache your chats
- Only temporarily holds data during export
- Deletes data after the JSON file downloads

### Can Google detect this extension?

Technically, yes (it's a browser extension), but Google does not block or restrict this type of client-side automation. The extension behaves like a user scrolling and reading content.

---

## Development

### Can I modify this extension?

Yes! This is open-source software. Feel free to:
- Fork the repository
- Make changes for personal use
- Submit pull requests for improvements

See [DEVELOPMENT.md](DEVELOPMENT.md) for setup instructions.

### How do I report bugs?

Report issues via GitHub Issues with:
- Chrome version
- Extension version
- Steps to reproduce
- Error messages (if any)

---

## Future Features

### Planned improvements

- Export all chats in one click
- Export to Markdown format
- Export to PDF
- Search/filter exported chats
- Merge multiple chat exports

See [IMPROVEMENTS.md](IMPROVEMENTS.md) for the full roadmap.

---

## Legal & Terms

### Is this allowed by Google's Terms of Service?

This extension helps you export **your own** data from Gemini. It does not:
- Violate copyright
- Bypass paywalls
- Automate interactions with Google's servers
- Access unauthorized data

However, Google's Terms of Service may change. Use at your own discretion.

### Can I share exported chats?

Yes, the exported data is **yours**. You can:
- Keep it for personal records
- Share conversations (your content)
- Use it for analysis

**Be mindful** of:
- Sensitive information in chats
- Copyright of AI-generated content
- Privacy of other parties (if sharing)

---

*Last updated: 2025-02-07*
