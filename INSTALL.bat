@echo off
echo ========================================
echo   DECORATOR LAGBE - Installation Script
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Installing Frontend Dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [3/4] Setting up environment...
cd ..\server
if not exist .env (
    echo Creating .env file...
    echo DATABASE_URL=postgresql://neondb_owner:npg_gaM3yzuftCP1@ep-billowing-mouse-addtpxua-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require^&channel_binding=require > .env
    echo JWT_SECRET=decorator_lagbe_secret_key_2024 >> .env
    echo PORT=5000 >> .env
    echo STRIPE_SECRET_KEY=your_stripe_secret_key >> .env
    echo GOOGLE_MAPS_API_KEY=your_google_maps_api_key >> .env
    echo .env file created!
) else (
    echo .env file already exists!
)
echo.

echo [4/4] Installation Complete!
echo.
echo ========================================
echo   NEXT STEPS:
echo ========================================
echo.
echo 1. Start Backend:
echo    cd server
echo    npm run dev
echo.
echo 2. Start Frontend (in new terminal):
echo    cd client
echo    npm start
echo.
echo 3. Open browser:
echo    http://localhost:3000
echo.
echo ========================================
echo   DOCUMENTATION:
echo ========================================
echo.
echo - README.md - Full documentation
echo - QUICK_START.md - Quick setup guide
echo - API_DOCUMENTATION.md - API reference
echo - DEPLOYMENT_GUIDE.md - Deploy to production
echo.
echo ========================================

cd ..
pause
