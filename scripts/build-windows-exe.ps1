# PowerShell Windows Executable & Installer Build Script
# Usage on Windows: powershell -ExecutionPolicy Bypass -File .\scripts\build-windows-exe.ps1

$ErrorActionPreference = "Stop"

Write-Host "=== 1. Building Frontend Static Bundle (Vite) ===" -ForegroundColor Cyan
npm run build

Write-Host "=== 2. Bundling Self-Contained Windows Server (dist-win/) ===" -ForegroundColor Cyan
node .\scripts\bundle-win-server.mjs

Write-Host "=== 3. Building Windows Desktop .exe Installer & Portable Executable ===" -ForegroundColor Cyan
npx --yes electron-builder --win --x64 --config electron-builder.json

Write-Host "=== Build Complete! ===" -ForegroundColor Green
Write-Host "Windows Installer (.exe) and Portable (.exe) are located in .\release-win\" -ForegroundColor Green
