# start_all.ps1

echo "[*] Starting Backend..."
cd backend
Start-Process -FilePath "venv\Scripts\python.exe" -ArgumentList "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8000" -NoNewWindow -RedirectStandardOutput "..\backend_stdout.log" -RedirectStandardError "..\backend_stderr.log"

echo "[*] Starting Frontend..."
cd ..\frontend
Start-Process -FilePath "npm.cmd" -ArgumentList "run", "dev", "--", "--port", "3000" -NoNewWindow -RedirectStandardOutput "..\frontend_stdout.log" -RedirectStandardError "..\frontend_stderr.log"

echo "[*] Starting Agent..."
cd ..\agent
Start-Process -FilePath "venv\Scripts\python.exe" -ArgumentList "agent.py" -NoNewWindow -RedirectStandardOutput "..\agent_stdout.log" -RedirectStandardError "..\agent_stderr.log"

echo "[*] All components started in background. Checking logs in 10 seconds..."
sleep 10

echo "--- Backend Stdout ---"
Get-Content ..\backend_stdout.log | Out-Host
echo "--- Backend Stderr ---"
Get-Content ..\backend_stderr.log | Out-Host

echo "--- Frontend Stdout ---"
Get-Content ..\frontend_stdout.log | Out-Host
echo "--- Frontend Stderr ---"
Get-Content ..\frontend_stderr.log | Out-Host
