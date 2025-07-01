#!/bin/bash
# Clean build artifacts and temporary files

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "Cleaning AI Chat Exporter..."

cd "$PROJECT_ROOT"

# Remove dist directory
if [ -d "dist" ]; then
    rm -rf dist
    echo "Removed: dist/"
fi

# Remove .DS_Store files
find . -name ".DS_Store" -delete 2>/dev/null
echo "Removed: .DS_Store files"

# Remove backup files
find . -name "*.bak" -delete 2>/dev/null
find . -name "*~" -delete 2>/dev/null
echo "Removed: backup files"

echo "✅ Clean complete"
