param(
    [string]$Chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe",
    [string]$Root = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $Chrome)) {
    throw "Chrome not found at '$Chrome'. Pass -Chrome with the correct path."
}

$source = Join-Path $Root "design-source\stitch_remote_attendance_management_system"
$output = Join-Path $Root "public\screenshots"

if (-not (Test-Path $source)) {
    throw "Design source not found at '$source'."
}

New-Item -ItemType Directory -Force -Path $output | Out-Null

$folders = Get-ChildItem -Path $source -Directory | Where-Object {
    Test-Path (Join-Path $_.FullName "code.html")
}

Write-Host "Rendering $($folders.Count) screens at 1440x900..."

foreach ($folder in $folders) {
    $html = Join-Path $folder.FullName "code.html"
    $target = Join-Path $output "$($folder.Name).png"
    $uri = "file:///" + ($html -replace '\\', '/')

    # Chrome writes harmless extension/registry noise to stderr; don't let it abort the run.
    $previousPreference = $ErrorActionPreference
    $ErrorActionPreference = 'SilentlyContinue'
    & $Chrome `
        --headless=new `
        --disable-gpu `
        --hide-scrollbars `
        --window-size=1440,900 `
        "--screenshot=$target" `
        "--virtual-time-budget=10000" `
        $uri 2>&1 | Out-Null
    $ErrorActionPreference = $previousPreference

    if (-not (Test-Path $target)) {
        throw "Failed to render $($folder.Name)."
    }

    Write-Host "  $($folder.Name).png"
}

Write-Host "Done. Screenshots written to $output"
