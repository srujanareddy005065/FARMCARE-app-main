#!/usr/bin/env bash
# FarmCare — first-time dependency setup (macOS, Linux, or Git Bash on Windows).
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "==> FarmCare setup (project: $PROJECT_DIR)"

echo "==> Frontend: npm install"
(cd frontend && npm install)

echo "==> AI service: Python venv + pip"
cd ai-service
if [[ ! -d venv ]]; then
  if command -v python3 &>/dev/null; then
    python3 -m venv venv
  else
    python -m venv venv
  fi
fi
if [[ -f venv/Scripts/activate ]]; then
  # Windows (Git Bash / MSYS)
  source venv/Scripts/activate
else
  source venv/bin/activate
fi
pip install --upgrade pip
pip install -r requirements.txt
deactivate
cd "$PROJECT_DIR"

if [[ -f backend/mvnw ]]; then
  chmod +x backend/mvnw 2>/dev/null || true
fi
chmod +x start.sh 2>/dev/null || true

echo ""
echo "Setup finished."
echo "  On Windows (PowerShell), prefer: .\\setup.ps1"
echo "  Optional: set JAVA_HOME to JDK 17 before starting the backend (see README)."
echo "  Run the app: ./start.sh  (or .\\start.ps1 on Windows PowerShell)"
