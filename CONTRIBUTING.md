# Contributing to Gemini Chat Exporter

Thanks for considering a contribution to this project.

## Project Structure

The extension lives at the repository root — there are no subdirectories to navigate into. The core files are:

```
export-ai/
├── manifest.json     # Extension config (Manifest V3)
├── content.js        # Chat extraction logic, DOM parsing, ChatGPT format converter
├── popup.html        # Extension popup UI
├── popup.js          # Popup event handlers and status messaging
├── src/              # Console helper scripts (not part of the extension package)
│   ├── combine-exports.js
│   ├── debug-helper.js
│   ├── export-visible-chat.js
│   └── manual-export-helper.js
└── legacy/           # v0.0.1 userscript (archived, read-only)
```

## How to Contribute

### Reporting Bugs

1. Check [existing issues](../../issues) to avoid duplicates
2. Use a clear title: `Bug: description of problem`
3. Include:
   - Browser name and version (Chrome, Edge, Brave)
   - Extension version (check manifest.json)
   - Steps to reproduce
   - Expected vs actual behavior
   - Console errors (F12 → Console)
   - Screenshots if helpful

### Suggesting Features

1. Check existing issues and PRs first
2. Describe the use case and why it matters
3. Keep scope focused — the extension is intentionally minimal

### Submitting Changes

1. **Fork the repository**
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Load the extension in Chrome for testing:**
   ```
   chrome://extensions/ → Enable Developer Mode → Load unpacked → select repo root
   ```
4. **Make your changes**
5. **Test thoroughly on gemini.google.com**
6. **Update documentation** if your change affects behavior
7. **Update CHANGELOG.md** under `[Unreleased]`
8. **Commit with a clear message** (see format below)
9. **Push and open a PR**

## Code Style

### JavaScript

- ES6+ syntax (`const`, `let`, arrow functions, `async/await`)
- `camelCase` for variables and functions
- `PascalCase` for constructors/classes
- Descriptive names — no `x`, `temp`, or single-letter variables
- Comment complex logic, especially DOM selector chains
- Prefer `innerText` over `textContent` when dealing with display text

### Example

```javascript
// Good
async function extractChatMessages() {
  const messageItems = document.querySelectorAll('user-query, model-response');
  const messages = [];

  for (const item of messageItems) {
    const content = item.innerText?.trim();
    if (content) {
      messages.push({ role: item.tagName.toLowerCase() === 'user-query' ? 'user' : 'assistant', content });
    }
  }

  return messages;
}

// Bad
async function extract(x) {
  let m = [];
  for (let i of x) m.push(i);
  return m;
}
```

## Testing

### Manual Testing Checklist

Before submitting a PR:

- [ ] Extension loads in `chrome://extensions/` without errors
- [ ] Popup opens when clicking the extension icon
- [ ] "Export Full Chat History" works on a real Gemini conversation
- [ ] "Export All Chats" works (navigates sidebar)
- [ ] Long conversations (50+ messages) export completely
- [ ] JSON output is valid and contains all messages
- [ ] Error messages display correctly for edge cases
- [ ] No console errors in content script or popup
- [ ] Tested in Chrome (required) and Edge/Brave (recommended)

### Testing Setup

```bash
# 1. Clone and navigate to the repo root (no subdirectory needed)
git clone https://github.com/sanchez314c/export-ai.git
cd export-ai

# 2. Load in Chrome
# chrome://extensions/ → Developer Mode → Load unpacked → select this folder

# 3. Open a Gemini conversation and test both export modes
```

### Debugging

```bash
# Content script logs — open DevTools on gemini.google.com
# Look for: "Gemini Chat Exporter loaded..."

# Popup logs — right-click extension icon → Inspect popup

# Key log patterns to watch:
# "Found X chats in sidebar"
# "Extracted chat with X messages: title"
# "✅ Chat loaded with messages"
```

## Commit Message Format

Use conventional commit format:

```
<type>: <description>

Types: feat | fix | docs | refactor | test | chore
```

Examples:
```
feat: add markdown export format option
fix: handle empty sidebar gracefully when no chats exist
docs: update selector documentation in ARCHITECTURE.md
```

## Pull Request Guidelines

- Keep PRs focused on one thing
- Include screenshots if the popup UI changes
- Reference any related issues (`Closes #123`)
- Make sure the PR template is filled out

## DOM Selector Notes

Gemini's DOM is subject to change. Current working selectors (as of v1.1.0):

- **User messages**: `user-query` (custom element)
- **AI responses**: `model-response` (custom element)
- **User message content**: `div.query-content`
- **AI response content**: `message-content`
- **Sidebar chats**: `[data-test-id="conversation"]`
- **Selected chat title**: `[data-test-id="conversation"].selected .conversation-title`

When Gemini updates their UI and these break, inspect the new DOM with DevTools and update `content.js`. Document the new selectors here.

## Code of Conduct

- Be respectful and professional
- Accept constructive criticism
- Focus on what's best for the project
- Show empathy towards other contributors

If you have questions about acceptable behavior, open an issue and we'll clarify.

---

Questions? Open an issue with the `question` label.
