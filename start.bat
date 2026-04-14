@echo off
REM Quick Start Guide for Tamagotchi Game (Windows)

echo.
echo ============================================
echo   🎮 Tamagotchi Game - Quick Start
echo ============================================
echo.

echo Step 1: Installing dependencies...
call bundle install

echo.
echo Step 2: Starting the server...
echo.
echo The game will be available at: http://localhost:4567
echo Press Ctrl+C to stop the server.
echo.

ruby app.rb

pause
