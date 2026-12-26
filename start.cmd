@echo off
rem Opens Ofa Learns on this computer. Close this window to stop it.
cd /d "%~dp0"
where node >nul 2>nul || set "PATH=%~dp0.tools\node;%PATH%"
where node >nul 2>nul || (echo Node.js 24 or newer is required: https://nodejs.org & pause & exit /b 1)
if not exist node_modules call npm ci || (pause & exit /b 1)
call npm run dev -- --open
pause
