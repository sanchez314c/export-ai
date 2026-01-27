#!/bin/bash
# Installation helper for AI Chat Exporter
# Provides instructions for loading unpacked extension

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "=== AI Chat Exporter Installation ==="
echo ""
echo "Project location: $PROJECT_ROOT"
echo ""
echo "STEPS TO INSTALL:"
echo ""
echo "1. Open Chrome and navigate to: chrome://extensions/"
echo "2. Enable 'Developer mode' (toggle in top right)"
echo "3. Click 'Load unpacked'"
echo "4. Select this folder: $PROJECT_ROOT"
echo ""
echo "VERIFICATION:"
echo "1. Visit https://gemini.google.com"
echo "2. Look for extension icon in toolbar"
echo "3. Pin the extension if needed"
echo ""
echo "For detailed instructions, see docs/INSTALLATION.md"
echo ""
echo "Press Enter to open chrome://extensions/ in Chrome..."
read

# Try to open in Chrome (macOS)
if command -v chrome-cli >/dev/null 2>&1; then
    chrome-cli open "chrome://extensions/"
elif command -v open >/dev/null 2>&1; then
    open -a "Google Chrome" "chrome://extensions/"
else
    echo "Please manually open chrome://extensions/ in Chrome"
fi
