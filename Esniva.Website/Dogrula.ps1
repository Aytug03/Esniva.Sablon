$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
npm.cmd ci
if ($LASTEXITCODE -ne 0) {throw 'Install failed'}
foreach ($task in 'lint','typecheck','build','test','verify','acceptance','visual','performance','portable') {
  npm.cmd run $task
  if ($LASTEXITCODE -ne 0) {throw "Failed $task"}
}
