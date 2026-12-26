@echo off
rem Uploads the saved version of the site to GitHub, which then tests and publishes it.
cd /d "%~dp0"
set "PATH=%ProgramFiles%\Git\cmd;%PATH%"
echo Uploading Ofa Learns to GitHub...
echo If a GitHub window shows a code, open https://github.com/login/device and type the code there.
echo.
git push -u origin main
if errorlevel 1 (echo. & echo NOT UPLOADED. Please copy the text above and send it to Claude.) else (echo. & echo DONE. The site updates in a few minutes: https://kgumru.github.io/ofalearn/)
echo.
pause
