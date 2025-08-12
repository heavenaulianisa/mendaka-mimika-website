@echo off
echo Starting Kampung Atuka Development Server...
echo.

echo Setting environment...
set NODE_ENV=development

echo.
echo Starting server on port 8089...
start "Server" cmd /k "npx tsx server/index.ts"

echo.
echo Waiting 5 seconds for server to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting client on port 5000...
start "Client" cmd /k "npx vite"

echo.
echo ✅ Both server and client should be starting...
echo 📡 Server: http://localhost:8089
echo 🌐 Client: http://localhost:5000
echo.
pause
