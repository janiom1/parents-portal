@echo off
setlocal

REM Run from the folder where this file is located
cd /d "%~dp0"

REM Install dependencies if missing
if not exist "node_modules" (
  echo Installing dependencies...
  npm install
  if errorlevel 1 (
    echo Failed to install dependencies.
    pause
    exit /b 1
  )
)

echo Starting Parents Portal in development mode...
npm run dev

if errorlevel 1 (
  echo.
  echo Failed to start the development server.
  pause
  exit /b 1
)

endlocal
