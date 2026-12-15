# Takes headless Edge screenshots into shots\ at the sizes below.
# Starts its own local server (tools\serve.mjs) if one isn't running, and stops it afterwards.
# Examples:
#   & ".\tools\shots.ps1"                                          # the start page
#   & ".\tools\shots.ps1" -All                                     # every screen in the list below
#   & ".\tools\shots.ps1" -Query "scene=settings&still=1" -Name settings
param(
  [string]$Query = "",
  [string]$Name = "start",
  [switch]$All,
  [int]$Port = 8000,
  [int]$WaitMs = 3000
)
$ErrorActionPreference = "Stop"

# kit: set the sizes this project is used at, then delete this line. Laptop: 1280x720 and 1920x1080. Phone: 520x900 (about Edge's narrowest).
$sizes = @(@(1280, 720), @(1920, 1080))

# Every screen worth checking. Add a line for each new screen as the build grows. Debug URL options
# (docs/build/tech.md) should reach each one directly, and "still=1" (animations off) stops a screenshot from
# catching a fade half-way.
$screens = @(
  @{ Name = "start"; Query = "" }
)
if (-not $All) { $screens = @(@{ Name = $Name; Query = $Query }) }

$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root "shots"
New-Item -ItemType Directory -Force $out | Out-Null

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw "Microsoft Edge wasn't found, so no screenshots could be taken." }

# Use the running server, or start one just for this.
$server = $null
try {
  Invoke-WebRequest "http://127.0.0.1:$Port/" -UseBasicParsing -TimeoutSec 2 | Out-Null
} catch {
  $server = Start-Process node -ArgumentList "`"$(Join-Path $PSScriptRoot 'serve.mjs')`"", $Port -PassThru -WindowStyle Hidden
  Start-Sleep -Milliseconds 1000
}

try {
  $userData = Join-Path $env:TEMP ("shots-" + ((Split-Path $root -Leaf) -replace '[^A-Za-z0-9]', '-'))
  foreach ($screen in $screens) {
    $url = "http://127.0.0.1:$Port/"
    if ($screen.Query) { $url += "?" + ($screen.Query -replace ' ', '%20') }
    foreach ($size in $sizes) {
      $w = $size[0]; $h = $size[1]
      $file = Join-Path $out "$($screen.Name)-${w}x$h.png"
      if (Test-Path $file) { Remove-Item $file -Force }
      $edgeArgs = @(
        "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--mute-audio",
        "--user-data-dir=`"$userData`"", "--window-size=$w,$h", "--virtual-time-budget=$WaitMs",
        "--screenshot=`"$file`"", "`"$url`""
      )
      Start-Process $edge -ArgumentList $edgeArgs -Wait -WindowStyle Hidden
      if (Test-Path $file) { Write-Host "Saved $file" } else { Write-Warning "No screenshot was made at ${w}x$h." }
    }
  }
} finally {
  if ($server) { Stop-Process -Id $server.Id -Force }
}
