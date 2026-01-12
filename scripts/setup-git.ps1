<#
PowerShell helper to install Git (if possible), init a repo, ensure .env.local is ignored,
and create an initial commit.

Usage (run in project root):
  .\scripts\setup-git.ps1

Notes:
- Requires admin for package manager installs (winget may prompt for elevation).
- If Git is already installed this will only init the repo (if needed) and commit.
- If `.env.local` is already tracked, this script will NOT rewrite history; it will warn and exit.
#>

param(
    [switch]$ForceInstall
)

function Write-Info($msg){ Write-Host "[INFO] $msg" -ForegroundColor Cyan }
function Write-Warn($msg){ Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg){ Write-Host "[ERROR] $msg" -ForegroundColor Red }

Push-Location -Path (Split-Path -Path $MyInvocation.MyCommand.Definition -Parent | Split-Path -Parent)
if (-not (Test-Path -Path '.')) { Set-Location -Path "$(Get-Location)" }

# 1) Check git
$git = Get-Command git -ErrorAction SilentlyContinue
if ($git) {
    Write-Info "Git detected: $(git --version)"
} else {
    Write-Info "Git not found on PATH. Attempting install..."

    # Attempt winget
    $winget = Get-Command winget -ErrorAction SilentlyContinue
    if ($winget) {
        Write-Info "Installing Git via winget (requires user consent)..."
        try {
            winget install --id Git.Git -e --accept-package-agreements --accept-source-agreements
        } catch {
            Write-Warn "winget install failed: $_"
        }
    }

    # Attempt chocolatey
    $choco = Get-Command choco -ErrorAction SilentlyContinue
    if (-not (Get-Command git -ErrorAction SilentlyContinue) -and $choco) {
        Write-Info "Installing Git via Chocolatey (may require admin)..."
        try {
            choco install git -y
        } catch {
            Write-Warn "choco install failed: $_"
        }
    }

    # Add common Git cmd path to session PATH if exists
    $possibleGit = 'C:\Program Files\Git\cmd'
    if (-not (Get-Command git -ErrorAction SilentlyContinue) -and (Test-Path $possibleGit)) {
        Write-Info "Adding '$possibleGit' to PATH for this session"
        $env:Path = "$env:Path;$possibleGit"
    }

    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
        Write-Err "Git was not installed automatically. Please install Git manually from https://git-scm.com/download/win and rerun this script."
        Pop-Location
        exit 1
    }

    Write-Info "Git installed: $(git --version)"
}

# 2) Ensure we're in project root
$root = Get-Location
Write-Info "Working directory: $root"

# 3) Ensure .gitignore contains .env.local
$gitignorePath = ".gitignore"
if (-not (Test-Path $gitignorePath)) {
    Write-Info "Creating .gitignore"
    @(
        "# Node",
        "node_modules/",
        ".next/",
        "out/",
        "build/",
        "# Local env",
        ".env.local",
        ".env.*.local",
        ".vercel/",
        "npm-debug.log*",
        "yarn-debug.log*",
        "pnpm-debug.log*",
        ".vscode/",
        ".DS_Store"
    ) | Out-File -FilePath $gitignorePath -Encoding utf8
} else {
    $contents = Get-Content $gitignorePath -Raw
    if ($contents -notmatch "(?m)^\.env\.local$" -and $contents -notmatch "(?m)^\.env\..*local$") {
        Write-Info "Appending .env.local to .gitignore"
        "`n# Local env`n.env.local`n.env.*.local" | Out-File -FilePath $gitignorePath -Append -Encoding utf8
    } else {
        Write-Info ".gitignore already contains .env entries"
    }
}

# 4) Initialize git repository if needed
$inside = $false
try {
    $inside = (git rev-parse --is-inside-work-tree 2>$null) -eq 'true'
} catch { $inside = $false }

if (-not $inside) {
    Write-Info "Initializing git repository"
    git init
} else {
    Write-Info "Already inside a git repository"
}

# 5) Check if .env.local is already tracked
$envTracked = $false
try {
    git ls-files --error-unmatch .env.local > $null 2>&1
    $envTracked = $true
} catch {
    $envTracked = $false
}

if ($envTracked) {
    Write-Warn ".env.local is already tracked in Git. This script will NOT remove it automatically."
    Write-Warn "If this is accidental, rotate the credentials immediately and remove it from history manually."
    Write-Warn "To stop tracking now (keeps file locally), run: git rm --cached .env.local and commit."
    # do not proceed with committing to avoid committing secrets
    Pop-Location
    exit 1
}

# 6) Stage files (respecting .gitignore)
Write-Info "Staging files (respects .gitignore)"
git add .

# 7) Commit if there are staged changes
$changes = git diff --cached --name-only
if ([string]::IsNullOrWhiteSpace($changes)) {
    Write-Info "No changes to commit"
} else {
    Write-Info "Creating initial commit"
    git commit -m "chore: initial commit - prepare project for Vercel"
}

Write-Info "Setup complete. You can now add a remote and push."
Write-Info "Example (add remote): git remote add origin git@github.com:<user>/<repo>.git"
Write-Info "Example (push): git push -u origin main"

Pop-Location
return 0
