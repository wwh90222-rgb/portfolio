param(
    [string]$MediaRoot = (Join-Path $env:USERPROFILE 'Desktop\WOO\output'),
    [int]$Port = 5173
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$vite = Join-Path $projectRoot 'node_modules\vite\bin\vite.js'
if (-not (Test-Path -LiteralPath $vite -PathType Leaf)) {
    throw 'Restore the existing project dependencies before starting the preview.'
}

$resolvedRoot = (Get-Item -LiteralPath $MediaRoot).FullName
$mapping = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $PSScriptRoot 'local-videos.json') | ConvertFrom-Json
foreach ($video in $mapping.PSObject.Properties) {
    if (-not (Test-Path -LiteralPath (Join-Path $resolvedRoot $video.Value) -PathType Leaf)) {
        throw ('Missing video for ' + $video.Name + ': ' + $video.Value)
    }
}

$previousRoot = $env:PORTFOLIO_LOCAL_MEDIA_ROOT
Push-Location -LiteralPath $projectRoot
try {
    $env:PORTFOLIO_LOCAL_MEDIA_ROOT = $resolvedRoot
    & node $vite --host 127.0.0.1 --port $Port --strictPort
    $exitCode = $LASTEXITCODE
} finally {
    $env:PORTFOLIO_LOCAL_MEDIA_ROOT = $previousRoot
    Pop-Location
}
exit $exitCode
