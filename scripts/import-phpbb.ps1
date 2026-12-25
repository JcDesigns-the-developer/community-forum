[CmdletBinding()]
param(
    [string]$RepositoryPath = (Get-Location).Path,
    [switch]$SkipGitCleanCheck
)

$ErrorActionPreference = "Stop"
$Version = "3.3.20"
$Url = "https://download.phpbb.com/pub/release/3.3/3.3.20/phpBB-3.3.20.zip"
$ExpectedSha256 = "8542a2ac407051ebaa21546902baa8c6dda67736a5315eec0c2561a95dd68689"

$Repo = (Resolve-Path $RepositoryPath).Path
if (-not (Test-Path (Join-Path $Repo ".git"))) {
    throw "RepositoryPath must be the root of a Git clone (the .git directory was not found)."
}

if (-not $SkipGitCleanCheck) {
    $Status = git -C $Repo status --porcelain
    if ($LASTEXITCODE -ne 0) { throw "Could not inspect Git status." }
    if ($Status) {
        throw "Working tree is not clean. Commit or stash changes first, or rerun with -SkipGitCleanCheck after making a backup."
    }
}

$Parent = Split-Path $Repo -Parent
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Backup = Join-Path $Parent "community-forum-before-phpbb-$Stamp.zip"
$Work = Join-Path $env:TEMP "phpbb-$Version-$Stamp"
$Zip = Join-Path $Work "phpBB-$Version.zip"
$Extract = Join-Path $Work "extracted"

New-Item -ItemType Directory -Path $Work, $Extract -Force | Out-Null

try {
    Write-Host "Downloading official phpBB $Version release..."
    Invoke-WebRequest -Uri $Url -OutFile $Zip

    $ActualSha256 = (Get-FileHash -Path $Zip -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($ActualSha256 -ne $ExpectedSha256) {
        throw "SHA-256 mismatch. Expected $ExpectedSha256; received $ActualSha256. Nothing in the repository was changed."
    }

    Expand-Archive -Path $Zip -DestinationPath $Extract -Force

    $PackageRoot = Get-ChildItem -Path $Extract -Directory -Recurse |
        Where-Object {
            (Test-Path (Join-Path $_.FullName "index.php")) -and
            (Test-Path (Join-Path $_.FullName "adm")) -and
            (Test-Path (Join-Path $_.FullName "includes"))
        } |
        Select-Object -First 1

    if (-not $PackageRoot) {
        throw "Could not identify the phpBB release root. Repository was not changed."
    }

    Write-Host "Creating a full backup at: $Backup"
    $ItemsToBackup = Get-ChildItem -LiteralPath $Repo -Force |
        Where-Object { $_.Name -ne ".git" }
    if ($ItemsToBackup) {
        Compress-Archive -LiteralPath $ItemsToBackup.FullName -DestinationPath $Backup -CompressionLevel Optimal
    }

    Write-Host "Replacing application files with phpBB $Version..."
    Get-ChildItem -LiteralPath $Repo -Force |
        Where-Object { $_.Name -ne ".git" } |
        Remove-Item -Recurse -Force

    Get-ChildItem -LiteralPath $PackageRoot.FullName -Force |
        Copy-Item -Destination $Repo -Recurse -Force

    Write-Host ""
    Write-Host "phpBB $Version files are now in: $Repo"
    Write-Host "Backup: $Backup"
    Write-Host "Next: review the changes, then commit and push this branch."
    Write-Host "Install phpBB through its web installer; do not expose the board before setup and security review."
}
finally {
    Remove-Item -LiteralPath $Work -Recurse -Force -ErrorAction SilentlyContinue
}
