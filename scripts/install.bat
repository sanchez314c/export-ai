@echo off
REM Installation helper for AI Chat Exporter (Windows)

echo === AI Chat Exporter Installation ===
echo.
echo STEPS TO INSTALL:
echo.
echo 1. Open Chrome and navigate to: chrome://extensions/
echo 2. Enable 'Developer mode' (toggle in top right)
echo 3. Click 'Load unpacked'
echo 4. Select this folder: %~dp0..
echo.
echo VERIFICATION:
echo 1. Visit https://gemini.google.com
echo 2. Look for extension icon in toolbar
echo 3. Pin the extension if needed
echo.
echo For detailed instructions, see docs/INSTALLATION.md
echo.
echo Press any key to open chrome://extensions/...
pause >nul

start chrome "" "chrome://extensions/"
