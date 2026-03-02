@echo off
echo Starting Smart Classrooms Analytics...
echo.

echo Starting Backend (Flask)...
start cmd /k "cd /d c:\final year\smart_classrooms_Analytics && py app.py"

timeout /t 3 /nobreak >nul

echo Starting Frontend (React)...
start cmd /k "cd /d c:\final year\smart_classrooms_Analytics\client && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
