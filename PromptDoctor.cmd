@echo off
setlocal
set "chrome=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%chrome%" set "chrome=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
if not exist "%chrome%" (
 echo Google Chrome is required.
 pause
 exit /b 1
)
start "" "%chrome%" "--app=file:///%~dp0desktop.html" --window-size=880,720
