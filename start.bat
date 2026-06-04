@echo off
echo Starting Backend...
start cmd /k "cd /d "%~dp0backend" && pip install -r requirements.txt && python app.py"

timeout /t 3 /nobreak >nul

echo Starting Frontend...
start cmd /k "cd /d "%~dp0client" && npm install && npm start"
