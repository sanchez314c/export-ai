#!/bin/bash
#
# Export AI - Linux Development Runner
# Chrome Extension for Gemini Chat Export
#

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "=== Export AI - Chrome Extension Development ==="
echo ""
echo "This is a Chrome browser extension project."
echo ""
echo "To run in development mode:"
echo "1. Open Google Chrome"
echo "2. Go to chrome://extensions/"
echo "3. Enable 'Developer mode' (top right)"
echo "4. Click 'Load unpacked' button"
echo "5. Select this project folder: $PWD"
echo ""
echo "The extension will be loaded and ready for testing."
echo ""
echo "For production deployment:"
echo "1. Package the extension in Chrome Web Store"
echo "2. Upload to Chrome Web Store Developer Dashboard"
echo ""

# Check if Chrome is available
if command -v google-chrome &> /dev/null; then
    echo "✓ Google Chrome detected"
    echo "→ Run: google-chrome --load-extension=\"$PWD\""
elif command -v chromium-browser &> /dev/null; then
    echo "✓ Chromium detected"
    echo "→ Run: chromium-browser --load-extension=\"$PWD\""
else
    echo "! Chrome/Chromium not found in PATH"
    echo "  Install Chrome or add to PATH for auto-launch"
fi

echo ""
echo "Extension files:"
echo "• manifest.json - Extension configuration"
echo "• content.js - Chat extraction logic"
echo "• popup.html/js - Extension interface"