@echo off
REM Build script for AI Chat Exporter (Windows)
REM Creates distribution ZIP file

setlocal enabledelayedexpansion

echo Building AI Chat Exporter v0.0.2...

REM Get project root (parent of scripts directory)
set SCRIPT_DIR=%~dp0
set PROJECT_ROOT=%SCRIPT_DIR%..

REM Create dist directory
if not exist "%PROJECT_ROOT%\dist" mkdir "%PROJECT_ROOT%\dist"

REM Create ZIP using PowerShell (Windows built-in)
powershell -Command "Compress-Archive -Path '%PROJECT_ROOT%\manifest.json', '%PROJECT_ROOT%\content.js', '%PROJECT_ROOT%\popup.html', '%PROJECT_ROOT%\popup.js', '%PROJECT_ROOT%\LICENSE', '%PROJECT_ROOT%\README.md' -DestinationPath '%PROJECT_ROOT%\dist\ai-chat-exporter.zip' -Force"

echo Build complete: dist/ai-chat-exporter.zip
pause
