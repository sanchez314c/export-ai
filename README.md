> **IN PROGRESS. USE AT YOUR OWN RISK.**
> This project is unfinished and changes without notice.

# Gemini Chat Exporter

A Chrome extension that exports your Google Gemini conversations to JSON. The exported data uses ChatGPT's conversation format, making it compatible with tools like BoltAI and other apps that import ChatGPT exports.

## What It Does

You open Gemini, click the extension icon, and pick one of two export modes:

- **Export Full Chat History** -- Grabs the currently open conversation. Auto-scrolls to load the entire chat (even lazy-loaded messages that haven't rendered yet), then downloads it as a JSON file.
- **Export All Chats** -- Walks through every conversation listed in your Gemini sidebar, clicks into each one, extracts the messages, and bundles them all into a single JSON download.

Everything runs locally in your browser. No data leaves your machine.

## Installation

There's no build step. This is a plain Chrome extension you load directly.

1. Clone or download this repo
2. Open Chrome and go to `chrome://extensions/`
3. Turn on **Developer mode** (toggle in the top right)
4. Click **Load unpacked**
5. Select the repo folder (the one with `manifest.json` in it)
6. Pin the extension from the puzzle-piece icon in the toolbar

Works on any Chromium browser -- Chrome, Edge, Brave, Arc, etc. Does not work on Firefox or Safari (different extension formats).

## Usage

1. Go to [gemini.google.com](https://gemini.google.com) and open a conversation
2. Click the Gemini Chat Exporter icon in your toolbar
3. Pick your export mode:
   - **Export Full Chat History** for the current conversation
   - **Export All Chats** to grab everything in the sidebar
4. Wait for it to finish (long chats can take 30-60 seconds due to auto-scrolling)
5. A JSON file downloads automatically, named with the current date

### Export Format

The output is ChatGPT-compatible JSON. Each conversation gets converted to ChatGPT's `mapping` tree structure with proper `conversation_id`, message nodes, parent/child relationships, and timestamps. This means you can import the file directly into BoltAI or any tool that reads ChatGPT export format.

Example structure (simplified):

```json
[
  {
    "conversation_id": "abc123...",
    "title": "Your chat title",
    "create_time": 1706234000,
    "mapping": {
      "root-node-id": {
        "id": "root-node-id",
        "message": { "author": { "role": "system" }, "content": { "parts": [""] } },
        "parent": null,
        "children": ["first-message-id"]
      },
      "first-message-id": {
        "id": "first-message-id",
        "message": { "author": { "role": "user" }, "content": { "parts": ["Your question here"] } },
        "parent": "root-node-id",
        "children": ["response-id"]
      }
    }
  }
]
```

## Helper Scripts

The `src/` folder has standalone scripts you can paste into your browser console if the extension isn't working or you need more control:

| Script | What it does |
|--------|-------------|
| `export-visible-chat.js` | Quick and dirty export of whatever's on screen right now |
| `manual-export-helper.js` | Full export with scroll-loading and ChatGPT format conversion |
| `combine-exports.js` | Merges multiple exported JSON files into one |
| `debug-helper.js` | Dumps Gemini's DOM structure to the console for debugging selectors |

## Project Structure

```
export-ai/
├── manifest.json        # Chrome extension config (Manifest V3)
├── content.js           # Content script -- injected into Gemini pages
├── popup.html           # Extension popup UI
├── popup.js             # Popup click handlers and status display
├── src/                 # Console helper scripts (not part of the extension)
│   ├── combine-exports.js
│   ├── debug-helper.js
│   ├── export-visible-chat.js
│   └── manual-export-helper.js
├── scripts/             # Build, install, and clean scripts
│   ├── build.sh / build.bat
│   ├── install.sh / install.bat
│   └── clean.sh
├── docs/                # Additional documentation (architecture, API, FAQ, etc.)
├── legacy/              # v0.0.1 userscript (archived)
├── examples/            # Sample exported JSON files
└── archive/             # Backups and old experimental code
```

## Tech Stack

- **Type**: Chrome Extension (Manifest V3)
- **Language**: JavaScript (ES6+), HTML, CSS
- **Build**: None required -- load unpacked and go
- **APIs**: Chrome Extensions API (`activeTab`, `storage`, `runtime.onMessage`)
- **Target site**: `gemini.google.com`
- **DOM parsing**: Native JS (`querySelectorAll` against Gemini's custom elements like `user-query` and `model-response`)

## How It Works

1. `content.js` is injected into any `gemini.google.com` page via the manifest's `content_scripts` config
2. When you click an export button in the popup, `popup.js` sends a message to `content.js` via `chrome.tabs.sendMessage`
3. `content.js` scrolls the page to force-load all lazy-loaded messages
4. It finds all `user-query` and `model-response` elements in the DOM and extracts the text
5. The raw messages get converted to ChatGPT's conversation format (with UUIDs, mapping tree, timestamps)
6. The JSON is written to a Blob and triggers a file download

For the "Export All Chats" mode, the script finds sidebar conversation items (`[data-test-id="conversation"]`), clicks each one, waits for it to load, extracts the messages, then moves on to the next.

## Troubleshooting

**Extension not doing anything?**
- Make sure you're on `gemini.google.com` (not a different Google site)
- Refresh the page after installing the extension
- Check the browser console (F12) for errors

**Messages missing from export?**
- The auto-scroll needs time. Long conversations (100+ messages) may need 30-60 seconds.
- If scroll detection fails, try the manual helper script from `src/manual-export-helper.js`

**"Export All Chats" only grabs some conversations?**
- The sidebar must be visible and scrolled to show all chats
- Gemini may lazy-load sidebar items too. Scroll the sidebar first, then export.

**Selectors broken after a Gemini update?**
- Google changes the DOM periodically. Run `src/debug-helper.js` in the console to see the current page structure, then update the selectors in `content.js`.

## Privacy

- All processing is local. Nothing leaves your browser.
- No external API calls. No analytics. No tracking.
- The extension only requests `activeTab` and `storage` permissions.
- Source code is right here -- read it yourself.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on submitting bugs, features, and pull requests.

## License

MIT License. See [LICENSE](LICENSE) for the full text.

## Author

**J. Michaels**
GitHub: [sanchez314c](https://github.com/sanchez314c)
Repository: [github.com/sanchez314c/export-ai](https://github.com/sanchez314c/export-ai)

---

**Note**: Google updates the Gemini interface from time to time, which can break the DOM selectors this extension relies on. If exports stop working after a Gemini update, file an issue and we'll update the selectors.
