@echo off
echo 🧹 Cleaning up any stuck processes...
node scripts/cleanup-ports.js

echo.
echo 🚀 Starting development server...
npm run dev
