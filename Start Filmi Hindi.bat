@echo off
rem Starts the small video helper (so YouTube can play inside the course), then opens the course
rem in Microsoft Edge, which has natural Hindi voices built in.
start "" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0assets\player\serve.ps1"
start "" msedge "%~dp0index.html"
if errorlevel 1 start "" "%~dp0index.html"
