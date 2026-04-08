@echo off
REM Export AI - Windows Development Runner
REM Chrome Extension for Gemini Chat Export

echo === Export AI - Chrome Extension Development ===
echo.
echo This is a Chrome browser extension project.
echo.
echo To run in development mode:
echo 1. Open Google Chrome
echo 2. Go to chrome://extensions/
echo 3. Enable 'Developer mode' (top right)
echo 4. Click 'Load unpacked' button
echo 5. Select this project folder: %CD%
echo.
echo The extension will be loaded and ready for testing.
echo.

REM Check if Chrome is available
where chrome >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ Google Chrome detected
    echo → Run: chrome --load-extension="%CD%"
) else (
    where "C:\Program Files\Google\Chrome\Application\chrome.exe" >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo ✓ Google Chrome detected in Program Files
        echo → Manual: Load unpacked extension in chrome://extensions/
    ) else (
        echo ! Chrome not found - install from https://www.google.com/chrome/
    )
)

echo.
echo Extension files:
echo • manifest.json - Extension configuration
echo • content.js - Chat extraction logic
echo • popup.html/js - Extension interface