# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.1.x   | Yes       |
| < 1.1   | No        |

## Security Model

This is a Chrome extension (Manifest V3) that runs entirely in your browser. Here's how the security boundaries work.

### Permissions

The extension requests two permissions, both minimal:

- **activeTab** -- Only activates when you click the extension icon. It can't read tabs in the background or access pages you haven't interacted with.
- **storage** -- Used for local extension storage only. No remote sync.

There are no host permissions, no background service workers with broad access, and no network-related permissions.

### Content Script Injection

The content script (`content.js`) is injected only into pages matching `https://gemini.google.com/*`. It cannot run on any other site. The script reads DOM elements (specifically `user-query` and `model-response` custom elements) to extract chat text. It does not modify the page content beyond creating a temporary download link that gets removed immediately after use.

### No Remote Code Execution

The extension does not:

- Fetch or execute remote scripts
- Make any network requests (no APIs, no analytics, no telemetry)
- Use `eval()`, `new Function()`, or any dynamic code execution
- Load external resources of any kind

Everything runs from the local extension bundle. What you install is what runs.

### Data Handling

- All chat data stays in your browser. Exported JSON files are written directly to your local filesystem via a Blob download.
- No data is transmitted to any server, ever.
- The extension does not store or cache your chat data. Once the JSON file downloads, the in-memory data is discarded.
- Object URLs created for file downloads are explicitly revoked after use.

### DOM Interaction

The content script uses `querySelectorAll` to find chat elements and reads their `innerText`/`textContent`. It does not inject HTML into the page or manipulate Gemini's interface beyond:

1. Scrolling the page to trigger lazy-loading of older messages
2. Clicking sidebar conversation items (for the "Export All Chats" feature)
3. Creating and immediately removing a hidden `<a>` element to trigger file download

### What the Extension Cannot Do

- Access other tabs or windows
- Read data from sites other than gemini.google.com
- Send your data anywhere
- Run in the background when you're not using it
- Access your filesystem (beyond the standard download prompt)
- Access cookies, history, bookmarks, or other browser data

## Reporting a Vulnerability

If you find a security issue, please report it privately. Don't open a public issue.

**Preferred method:** Use [GitHub Security Advisories](https://github.com/sanchez314c/export-ai/security/advisories/new) for private disclosure. This lets us discuss and fix the issue before it becomes public.

**Contact:** J. Michaels ([@sanchez314c](https://github.com/sanchez314c) on GitHub)

### What to Include

- Description of the vulnerability
- Steps to reproduce it
- Which version you're running (check `manifest.json`)
- Any proof-of-concept code, if you have it

### Response Timeline

- **Acknowledgment**: Within 48 hours
- **Initial assessment**: Within 1 week
- **Fix or mitigation**: Depends on severity, but we aim for 30 days on critical issues

### Scope

Security reports that apply to this extension:

- Unintended data exfiltration
- Permission escalation beyond what's declared in the manifest
- Code injection through crafted chat content
- Bypassing the site restriction (running on non-Gemini pages)

Out of scope:

- Vulnerabilities in Google Gemini itself
- Browser-level Chrome extension platform bugs
- Social engineering attacks
- Issues requiring physical access to the machine
