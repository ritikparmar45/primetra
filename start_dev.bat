@echo off
echo Starting MERN Stack Application...
start cmd /k "cd server && npm run dev"
start cmd /k "cd client && npm run dev"
echo Backend running on port 5000
echo Frontend running on port 5173
