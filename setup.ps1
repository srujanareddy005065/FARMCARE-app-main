# FarmCare — first-time setup for Windows (PowerShell).
# Run from the repo root:  powershell -ExecutionPolicy Bypass -File .\setup.ps1
$ErrorActionPreference = "Stop"

$ProjectDir = $PSScriptRoot
Set-Location $ProjectDir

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

function Find-Python312 {
    $candidates = @(
        "$env:LocalAppData\Programs\Python\Python312\python.exe",
        "$env:LocalAppData\Programs\Python\Python313\python.exe",
        "$env:LocalAppData\Programs\Python\Python311\python.exe"
    ) | Where-Object { Test-Path $_ }
    if ($candidates.Count -ge 1) { return $candidates[0] }
    $cmd = Get-Command python -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    return $null
}

Write-Host "==> FarmCare setup (project: $ProjectDir)" -ForegroundColor Green

$jdk17 = Find-Jdk17Home
if ($jdk17) {
    Write-Host "==> JDK 17 for Spring Boot: $jdk17" -ForegroundColor Cyan
} else {
    Write-Host "==> WARNING: JDK 17 not found. Install with: winget install EclipseAdoptium.Temurin.17.JDK --source winget" -ForegroundColor Yellow
    Write-Host "    (JDK 21+ or 25 often breaks Lombok with this project; start.ps1 still looks for JDK 17.)" -ForegroundColor Yellow
}

Write-Host "==> Frontend: npm install"
Push-Location "$ProjectDir\frontend"
npm install
Pop-Location

$py = Find-Python312
if (-not $py) {
    Write-Host "ERROR: Python 3 not found. Install with: winget install Python.Python.3.12 --source winget" -ForegroundColor Red
    exit 1
}
Write-Host "==> AI service: venv using $py"
Push-Location "$ProjectDir\ai-service"
if (-not (Test-Path "venv\Scripts\python.exe")) {
    & $py -m venv venv
}
& .\venv\Scripts\python.exe -m pip install --upgrade pip
& .\venv\Scripts\pip.exe install -r requirements.txt
Pop-Location

Write-Host ""
Write-Host "Setup finished. Start the app: .\start.ps1" -ForegroundColor Green
