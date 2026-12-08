#requires -Version 5.1
<#
Run only AFTER the frontend restart command has succeeded. This hook checks
the private origin before purging; it does not build or restart applications.
The Node helper loads frontend/.env.production.local just like Next.js.
#>
[CmdletBinding()]
param(
    [uri]$HealthCheckUrl = 'http://127.0.0.1:8123/',
    [ValidateRange(1, 60)]
    [int]$HealthCheckAttempts = 15
)

$ErrorActionPreference = 'Stop'

if ($HealthCheckUrl.Scheme -ne 'http' -or
    $HealthCheckUrl.Host -notin @('127.0.0.1', 'localhost', '[::1]', '::1')) {
    Write-Host '[Cloudflare] FAILED: HealthCheckUrl must be an HTTP loopback origin URL, bypassing Cloudflare.'
    exit 1
}

$healthy = $false
for ($attempt = 1; $attempt -le $HealthCheckAttempts; $attempt++) {
    try {
        $response = Invoke-WebRequest -UseBasicParsing -Uri $HealthCheckUrl -Method Get -TimeoutSec 5 -MaximumRedirection 0
        $healthy = $response.StatusCode -eq 200
    } catch {
        $healthy = $false
    }
    if ($healthy) { break }
    if ($attempt -lt $HealthCheckAttempts) { Start-Sleep -Seconds 2 }
}

if (-not $healthy) {
    Write-Host '[Cloudflare] FAILED: Frontend origin health check did not return HTTP 200. Purge was not attempted.'
    exit 1
}

Write-Host '[Cloudflare] Frontend origin health check passed (HTTP 200).'
try {
    $purgeCommand = Join-Path $PSScriptRoot '../frontend/scripts/purge-cloudflare-cache.cjs'
    & node $purgeCommand
    if ($LASTEXITCODE -ne 0) { exit 1 }
} catch {
    Write-Host '[Cloudflare] FAILED: Could not run the Node purge helper. Ensure Node.js and frontend dependencies are installed.'
    exit 1
}
exit 0
