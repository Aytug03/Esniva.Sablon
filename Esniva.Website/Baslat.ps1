$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
node scripts/build.ts
if ($LASTEXITCODE -ne 0) {throw 'Build failed'}
node scripts/server.ts
