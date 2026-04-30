@echo off
set GIT_PATH="C:\Program Files\Git\bin\git.exe"
echo Sincronizando cambios con GitHub...
%GIT_PATH% add .
%GIT_PATH% commit -m "Sincronizando cambios via Antigravity"
%GIT_PATH% push origin main
echo.
echo Proceso finalizado.
pause
