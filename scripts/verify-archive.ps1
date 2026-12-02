param(
    [string]$Root = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = "Stop"

$source = Join-Path $Root "design-source\stitch_remote_attendance_management_system"
$served = Join-Path $Root "public\designs"
$failures = 0

if (-not (Test-Path $source)) {
    throw "Design source not found at '$source'."
}

$folders = Get-ChildItem -Path $source -Directory | Where-Object {
    Test-Path (Join-Path $_.FullName "code.html")
}

Write-Host "Checking $($folders.Count) originals against public/designs..."

foreach ($folder in $folders) {
    $original = Join-Path $folder.FullName "code.html"
    $copy = Join-Path $served "$($folder.Name)\code.html"

    if (-not (Test-Path $copy)) {
        Write-Host "MISSING  $($folder.Name)"
        $failures++
        continue
    }

    $originalHash = (Get-FileHash $original -Algorithm SHA256).Hash
    $copyHash = (Get-FileHash $copy -Algorithm SHA256).Hash

    if ($originalHash -ne $copyHash) {
        Write-Host "MISMATCH $($folder.Name)"
        $failures++
    } else {
        Write-Host "OK       $($folder.Name)"
    }
}

if ($failures -gt 0) {
    throw "$failures archive check(s) failed."
}

Write-Host "All archived HTML copies are byte-identical to the originals."
