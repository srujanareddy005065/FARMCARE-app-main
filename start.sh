#!/bin/bash

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${GREEN}Starting FarmCare services...${NC}"

# Kill anything on our ports
echo "Clearing ports 3000, 5001, 8080..."
lsof -ti:3000 | xargs kill -9 2>/dev/null
lsof -ti:5001 | xargs kill -9 2>/dev/null
lsof -ti:8080 | xargs kill -9 2>/dev/null
sleep 1

mkdir -p "$PROJECT_DIR/logs"

# Prefer JDK 17 for Spring Boot + Lombok (avoid Homebrew-only path)
if [ -z "${JAVA_HOME:-}" ] && command -v /usr/libexec/java_home &>/dev/null; then
  JAVA_HOME="$(/usr/libexec/java_home -v 17 2>/dev/null || true)"
  export JAVA_HOME
fi

# Start Flask AI service
echo -e "${YELLOW}[1/3] Starting Flask AI service on port 5001...${NC}"
cd "$PROJECT_DIR/ai-service"
if [ -f venv/Scripts/activate ]; then
  # shellcheck source=/dev/null
  source venv/Scripts/activate
else
  # shellcheck source=/dev/null
  source venv/bin/activate
fi
python app.py > "$PROJECT_DIR/logs/flask.log" 2>&1 &
FLASK_PID=$!
deactivate 2>/dev/null || true

# Start Spring Boot backend (uses Maven Wrapper — no global mvn required)
echo -e "${YELLOW}[2/3] Starting Spring Boot backend on port 8080...${NC}"
cd "$PROJECT_DIR/backend"
chmod +x ./mvnw 2>/dev/null || true
./mvnw spring-boot:run > "$PROJECT_DIR/logs/spring.log" 2>&1 &
SPRING_PID=$!

# Start React frontend
echo -e "${YELLOW}[3/3] Starting React frontend on port 3000...${NC}"
cd "$PROJECT_DIR/frontend"
npm run dev > "$PROJECT_DIR/logs/react.log" 2>&1 &
REACT_PID=$!

echo ""
echo -e "${GREEN}All services starting up...${NC}"
echo "  Flask AI  → http://localhost:5001/health  (PID: $FLASK_PID)"
echo "  Spring Boot → http://localhost:8080       (PID: $SPRING_PID)"
echo "  React App   → http://localhost:3000       (PID: $REACT_PID)"
echo ""
echo "Logs: $PROJECT_DIR/logs/"
echo "  flask.log  — AI service output"
echo "  spring.log — Backend output"
echo "  react.log  — Frontend output"
echo ""
echo -e "${YELLOW}Wait ~60 seconds for Spring Boot to fully start.${NC}"
echo -e "${YELLOW}Flask takes ~2-3 minutes on first run (downloading models).${NC}"
echo ""
echo "To stop all services: kill $FLASK_PID $SPRING_PID $REACT_PID"
echo "Or run: lsof -ti:3000,5001,8080 | xargs kill -9"

# Wait and show if any service dies
wait $FLASK_PID $SPRING_PID $REACT_PID
