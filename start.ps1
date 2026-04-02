# FarmCare — start Flask, Spring Boot, and Vite on Windows.
# Run:  powershell -ExecutionPolicy Bypass -File .\start.ps1
$ErrorActionPreference = "Stop"

$ProjectDir = $PSScriptRoot
$LogsDir = Join-Path $ProjectDir "logs"
New-Item -ItemType Directory -Force -Path $LogsDir | Out-Null

function Find-Jdk17Home {
    if ($env:FARM_CARE_JAVA_HOME -and (Test-Path "$env:FARM_CARE_JAVA_HOME\bin\javac.exe")) {
        $out = & "$env:FARM_CARE_JAVA_HOME\bin\java.exe" -version 2>&1 | Out-String
        if ($out -match '"17\.') { return $env:FARM_CARE_JAVA_HOME }
    }
    $adoptium = Get-ChildItem "C:\Program Files\Eclipse Adoptium\jdk-17*" -ErrorAction SilentlyContinue |
        Sort-Object Name -Descending | Select-Object -First 1
    if ($adoptium -and (Test-Path "$($adoptium.FullName)\bin\javac.exe")) {
        return $adoptium.FullName
    }
    if ($env:JAVA_HOME -and (Test-Path "$env:JAVA_HOME\bin\javac.exe")) {
        $out = & "$env:JAVA_HOME\bin\java.exe" -version 2>&1 | Out-String
        if ($out -match '"17\.') { return $env:JAVA_HOME }
    }
    return $null
}

function Stop-PortListeners([int[]]$Ports) {
    foreach ($port in $Ports) {
        Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | ForEach-Object {
            Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue
        }
    }
}

Write-Host "Starting FarmCare services..." -ForegroundColor Green
Write-Host "Clearing ports 3000, 5001, 8080..."
Stop-PortListeners @(3000, 5001, 8080)
Start-Sleep -Seconds 1

$jdk17 = Find-Jdk17Home
if (-not $jdk17) {
    Write-Host "ERROR: JDK 17 not found. Run setup.ps1 hints or install:" -ForegroundColor Red
    Write-Host "  winget install EclipseAdoptium.Temurin.17.JDK --source winget" -ForegroundColor Yellow
    exit 1
}

Write-Host "[1/3] Flask AI service -> http://localhost:5001/health" -ForegroundColor Yellow
Start-Process cmd.exe -ArgumentList @(
    "/c", "cd /d `"$ProjectDir\ai-service`" && venv\Scripts\python.exe app.py > `"$LogsDir\flask.log`" 2>&1"
) -WindowStyle Hidden

Write-Host "[2/3] Spring Boot -> http://localhost:8080" -ForegroundColor Yellow
$jdkForCmd = ($jdk17 -replace '/', '\').TrimEnd('\')
Start-Process cmd.exe -ArgumentList @(
    "/c", "set `"JAVA_HOME=$jdkForCmd`"&& cd /d `"$ProjectDir\backend`" && mvnw.cmd spring-boot:run > `"$LogsDir\spring.log`" 2>&1"
) -WindowStyle Hidden

Write-Host "[3/3] React (Vite) -> http://localhost:3000" -ForegroundColor Yellow
Start-Process cmd.exe -ArgumentList @(
    "/c", "cd /d `"$ProjectDir\frontend`" && npm run dev > `"$LogsDir\react.log`" 2>&1"
) -WindowStyle Hidden

Write-Host ""
Write-Host "All services are starting. Logs: $LogsDir" -ForegroundColor Green
Write-Host "  flask.log  — AI service"
Write-Host "  spring.log — backend"
Write-Host "  react.log  — frontend"
Write-Host ""
Write-Host "Wait ~60s for Spring Boot; first Flask run may take minutes (model download)." -ForegroundColor Yellow
Write-Host "Stop ports: run Stop-PortListeners in this script or close the cmd jobs (Task Manager)." -ForegroundColor DarkGray
