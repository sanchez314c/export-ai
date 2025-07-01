#!/bin/bash
# Build script for AI Chat Exporter
# Creates distribution ZIP file

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "Building AI Chat Exporter v0.0.2..."

# Get version from manifest
VERSION=$(grep '"version"' "$PROJECT_ROOT/manifest.json" | head -1 | awk -F'"' '{print $4}')

# Create dist directory
mkdir -p "$PROJECT_ROOT/dist"

# Create ZIP archive
echo "Creating distribution archive..."
cd "$PROJECT_ROOT"
zip -r "dist/ai-chat-exporter-v$VERSION.zip" \
    manifest.json \
    content.js \
    popup.html \
    popup.js \
    LICENSE \
    README.md \
    -x "*.git*" \
    -x "*DS_Store*" \
    -x "dist/*" \
    -x "archive/*" \
    -x "scripts/*" \
    -x "docs/*" \
    -x "src/*"

echo "✅ Build complete: dist/ai-chat-exporter-v$VERSION.zip"
echo "File size: $(du -h "dist/ai-chat-exporter-v$VERSION.zip" | cut -f1)"
