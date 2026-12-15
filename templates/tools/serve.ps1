# Starts the local server at http://localhost:8000 (Ctrl+C stops it).
# Usage:  & ".\tools\serve.ps1"        or pick a port:  & ".\tools\serve.ps1" -Port 8080
param([int]$Port = 8000)
node (Join-Path $PSScriptRoot "serve.mjs") $Port
