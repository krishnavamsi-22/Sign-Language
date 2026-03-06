@echo off
echo Starting backend server...
cd /d "%~dp0"
call venv\Scripts\activate.bat
python main.py
