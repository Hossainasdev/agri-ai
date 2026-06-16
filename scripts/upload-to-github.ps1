<#
Upload the current folder to GitHub by creating a repo via the GitHub API and pushing.

Usage: run this from the repository root in PowerShell (v5.1+):
    powershell -ExecutionPolicy Bypass -File .\scripts\upload-to-github.ps1

This script prompts for your GitHub username, repository name, and a Personal Access Token (PAT).
It does not persist the token; it uses it only for the API call and the push then resets the remote URL to avoid leaving the token in git config.
#>

function Read-SecureStringPlain {
    param([string]$prompt = "Enter value")
    $secure = Read-Host -AsSecureString $prompt
    $ptr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try {
        $plain = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($ptr)
    } finally {
        [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
    }
    return $plain
}

Write-Host "This script will create a GitHub repository and push the current directory contents." -ForegroundColor Cyan

# Verify git available
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed or not on PATH. Install Git and re-run this script."
    exit 1
}

$githubUser = Read-Host "GitHub username (e.g. your-username)"
if (-not $githubUser) { Write-Error "Username required."; exit 1 }

$repoName = Read-Host "Repository name to create (will be created under your account)"
if (-not $repoName) { Write-Error "Repository name required."; exit 1 }

$repoDesc = Read-Host "Description (optional)"
$private = Read-Host "Make repository private? (y/N)"
$visibility = if ($private -match '^(y|Y)') { $true } else { $false }

$token = Read-SecureStringPlain "Personal Access Token (PAT). Recommended scopes: 'repo' for private repos or 'public_repo' for public repos."
if (-not $token) { Write-Error "PAT required."; exit 1 }

$body = @{
    name = $repoName
    description = $repoDesc
    private = $visibility
} | ConvertTo-Json

$headers = @{ Authorization = "token $token"; "User-Agent" = "PowerShell" }

Write-Host "Creating repository on GitHub..." -ForegroundColor Yellow
try {
    $resp = Invoke-RestMethod -Method Post -Uri "https://api.github.com/user/repos" -Headers $headers -Body $body -ContentType "application/json"
    Write-Host "Repository created: $($resp.html_url)" -ForegroundColor Green
} catch {
    Write-Error "Failed to create repository: $($_.Exception.Message)"
    exit 1
}

# Initialize git repo if needed
if (-not (Test-Path ".git")) {
    git init
    git checkout -b main 2>$null
}

# Ensure there's something to commit (or create an empty commit)
$status = git status --porcelain
if ($status) {
    git add -A
    git commit -m "Initial commit from upload script" 2>$null
} else {
    Write-Host "No changes detected. Creating an empty initial commit to allow push." -ForegroundColor Yellow
    git commit --allow-empty -m "Initial empty commit from upload script" 2>$null
}

# Add remote with token for push (temporary)
$remoteUrlWithToken = "https://$githubUser:$token@github.com/$githubUser/$repoName.git"
# If origin exists, set it
$existing = git remote
if ($existing -match 'origin') {
    git remote remove origin
}

git remote add origin $remoteUrlWithToken

Write-Host "Pushing to GitHub (this uses your PAT for authentication) ..." -ForegroundColor Yellow
try {
    git push -u origin main
    Write-Host "Push succeeded." -ForegroundColor Green
} catch {
    Write-Error "Push failed: $($_.Exception.Message)"
    # attempt to cleanup remote URL to safe form even if push failed
}

# Replace remote URL to remove token exposure
git remote set-url origin "https://github.com/$githubUser/$repoName.git"

# Clean token variable
$token = $null

Write-Host "Remote URL reset to HTTPS without token. Token cleared from session." -ForegroundColor Cyan
Write-Host "Open $($resp.html_url) to verify repository contents." -ForegroundColor Cyan
Write-Host "If you used a PAT, consider revoking it or limiting its scope after use if appropriate." -ForegroundColor Magenta

# End of script
