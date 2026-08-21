@echo off
title SURID Bangladesh Platform Launcher v1.8.0
color 0A

echo =========================================================================
echo                   SURID BANGLADESH PLATFORM v1.8.0
echo        Supporting Communities ^| Protecting Nature ^| Sustainability
echo =========================================================================
echo.
echo [1/3] Initializing Node.js Next.js Server...
echo.

:: Check if port 3000 is already listening
netstat -ano | findstr /R /C:":3000 .*LISTENING" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [INFO] Server is already running on http://localhost:3000
) else (
    echo [INFO] Starting Next.js development server in the background...
    start "SURID Bangladesh Server" cmd /k "npm run dev"
    echo [INFO] Waiting for server initialization...
    timeout /t 4 /nobreak >nul
)

echo.
echo [2/3] Launching Web Browser...
echo [INFO] Opening Public Website: http://localhost:3000
start http://localhost:3000

timeout /t 1 /nobreak >nul

echo [INFO] Opening Admin Portal:   http://localhost:3000/admin/login
start http://localhost:3000/admin/login

echo.
echo =========================================================================
echo [3/3] PLATFORM LAUNCHED SUCCESSFULLY!
echo =========================================================================
echo.
echo  * Public Portal : http://localhost:3000
echo  * Volunteer Hub : http://localhost:3000/volunteer
echo  * Transparency  : http://localhost:3000/transparency
echo  * Admin Portal  : http://localhost:3000/admin/login
echo.
echo  DEFAULT ADMIN CREDENTIALS:
echo  -------------------------------------------------------------
echo  Email    : admin@suridbangladesh.org
echo  Password : admin123
echo  -------------------------------------------------------------
echo.
echo  To shut down the platform, close the "SURID Bangladesh Server" terminal.
echo =========================================================================
echo.
pause
