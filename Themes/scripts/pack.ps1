$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$zipPath = Join-Path $root 'Esniva-Storefront-1.0.0-alpha.1.zip'
$include = @('README.md','.gitignore','package.json','package-lock.json','index.html','paths.ts','dist/Esniva.html','app.tsx','client.tsx','server.tsx','tsconfig.json','eslint.config.js','vite.config.ts','themes','tests','scripts','public','showcase','reports','docs')
$items = foreach ($name in $include) {
  $entry = Get-Item -LiteralPath (Join-Path $root $name) -Force
  if ($entry.PSIsContainer) { Get-ChildItem -LiteralPath $entry.FullName -File -Recurse -Force } else { $entry }
}
$hashes = @{}
$archive = [IO.Compression.ZipFile]::Open($zipPath,[IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($item in $items) {
    $rel = $item.FullName.Substring($root.Length+1).Replace('\','/')
    $hashes[$rel] = (Get-FileHash -LiteralPath $item.FullName -Algorithm SHA256).Hash
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$item.FullName,$rel)
  }
} finally { $archive.Dispose() }
$check = [IO.Compression.ZipFile]::OpenRead($zipPath)
try {
  if ($check.Entries.Count -ne $hashes.Count) { throw 'Count mismatch' }
  foreach ($entry in $check.Entries) {
    $stream = $entry.Open()
    try { $hash = (Get-FileHash -InputStream $stream -Algorithm SHA256).Hash } finally { $stream.Dispose() }
    if ($hash -ne $hashes[$entry.FullName]) { throw ('Mismatch ' + $entry.FullName) }
  }
} finally { $check.Dispose() }
$archiveHash = (Get-FileHash -LiteralPath $zipPath -Algorithm SHA256).Hash
($archiveHash + '  ' + [System.IO.Path]::GetFileName($zipPath)) | Set-Content -LiteralPath ($zipPath + '.sha256') -Encoding ascii
Write-Output ('PASS  ' + $hashes.Count + ' verified files  ' + $archiveHash)


