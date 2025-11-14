@echo off
REM Navigate to the project directory
cd "C:\AutomatedTesting\Automated Testing"

REM Check if navigation was successful
if errorlevel 1 (
    echo Failed to change directory. Please check the path.
    pause
    exit /b
)

REM Run Playwright tests
npx playwright test --headed tests/Create_Contact tests/Dispatch_Workflow tests/Create_Incident > log.txt 2>&1

REM Pause to see the results
pause