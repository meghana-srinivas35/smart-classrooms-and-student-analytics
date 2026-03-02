@echo off
echo ========================================
echo  Smart Classrooms Analytics
echo ========================================
echo.
echo Starting Backend Server (Flask)...
start "Backend - Port 5000" cmd /k "cd /d "%~dp0" && python app.py"
timeout /t 3 /nobreak >nul

echo Starting Frontend Server (React)...
start "Frontend - Port 3000" cmd /k "cd /d "%~dp0client" && npm start"

echo.
echo ========================================
echo  Servers Starting...
echo ========================================
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:3000
echo ========================================
echo.
echo Keep both terminal windows open!
echo Press any key to exit this window...
pause >nul
