export const phase7Content = {
  1: [
    {
      title: "Installation - Windows",
      description:
        "Install GitHub CLI on Windows using various methods.",
      examples: [
        {
          title: "Install via Winget",
          code: `# Windows Package Manager
winget install --id GitHub.cli`,
        },
        {
          title: "Install via Chocolatey",
          code: `# Chocolatey package manager
choco install gh`,
        },
        {
          title: "Install via Scoop",
          code: `# Scoop package manager
scoop install gh`,
        },
        {
          title: "Install via MSI",
          code: `# Download MSI installer
# Visit: https://cli.github.com/
# Download and run installer
# Follow installation wizard`,
        },
        {
          title: "Verify Installation",
          code: `# Check version
gh --version

# Should display:
# gh version X.X.X (YYYY-MM-DD)`,
        },
      ],
    },
    {
      title: "Installation - macOS",
      description:
        "Install GitHub CLI on macOS using Homebrew or other methods.",
      examples: [
        {
          title: "Install via Homebrew",
          code: `# Using Homebrew (recommended)
brew install gh

# Or upgrade existing installation
brew upgrade gh`,
        },
        {
          title: "Install via MacPorts",
          code: `# Using MacPorts
sudo port install gh`,
        },
        {
          title: "Manual Installation",
          code: `# Download from GitHub releases
# Visit: https://github.com/cli/cli/releases
# Download .pkg file
# Install package`,
        },
        {
          title: "Verify Installation",
          code: `# Check version
gh --version

# Test command
gh auth status`,
        },
      ],
    },
    {
      title: "Installation - Linux",
      description:
        "Install GitHub CLI on Linux distributions using package managers.",
      examples: [
        {
          title: "Ubuntu/Debian",
          code: `# Add GitHub CLI repository
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | \\
  sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | \\
  sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null

# Update and install
sudo apt update
sudo apt install gh`,
        },
        {
          title: "Fedora/RHEL",
          code: `# Add repository
sudo dnf install 'dnf-command(config-manager)'
sudo dnf config-manager --add-repo \\
  https://cli.github.com/packages/rpm/gh-cli.repo

# Install
sudo dnf install gh`,
        },
        {
          title: "Arch Linux",
          code: `# Using pacman
sudo pacman -S github-cli

# Or from AUR
yay -S github-cli`,
        },
        {
          title: "Other Distributions",
          code: `# Download binary from releases
# Visit: https://github.com/cli/cli/releases
# Extract and add to PATH

# Or build from source
git clone https://github.com/cli/cli.git
cd cli
make`,
        },
      ],
    },
    {
      title: "Authentication - Browser",
      description:
        "Authenticate GitHub CLI using your web browser (recommended method).",
      examples: [
        {
          title: "Login via Browser",
          code: `# Start authentication
gh auth login

# Follow prompts:
# 1. Choose GitHub.com
# 2. Choose HTTPS or SSH
# 3. Choose "Login with a web browser"
# 4. Copy one-time code
# 5. Browser opens automatically
# 6. Paste code and authorize`,
        },
        {
          title: "Authentication Flow",
          code: `# Process:
1. Run: gh auth login
2. Choose authentication method
3. Browser opens (or copy URL)
4. Enter one-time code
5. Authorize application
6. CLI is authenticated`,
        },
        {
          title: "Verify Authentication",
          code: `# Check auth status
gh auth status

# Output shows:
# - Logged in as: username
# - Git operations: git config
# - Token: ghp_xxxxx
# - Token scopes: repo, read:org, etc.`,
        },
      ],
    },
    {
      title: "Authentication - Token",
      description:
        "Authenticate GitHub CLI using a personal access token.",
      examples: [
        {
          title: "Login with Token",
          code: `# Start login
gh auth login

# Choose:
# - GitHub.com
# - HTTPS
# - "Paste an authentication token"
# - Paste your token

# Token format: ghp_xxxxxxxxxxxx`,
        },
        {
          title: "Create Token",
          code: `# Steps:
1. GitHub > Settings > Developer settings
2. Personal access tokens > Tokens (classic)
3. Generate new token
4. Select scopes:
   - repo (full control)
   - workflow (GitHub Actions)
   - read:org (read org membership)
5. Generate token
6. Copy token immediately`,
        },
        {
          title: "Token Scopes",
          code: `# Required scopes:
- repo: Repository access
- read:org: Read organization membership
- workflow: GitHub Actions access

# Optional scopes:
- admin:org: Organization administration
- gist: Gist access
- notifications: Notification access`,
        },
      ],
    },
    {
      title: "Configuration",
      description:
        "Configure GitHub CLI settings and preferences.",
      examples: [
        {
          title: "View Configuration",
          code: `# List all config
gh config list

# Get specific config
gh config get editor
gh config get git_protocol`,
        },
        {
          title: "Set Configuration",
          code: `# Set editor
gh config set editor vim
gh config set editor "code --wait"

# Set Git protocol
gh config set git_protocol https
gh config set git_protocol ssh

# Set pager
gh config set pager "less -R"`,
        },
        {
          title: "Configuration File",
          code: `# Config file location:
# macOS/Linux: ~/.config/gh/config.yml
# Windows: %APPDATA%\GitHub CLI\config.yml

# Example config:
editor: vim
git_protocol: https
pager: less -R`,
        },
        {
          title: "Common Settings",
          code: `# Editor
gh config set editor "code --wait"

# Git protocol
gh config set git_protocol https

# Pager
gh config set pager ""

# Browser
gh config set browser "google-chrome"`,
        },
      ],
    },
  ],
  2: [
    {
      title: "gh auth Commands",
      description:
        "Manage authentication with GitHub CLI.",
      examples: [
        {
          title: "Login",
          code: `# Interactive login
gh auth login

# Login with specific host
gh auth login --hostname github.com

# Login with web browser
gh auth login --web

# Login with token
gh auth login --with-token < token.txt`,
        },
        {
          title: "Logout",
          code: `# Logout from GitHub.com
gh auth logout

# Logout from specific host
gh auth logout --hostname github.com

# Logout and remove all credentials
gh auth logout --all`,
        },
        {
          title: "Status",
          code: `# Check authentication status
gh auth status

# Shows:
# - Current user
# - Authentication method
# - Token scopes
# - Git configuration`,
        },
        {
          title: "Refresh",
          code: `# Refresh authentication token
gh auth refresh

# Refresh for specific host
gh auth refresh --hostname github.com

# Refresh with specific scopes
gh auth refresh --scopes "repo,workflow"`,
        },
      ],
    },
    {
      title: "gh repo Commands",
      description:
        "Manage repositories from the command line.",
      examples: [
        {
          title: "Create Repository",
          code: `# Create public repository
gh repo create my-repo --public

# Create private repository
gh repo create my-repo --private

# Create with description
gh repo create my-repo --public --description "My project"

# Create and clone
gh repo create my-repo --public --clone

# Create from template
gh repo create my-repo --template owner/template-repo`,
        },
        {
          title: "Clone Repository",
          code: `# Clone repository
gh repo clone owner/repo

# Clone to specific directory
gh repo clone owner/repo my-folder

# Clone private repository (if authenticated)
gh repo clone owner/private-repo`,
        },
        {
          title: "View Repository",
          code: `# View repository in browser
gh repo view

# View specific repository
gh repo view owner/repo

# View with web flag
gh repo view --web

# View repository details
gh repo view owner/repo --json name,description,url`,
        },
        {
          title: "Fork Repository",
          code: `# Fork repository
gh repo fork owner/repo

# Fork to organization
gh repo fork owner/repo --org my-org

# Fork and clone
gh repo fork owner/repo --clone`,
        },
        {
          title: "List Repositories",
          code: `# List your repositories
gh repo list

# List organization repositories
gh repo list org-name

# List with filters
gh repo list --limit 10
gh repo list --language JavaScript
gh repo list --public
gh repo list --private`,
        },
      ],
    },
    {
      title: "gh issue Commands",
      description:
        "Manage issues from the command line.",
      examples: [
        {
          title: "Create Issue",
          code: `# Create issue interactively
gh issue create

# Create with title
gh issue create --title "Bug: Login not working"

# Create with body
gh issue create --title "Feature request" --body "Add dark mode"

# Create with labels
gh issue create --title "Bug" --label "bug,priority:high"

# Create with assignee
gh issue create --title "Task" --assignee @me`,
        },
        {
          title: "List Issues",
          code: `# List open issues
gh issue list

# List all issues
gh issue list --state all

# List closed issues
gh issue list --state closed

# List with filters
gh issue list --label bug
gh issue list --assignee @me
gh issue list --author username
gh issue list --limit 20`,
        },
        {
          title: "View Issue",
          code: `# View issue by number
gh issue view 123

# View in browser
gh issue view 123 --web

# View with comments
gh issue view 123 --comments

# View specific fields
gh issue view 123 --json title,body,state`,
        },
        {
          title: "Close Issue",
          code: `# Close issue
gh issue close 123

# Close with comment
gh issue close 123 --comment "Fixed in v2.0"

# Close multiple issues
gh issue close 123 456 789`,
        },
        {
          title: "Reopen Issue",
          code: `# Reopen closed issue
gh issue reopen 123

# Reopen with comment
gh issue reopen 123 --comment "Reopening to investigate"`,
        },
      ],
    },
    {
      title: "gh pr Commands",
      description:
        "Manage pull requests from the command line.",
      examples: [
        {
          title: "Create Pull Request",
          code: `# Create PR interactively
gh pr create

# Create with title and body
gh pr create --title "Add feature" --body "Description"

# Create from current branch
gh pr create --base main --head feature-branch

# Create as draft
gh pr create --draft

# Create with reviewers
gh pr create --reviewer username1,username2

# Create with labels
gh pr create --label "enhancement,ready"`,
        },
        {
          title: "List Pull Requests",
          code: `# List open PRs
gh pr list

# List all PRs
gh pr list --state all

# List closed PRs
gh pr list --state closed

# List with filters
gh pr list --author username
gh pr list --label bug
gh pr list --assignee @me
gh pr list --limit 10`,
        },
        {
          title: "View Pull Request",
          code: `# View PR by number
gh pr view 123

# View in browser
gh pr view 123 --web

# View diff
gh pr view 123 --diff

# View with comments
gh pr view 123 --comments

# View specific fields
gh pr view 123 --json title,state,mergeable`,
        },
        {
          title: "Checkout Pull Request",
          code: `# Checkout PR locally
gh pr checkout 123

# Creates local branch from PR
# Switches to that branch
# Ready to test or review`,
        },
        {
          title: "Merge Pull Request",
          code: `# Merge PR
gh pr merge 123

# Merge with merge commit
gh pr merge 123 --merge

# Merge with squash
gh pr merge 123 --squash

# Merge with rebase
gh pr merge 123 --rebase

# Delete branch after merge
gh pr merge 123 --delete-branch`,
        },
        {
          title: "Close Pull Request",
          code: `# Close PR
gh pr close 123

# Close with comment
gh pr close 123 --comment "Closing due to inactivity"`,
        },
      ],
    },
    {
      title: "gh release Commands",
      description:
        "Manage releases from the command line.",
      examples: [
        {
          title: "Create Release",
          code: `# Create release interactively
gh release create

# Create with tag
gh release create v1.0.0

# Create with name and notes
gh release create v1.0.0 --title "Version 1.0.0" --notes "Release notes"

# Create from file
gh release create v1.0.0 --notes-file CHANGELOG.md

# Create as pre-release
gh release create v1.0.0 --prerelease

# Create with assets
gh release create v1.0.0 dist/app.zip`,
        },
        {
          title: "List Releases",
          code: `# List releases
gh release list

# List with limit
gh release list --limit 10

# List all releases
gh release list --limit 1000`,
        },
        {
          title: "View Release",
          code: `# View release by tag
gh release view v1.0.0

# View latest release
gh release view latest

# View in browser
gh release view v1.0.0 --web`,
        },
        {
          title: "Download Release",
          code: `# Download release assets
gh release download v1.0.0

# Download specific asset
gh release download v1.0.0 --pattern "*.zip"

# Download to directory
gh release download v1.0.0 --dir ./downloads`,
        },
        {
          title: "Delete Release",
          code: `# Delete release
gh release delete v1.0.0

# Delete with confirmation
gh release delete v1.0.0 --yes`,
        },
      ],
    },
    {
      title: "gh gist Commands",
      description:
        "Manage gists from the command line.",
      examples: [
        {
          title: "Create Gist",
          code: `# Create gist from file
gh gist create file.txt

# Create with description
gh gist create file.txt --desc "My gist"

# Create public gist
gh gist create file.txt --public

# Create secret gist (default)
gh gist create file.txt --secret

# Create from multiple files
gh gist create file1.txt file2.txt`,
        },
        {
          title: "List Gists",
          code: `# List your gists
gh gist list

# List public gists
gh gist list --public

# List secret gists
gh gist list --secret

# List with limit
gh gist list --limit 20`,
        },
        {
          title: "View Gist",
          code: `# View gist by ID
gh gist view GIST_ID

# View in browser
gh gist view GIST_ID --web

# View raw content
gh gist view GIST_ID --raw

# View specific file
gh gist view GIST_ID --filename file.txt`,
        },
        {
          title: "Edit Gist",
          code: `# Edit gist interactively
gh gist edit GIST_ID

# Edit specific file
gh gist edit GIST_ID --filename file.txt

# Add file to gist
gh gist edit GIST_ID --add newfile.txt

# Delete file from gist
gh gist edit GIST_ID --delete oldfile.txt`,
        },
        {
          title: "Delete Gist",
          code: `# Delete gist
gh gist delete GIST_ID

# Delete with confirmation
gh gist delete GIST_ID --yes`,
        },
      ],
    },
  ],
  3: [
    {
      title: "gh workflow Commands",
      description:
        "Manage GitHub Actions workflows from the command line.",
      examples: [
        {
          title: "List Workflows",
          code: `# List workflows
gh workflow list

# List with status
gh workflow list --all

# List for specific repository
gh workflow list --repo owner/repo`,
        },
        {
          title: "View Workflow",
          code: `# View workflow file
gh workflow view WORKFLOW_NAME

# View in browser
gh workflow view WORKFLOW_NAME --web

# View workflow runs
gh workflow view WORKFLOW_NAME --ref main`,
        },
        {
          title: "Run Workflow",
          code: `# Run workflow manually
gh workflow run WORKFLOW_NAME

# Run with inputs
gh workflow run WORKFLOW_NAME \\
  --field environment=production \\
  --field version=1.0.0

# Run on specific ref
gh workflow run WORKFLOW_NAME --ref feature-branch`,
        },
        {
          title: "Enable/Disable Workflow",
          code: `# Enable workflow
gh workflow enable WORKFLOW_NAME

# Disable workflow
gh workflow disable WORKFLOW_NAME

# Enable/disable for specific repository
gh workflow enable WORKFLOW_NAME --repo owner/repo`,
        },
      ],
    },
    {
      title: "gh api Commands",
      description:
        "Make REST API calls directly from the command line.",
      examples: [
        {
          title: "Basic API Call",
          code: `# GET request
gh api /user

# GET with authentication
gh api /repos/owner/repo

# POST request
gh api /repos/owner/repo/issues \\
  --method POST \\
  --field title="New issue" \\
  --field body="Issue description"`,
        },
        {
          title: "API Methods",
          code: `# GET (default)
gh api /user

# POST
gh api /repos/owner/repo/issues --method POST

# PUT
gh api /repos/owner/repo --method PUT

# PATCH
gh api /repos/owner/repo --method PATCH

# DELETE
gh api /repos/owner/repo --method DELETE`,
        },
        {
          title: "API with Fields",
          code: `# Send fields
gh api /repos/owner/repo/issues \\
  --method POST \\
  --field title="Bug" \\
  --field body="Description" \\
  --field labels="bug,urgent"`,
        },
        {
          title: "API with Raw Data",
          code: `# Send raw JSON
gh api /repos/owner/repo/issues \\
  --method POST \\
  --raw-field '{"title":"Bug","body":"Description"}'`,
        },
        {
          title: "API Pagination",
          code: `# Follow pagination
gh api /repos/owner/repo/issues --paginate

# Limit results
gh api /repos/owner/repo/issues --paginate --limit 100`,
        },
        {
          title: "API Examples",
          code: `# Get repository info
gh api /repos/owner/repo

# List issues
gh api /repos/owner/repo/issues

# Create issue
gh api /repos/owner/repo/issues \\
  --method POST \\
  --field title="Issue" \\
  --field body="Description"

# Update repository
gh api /repos/owner/repo \\
  --method PATCH \\
  --field description="New description"`,
        },
      ],
    },
    {
      title: "gh extension Commands",
      description:
        "Extend GitHub CLI functionality with custom extensions.",
      examples: [
        {
          title: "List Extensions",
          code: `# List installed extensions
gh extension list

# Shows:
# - Extension name
# - Repository
# - Version`,
        },
        {
          title: "Install Extension",
          code: `# Install from repository
gh extension install owner/extension-name

# Install from URL
gh extension install https://github.com/owner/extension

# Install from local path
gh extension install ./local-extension`,
        },
        {
          title: "Create Extension",
          code: `# Create new extension
gh extension create my-extension

# Creates directory structure:
# my-extension/
#   .gitignore
#   README.md
#   my-extension.sh (or .js, .py, etc.)`,
        },
        {
          title: "Extension Types",
          code: `# Supported languages:
- Bash (.sh)
- JavaScript/TypeScript (.js, .ts)
- Python (.py)
- Ruby (.rb)
- Go (compiled binary)
- Any executable`,
        },
        {
          title: "Upgrade Extensions",
          code: `# Upgrade specific extension
gh extension upgrade extension-name

# Upgrade all extensions
gh extension upgrade --all`,
        },
      ],
    },
    {
      title: "Custom Extensions",
      description:
        "Create your own GitHub CLI extensions.",
      examples: [
        {
          title: "Bash Extension",
          code: `#!/usr/bin/env bash
# my-extension.sh

set -e

echo "Hello from my extension!"

# Access GitHub CLI
gh repo list

# Parse arguments
if [ "$1" == "list" ]; then
  gh repo list
fi`,
        },
        {
          title: "JavaScript Extension",
          code: `#!/usr/bin/env node
// my-extension.js

const { execSync } = require('child_process');

const command = process.argv[2];

if (command === 'list') {
  const output = execSync('gh repo list', { encoding: 'utf-8' });
  console.log(output);
}`,
        },
        {
          title: "Extension Metadata",
          code: `# Extension should have:
# - Executable file
# - README.md with description
# - Proper shebang line
# - Error handling
# - Help text`,
        },
      ],
    },
    {
      title: "Aliases and Scripting",
      description:
        "Create aliases and scripts to automate common tasks.",
      examples: [
        {
          title: "Create Alias",
          code: `# Add alias to shell config
# ~/.bashrc or ~/.zshrc

# Alias for common commands
alias ghpr='gh pr create'
alias ghiss='gh issue list'
alias ghrel='gh release create'`,
        },
        {
          title: "Shell Scripts",
          code: `#!/bin/bash
# deploy.sh

# Create PR
gh pr create --title "Deploy to production" --body "Deployment PR"

# Wait for checks
gh pr checks --wait

# Merge PR
gh pr merge --squash --delete-branch`,
        },
        {
          title: "PowerShell Scripts",
          code: `# deploy.ps1

# Create PR
gh pr create --title "Deploy" --body "Deployment"

# Merge PR
gh pr merge --squash`,
        },
      ],
    },
    {
      title: "Output Formatting",
      description:
        "Format CLI output as JSON, YAML, or custom formats.",
      examples: [
        {
          title: "JSON Output",
          code: `# Get JSON output
gh repo view owner/repo --json name,description,url

# Pretty JSON
gh repo view owner/repo --json name,description | jq

# Filter JSON
gh repo list --json name,description | jq '.[] | .name'`,
        },
        {
          title: "YAML Output",
          code: `# Get YAML output (if supported)
gh repo view owner/repo --json name,description | \\
  jq -r 'to_entries | .[] | "\(.key): \(.value)"'`,
        },
        {
          title: "Custom Formatting",
          code: `# Use jq for custom formatting
gh repo list --json name,description | \\
  jq -r '.[] | "\(.name): \(.description)"'

# Use with templates
gh pr list --json number,title | \\
  jq -r '.[] | "#\(.number) \(.title)"'`,
        },
        {
          title: "Output to File",
          code: `# Save output to file
gh repo list --json name > repos.json

# Append to file
gh issue list --json title >> issues.json

# Pipe to other commands
gh pr list | grep "ready" | wc -l`,
        },
      ],
    },
  ],
};

