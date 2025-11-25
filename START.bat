@echo off
echo ========================================
echo   DECORATOR LAGBE - Starting Services
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Frontend App...
start cmd /k "cd client && npm start"

echo.
echo ========================================
echo   Services Started!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to stop all services...
pause > nul

taskkill /F /FI "WindowTitle eq *npm run dev*" > nul 2>&1
taskkill /F /FI "WindowTitle eq *npm start*" > nul 2>&1

echo.
echo All services stopped.
pause
