# User Guide

Complete guide for using AI Chat Exporter v0.0.2.

## Table of Contents

1. [Overview](#overview)
2. [Export Modes](#export-modes)
3. [Using the Extension](#using-the-extension)
4. [Understanding Your Data](#understanding-your-data)
5. [Tips and Best Practices](#tips-and-best-practices)

## Overview

AI Chat Exporter helps you save your Google Gemini conversations as JSON files for backup, analysis, or migration.

**Key Features:**
- Export current chat
- Export all chats (sidebar history)
- Export full history with auto-scroll
- Privacy-first (local processing only)

## Export Modes

### 1. Export Current Chat

**Best for**: Quick export of visible conversation

**What it does**:
- Exports only the currently visible conversation
- Fastest export option
- No scrolling required

**When to use**:
- Short conversations
- Quick backup
- Testing the extension

### 2. Export All Chats

**Best for**: Exporting current + sidebar history

**What it does**:
- Exports current conversation
- Exports all conversations from sidebar
- Creates multi-chat JSON file

**When to use**:
- Complete session backup
- Multiple related conversations
- Full context preservation

### 3. Export Full History

**Best for**: Complete conversation including lazy-loaded content

**What it does**:
- Automatically scrolls to load entire conversation
- Progressive loading with progress feedback
- Captures all messages (including those not initially visible)

**When to use**:
- Long conversations
- Complete archival
- Research/analysis purposes

**Note**: May take 30-60 seconds for very long conversations

## Using the Extension

### First Time Setup

1. **Install the extension** (see [Installation Guide](INSTALLATION.md))
2. **Pin the extension** to toolbar for easy access
3. **Visit** [gemini.google.com](https://gemini.google.com)
4. **Open** a conversation

### Exporting a Chat

1. Click the **AI Chat Exporter** icon
2. Select your export mode
3. Wait for processing
4. File downloads automatically

### Understanding Progress Feedback

During export, you'll see:
- **Loading...**: Extension is processing
- **Scrolling...**: Auto-loading more messages (Full History mode)
- **Exporting...**: Generating JSON file
- **Complete!**: File downloaded

## Understanding Your Data

### JSON Structure

```json
{
  "export_info": {
    "timestamp": "When export happened",
    "source": "Extension version",
    "total_chats": "Number of chats",
    "total_messages": "Total message count"
  },
  "chats": [
    {
      "id": "Unique chat ID",
      "title": "Chat title",
      "timestamp": "When chat occurred",
      "url": "Link to chat",
      "messageCount": "Messages in this chat",
      "messages": [...]
    }
  ]
}
```

### Message Format

Each message contains:
- `role`: "user" or "assistant"
- `content`: The actual text
- `timestamp`: When message was sent
- `word_count`: Word count in message

## Tips and Best Practices

### For Large Exports

1. **Use Full History mode** for complete data
2. **Be patient** - long conversations take time
3. **Don't navigate away** while exporting
4. **Check file size** - very long chats create large files

### For Regular Backups

1. **Export weekly** or monthly
2. **Use Current Chat mode** for speed
3. **Organize exports** in folders by date
4. **Keep multiple backups** in different locations

### For Data Analysis

1. **Use Full History mode** for complete data
2. **Export to JSON** for easy parsing
3. **Import to spreadsheet** or database
4. **Analyze trends** with Python/R/Excel

## Common Use Cases

### Personal Archive

Keep a personal record of your AI interactions:
- Export weekly using **Current Chat** mode
- Organize by topic or date
- Store in cloud backup

### Research Analysis

Analyze AI responses for research:
- Use **Full History** mode
- Export multiple related chats
- Parse with Python for analysis

### Content Migration

Move conversations between accounts:
- Use **All Chats** mode
- Export complete history
- Import to new platform

## FAQ

### Q: Can I export multiple chats at once?

**A**: Yes! Use "Export All Chats" mode to export current chat plus all sidebar conversations.

### Q: Why does Full History take so long?

**A**: It scrolls progressively to load lazy-loaded content. Long conversations may have hundreds of messages.

### Q: Can I edit exported JSON?

**A**: Yes! JSON is plain text. Use any text editor or JSON viewer.

### Q: Is my data private?

**A**: Yes! All processing happens locally in your browser. No data is sent to external servers.

### Q: Can I export to formats other than JSON?

**A**: Currently only JSON is supported. You can convert JSON to other formats using external tools.

---

*For technical details, see [API Reference](API.md)*
