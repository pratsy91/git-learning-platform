export const phase15Content = {
  1: [
    {
      title: "Merge Conflicts",
      description:
        "Resolve merge conflicts that occur when Git cannot automatically merge changes.",
      examples: [
        {
          title: "Understanding Merge Conflicts",
          code: `# Conflicts occur when:
- Same lines changed in both branches
- File deleted in one branch, modified in other
- Binary files changed in both branches

# Git marks conflicts:
<<<<<<< HEAD
Your changes
=======
Incoming changes
>>>>>>> branch-name`,
        },
        {
          title: "Resolve Merge Conflict",
          code: `# Steps:
1. Identify conflicted files
2. Open conflicted file
3. Look for conflict markers
4. Choose which changes to keep
5. Remove conflict markers
6. Stage resolved file
7. Complete merge

# After resolving:
git add resolved-file.txt
git commit -m "Resolve merge conflict"`,
        },
        {
          title: "Conflict Resolution Strategies",
          code: `# Strategies:
- Accept current (HEAD)
- Accept incoming
- Combine both
- Manual edit
- Use merge tool

# Use merge tool:
git mergetool

# Abort merge:
git merge --abort`,
        },
        {
          title: "Prevent Conflicts",
          code: `# Prevention:
- Pull before pushing
- Keep branches updated
- Communicate with team
- Small, focused PRs
- Regular integration
- Use rebase carefully`,
        },
      ],
    },
    {
      title: "Push/Pull Errors",
      description:
        "Troubleshoot common push and pull errors.",
      examples: [
        {
          title: "Push Rejected",
          code: `# Error: "Updates were rejected"
# Cause: Remote has commits you don't have

# Solution 1: Pull first
git pull origin main
git push origin main

# Solution 2: Force push (dangerous!)
git push --force origin main
# ⚠️ Only if you're sure!`,
        },
        {
          title: "Non-Fast-Forward Error",
          code: `# Error: "non-fast-forward"
# Cause: Divergent histories

# Solution:
git pull --rebase origin main
git push origin main

# Or merge:
git pull origin main
git push origin main`,
        },
        {
          title: "Remote Not Found",
          code: `# Error: "remote not found"
# Cause: Remote not configured

# Check remotes:
git remote -v

# Add remote:
git remote add origin https://github.com/owner/repo.git

# Update remote URL:
git remote set-url origin https://github.com/owner/repo.git`,
        },
        {
          title: "Large File Error",
          code: `# Error: "File too large"
# Cause: File exceeds GitHub limit (100 MB)

# Solutions:
- Use Git LFS
- Remove from history
- Host file elsewhere
- Split large files

# Use Git LFS:
git lfs install
git lfs track "*.large"
git add .gitattributes
git add file.large`,
        },
      ],
    },
    {
      title: "Authentication Issues",
      description:
        "Resolve authentication problems with GitHub.",
      examples: [
        {
          title: "Authentication Failed",
          code: `# Error: "Authentication failed"
# Causes:
- Wrong credentials
- Expired token
- Token revoked
- 2FA required

# Solutions:
- Check credentials
- Generate new token
- Use SSH instead
- Configure 2FA`,
        },
        {
          title: "Token Issues",
          code: `# If using token:
# Check token:
- Not expired
- Has correct scopes
- Not revoked

# Generate new token:
1. GitHub > Settings > Developer settings
2. Personal access tokens
3. Generate new token
4. Select scopes
5. Copy token

# Use token:
git clone https://TOKEN@github.com/owner/repo.git`,
        },
        {
          title: "SSH Authentication",
          code: `# Test SSH:
ssh -T git@github.com

# If fails:
# Check SSH key:
ls -la ~/.ssh

# Add key to agent:
ssh-add ~/.ssh/id_ed25519

# Add key to GitHub:
# Settings > SSH and GPG keys`,
        },
        {
          title: "Credential Helper",
          code: `# Configure credential helper:
# Windows:
git config --global credential.helper wincred

# macOS:
git config --global credential.helper osxkeychain

# Linux:
git config --global credential.helper store

# Clear cached credentials:
git credential-cache exit
git credential-store erase`,
        },
      ],
    },
    {
      title: "Permission Problems",
      description:
        "Fix permission issues when accessing repositories.",
      examples: [
        {
          title: "Permission Denied",
          code: `# Error: "Permission denied"
# Causes:
- No repository access
- Wrong permissions
- Organization restrictions
- Branch protection

# Solutions:
- Request access
- Check organization settings
- Verify permissions
- Contact repository owner`,
        },
        {
          title: "Check Permissions",
          code: `# Check repository access:
1. Go to repository
2. Check if you can see it
3. Try to clone
4. Check organization membership

# Check organization:
1. Organization settings
2. Members
3. Verify your role
4. Check team membership`,
        },
        {
          title: "Branch Protection",
          code: `# Error: "Protected branch"
# Cause: Branch protection rules

# Solutions:
- Request review
- Get approval
- Pass status checks
- Contact admin

# Check protection:
Repository > Settings > Branches
View branch protection rules`,
        },
        {
          title: "Organization Policies",
          code: `# Error: "Policy violation"
# Causes:
- Organization policies
- SAML SSO required
- IP restrictions
- Other policies

# Solutions:
- Complete SAML SSO
- Use allowed IP
- Follow policies
- Contact admin`,
        },
      ],
    },
    {
      title: "Large File Handling",
      description:
        "Handle large files in Git repositories.",
      examples: [
        {
          title: "Git LFS Setup",
          code: `# Install Git LFS:
# macOS:
brew install git-lfs

# Windows:
# Download from git-lfs.github.com

# Initialize:
git lfs install

# Track large files:
git lfs track "*.psd"
git lfs track "*.zip"
git lfs track "*.large"

# Commit .gitattributes:
git add .gitattributes
git commit -m "Track large files with LFS"`,
        },
        {
          title: "Migrate Existing Files",
          code: `# Migrate to LFS:
git lfs migrate import --include="*.psd" --everything

# Or specific files:
git lfs migrate import --include="file.large" --everything

# This rewrites history
# ⚠️ Force push required
# ⚠️ Coordinate with team`,
        },
        {
          title: "Remove Large Files",
          code: `# Remove from history:
# Using git-filter-repo:
git filter-repo --path large-file.zip --invert-paths

# Or BFG Repo-Cleaner:
bfg --delete-files large-file.zip

# Force push:
git push --force --all

# ⚠️ Rewrites history
# ⚠️ Coordinate with team`,
        },
        {
          title: "Large File Best Practices",
          bulletPoints: [
            "Use Git LFS for large files",
            "Set up LFS before adding files",
            "Track file types, not individual files",
            "Monitor repository size",
            "Remove large files from history if needed",
            "Host very large files elsewhere",
            "Document LFS usage",
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: "Repository Size Management",
      description:
        "Manage repository size to improve performance.",
      examples: [
        {
          title: "Check Repository Size",
          code: `# Check size:
# On GitHub:
Repository > Settings > Repository details
View repository size

# Locally:
du -sh .git
git count-objects -vH

# Check large files:
git rev-list --objects --all | \\
  git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' | \\
  awk '/^blob/ {print substr($0,6)}' | \\
  sort --numeric-sort --key=2 | \\
  tail -10`,
        },
        {
          title: "Reduce Repository Size",
          code: `# Methods:
- Remove large files from history
- Use Git LFS
- Remove unnecessary branches
- Clean up old tags
- Remove unused files
- Compress repository

# GitHub limit:
- 100 GB recommended
- 1 GB per file limit`,
        },
        {
          title: "Remove Unused Branches",
          code: `# Delete local branches:
git branch -d branch-name
git branch -D branch-name  # Force

# Delete remote branches:
git push origin --delete branch-name

# Prune remote references:
git remote prune origin`,
        },
        {
          title: "Clean Up Tags",
          code: `# List tags:
git tag

# Delete local tag:
git tag -d tag-name

# Delete remote tag:
git push origin --delete tag-name

# Delete all tags:
git tag -l | xargs git tag -d
git fetch --prune --prune-tags origin`,
        },
      ],
    },
    {
      title: "History Cleanup - BFG",
      description:
        "Use BFG Repo-Cleaner to clean repository history.",
      examples: [
        {
          title: "Install BFG",
          code: `# Download:
# https://rtyley.github.io/bfg-repo-cleaner/

# Or via package manager:
# macOS:
brew install bfg

# Java required for BFG`,
        },
        {
          title: "Remove Large Files",
          code: `# Clone fresh copy:
git clone --mirror https://github.com/owner/repo.git

# Remove files:
bfg --strip-blobs-bigger-than 100M repo.git

# Or specific files:
bfg --delete-files file.zip repo.git

# Clean up:
cd repo.git
git reflog expire --expire=now --all
git gc --prune=now --aggressive`,
        },
        {
          title: "Remove Sensitive Data",
          code: `# Remove passwords:
bfg --replace-text passwords.txt repo.git

# passwords.txt format:
PASSWORD1==>REMOVED
PASSWORD2==>REMOVED

# Remove files:
bfg --delete-files sensitive.txt repo.git`,
        },
        {
          title: "Push Cleaned Repository",
          code: `# After cleaning:
cd repo.git
git push --force --all
git push --force --tags

# ⚠️ Warning:
# Rewrites history
# All team members must re-clone
# Coordinate with team`,
        },
      ],
    },
    {
      title: "History Cleanup - git-filter-repo",
      description:
        "Use git-filter-repo for advanced history rewriting.",
      examples: [
        {
          title: "Install git-filter-repo",
          code: `# Install:
# macOS:
brew install git-filter-repo

# Python:
pip install git-filter-repo

# Or download script:
# https://github.com/newren/git-filter-repo`,
        },
        {
          title: "Remove Files",
          code: `# Remove file from history:
git filter-repo --path file.txt --invert-paths

# Remove directory:
git filter-repo --path directory/ --invert-paths

# Remove by pattern:
git filter-repo --path-glob '*.log' --invert-paths`,
        },
        {
          title: "Rewrite History",
          code: `# Change email:
git filter-repo --email-callback '
  return email.replace(b"old@example.com", b"new@example.com")
'

# Change author:
git filter-repo --name-callback '
  return name.replace(b"Old Name", b"New Name")
'`,
        },
        {
          title: "Clean Up After Filter-Repo",
          code: `# After running:
# Update remotes:
git remote add origin https://github.com/owner/repo.git

# Force push:
git push --force --all
git push --force --tags

# ⚠️ Coordinate with team
# ⚠️ Everyone must re-clone`,
        },
      ],
    },
    {
      title: "Shallow Clones",
      description:
        "Use shallow clones to reduce clone time and size.",
      examples: [
        {
          title: "Shallow Clone",
          code: `# Clone with limited history:
git clone --depth 1 https://github.com/owner/repo.git

# Clone last N commits:
git clone --depth 10 https://github.com/owner/repo.git

# Benefits:
- Faster clone
- Smaller size
- Less history`,
        },
        {
          title: "Shallow Clone Limitations",
          code: `# Limitations:
- Limited history
- Can't push (by default)
- Can't fetch all branches
- Some operations restricted

# Unshallow:
git fetch --unshallow

# Or increase depth:
git fetch --deepen 10`,
        },
        {
          title: "Shallow Clone Use Cases",
          code: `# Use for:
- CI/CD pipelines
- Quick checks
- Large repositories
- When full history not needed

# Don't use for:
- Development work
- When need full history
- When need to push`,
        },
      ],
    },
    {
      title: "Partial Clones",
      description:
        "Use partial clones to fetch only needed objects.",
      examples: [
        {
          title: "Partial Clone",
          code: `# Clone without blobs:
git clone --filter=blob:none https://github.com/owner/repo.git

# Clone without trees:
git clone --filter=tree:0 https://github.com/owner/repo.git

# Clone specific directory:
git clone --filter=blob:none --sparse https://github.com/owner/repo.git
cd repo
git sparse-checkout set directory/`,
        },
        {
          title: "Partial Clone Filters",
          code: `# Filter options:
--filter=blob:none      # No file contents
--filter=tree:0         # No directory trees
--filter=blob:limit=1m  # Blobs < 1MB
--filter=object:type=commit  # Only commits

# Combine with sparse checkout
# For minimal clones`,
        },
        {
          title: "Fetch Missing Objects",
          code: `# When needed:
git fetch origin
git checkout branch-name

# Git fetches objects on demand
# Only when accessed

# Manual fetch:
git fetch origin refs/heads/branch:refs/remotes/origin/branch`,
        },
      ],
    },
    {
      title: "Sparse Checkout",
      description:
        "Use sparse checkout to work with specific directories.",
      examples: [
        {
          title: "Enable Sparse Checkout",
          code: `# Enable:
git config core.sparseCheckout true

# Set directories:
echo "directory1/*" >> .git/info/sparse-checkout
echo "directory2/*" >> .git/info/sparse-checkout

# Apply:
git read-tree -mu HEAD`,
        },
        {
          title: "Sparse Checkout Commands",
          code: `# Modern way (Git 2.25+):
git sparse-checkout init
git sparse-checkout set directory1/ directory2/

# Add directory:
git sparse-checkout add directory3/

# Remove directory:
git sparse-checkout remove directory1/

# List:
git sparse-checkout list

# Disable:
git sparse-checkout disable`,
        },
        {
          title: "Sparse Checkout Use Cases",
          code: `# Use for:
- Monorepos
- Large repositories
- Specific directories only
- CI/CD (build specific parts)

# Benefits:
- Faster checkout
- Less disk usage
- Focused work area`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Git Debugging - Reflog",
      description:
        "Use reflog to recover lost commits and branches.",
      examples: [
        {
          title: "View Reflog",
          code: `# View reflog:
git reflog

# Output shows:
# commit-hash HEAD@{n}: action: message

# Example:
abc123 HEAD@{0}: commit: Add feature
def456 HEAD@{1}: checkout: moving from main to feature
789abc HEAD@{2}: commit: Fix bug`,
        },
        {
          title: "Recover Lost Commit",
          code: `# Find lost commit:
git reflog

# Recover:
git checkout abc123

# Or create branch:
git branch recovered-branch abc123

# Or reset:
git reset --hard abc123`,
        },
        {
          title: "Recover Deleted Branch",
          code: `# Find branch in reflog:
git reflog | grep branch-name

# Recover:
git checkout -b branch-name abc123

# Or:
git branch branch-name abc123`,
        },
        {
          title: "Reflog Expiration",
          code: `# Reflog expires:
- Default: 90 days
- Configurable: git config gc.reflogExpire

# Keep longer:
git config gc.reflogExpire "never"

# Clean old entries:
git reflog expire --expire=now --all`,
        },
      ],
    },
    {
      title: "Git Debugging - fsck",
      description:
        "Use fsck to check repository integrity.",
      examples: [
        {
          title: "Check Repository",
          code: `# Check integrity:
git fsck

# Check for:
- Dangling objects
- Broken links
- Missing objects
- Corrupted data

# Full check:
git fsck --full --strict`,
        },
        {
          title: "Fix Issues",
          code: `# If issues found:
# Recover from backup
# Or re-clone repository

# Check specific object:
git fsck --full object-hash

# Unreachable objects:
git fsck --unreachable

# Dangling objects:
git fsck --dangling`,
        },
        {
          title: "Garbage Collection",
          code: `# Clean up repository:
git gc

# Aggressive cleanup:
git gc --aggressive

# Prune:
git prune

# Prune with verification:
git prune --verify`,
        },
      ],
    },
    {
      title: "Actions Debugging",
      description:
        "Debug GitHub Actions workflows and jobs.",
      examples: [
        {
          title: "Enable Debug Logging",
          code: `# Enable debug logs:
# Repository > Settings > Secrets > Actions
# Add secret:
ACTIONS_STEP_DEBUG: true
ACTIONS_RUNNER_DEBUG: true

# Or in workflow:
env:
  ACTIONS_STEP_DEBUG: true
  ACTIONS_RUNNER_DEBUG: true`,
        },
        {
          title: "View Workflow Logs",
          code: `# View logs:
1. Repository > Actions
2. Click workflow run
3. Click job
4. View step logs
5. Expand to see details

# Logs show:
- Commands executed
- Output
- Errors
- Environment variables`,
        },
        {
          title: "Debug Workflow Steps",
          code: `# Add debug steps:
- name: Debug
  run: |
    echo "Debug info"
    env
    pwd
    ls -la

# Use tmate for interactive:
- uses: mxschmitt/action-tmate@v3

# SSH into runner
# Debug interactively`,
        },
        {
          title: "Common Issues",
          code: `# Common problems:
- Permission errors: Check permissions
- Path errors: Use absolute paths
- Secret errors: Check secret names
- Timeout errors: Increase timeout
- Matrix errors: Check matrix syntax
- Action errors: Check action version`,
        },
      ],
    },
    {
      title: "API Debugging",
      description:
        "Debug GitHub API calls and responses.",
      examples: [
        {
          title: "API Response Headers",
          code: `# Check headers:
curl -I https://api.github.com/user

# Important headers:
- X-RateLimit-Limit
- X-RateLimit-Remaining
- X-RateLimit-Reset
- X-GitHub-Request-Id

# Use for debugging:
- Rate limit issues
- Request tracking
- Error investigation`,
        },
        {
          title: "API Error Responses",
          code: `# Error format:
{
  "message": "Error description",
  "documentation_url": "https://docs.github.com/...",
  "errors": [
    {
      "resource": "Repository",
      "field": "name",
      "code": "missing_field"
    }
  ]
}

# Common errors:
- 401: Authentication required
- 403: Forbidden (rate limit, permissions)
- 404: Not found
- 422: Validation failed`,
        },
        {
          title: "API Debugging Tools",
          code: `# Tools:
- curl: Command line
- Postman: GUI tool
- GitHub CLI: gh api command
- Browser DevTools: Network tab
- API Explorer: docs.github.com

# Use GitHub CLI:
gh api /user
gh api /repos/owner/repo --jq '.name'`,
        },
        {
          title: "Rate Limit Debugging",
          code: `# Check rate limit:
curl https://api.github.com/rate_limit

# Response:
{
  "resources": {
    "core": {
      "limit": 5000,
      "remaining": 4999,
      "reset": 1609459200
    }
  }
}

# Handle rate limits:
- Check remaining
- Wait until reset
- Use authentication
- Use conditional requests`,
        },
      ],
    },
    {
      title: "Webhook Debugging",
      description:
        "Debug webhook deliveries and payloads.",
      examples: [
        {
          title: "View Webhook Deliveries",
          code: `# View deliveries:
1. Repository > Settings > Webhooks
2. Click webhook
3. View "Recent Deliveries"
4. Click delivery to see details

# Information:
- Request payload
- Response
- Headers
- Status code
- Delivery time`,
        },
        {
          title: "Test Webhook",
          code: `# Redeliver webhook:
1. Go to delivery
2. Click "Redeliver"
3. Webhook sent again

# Or ping webhook:
1. Webhook settings
2. Click "Ping"
3. Test webhook endpoint

# Use for:
- Testing endpoint
- Verifying configuration
- Debugging issues`,
        },
        {
          title: "Webhook Payload Debugging",
          code: `# Log payload:
# In your endpoint:
console.log(JSON.stringify(req.body, null, 2))

# Verify signature:
# Check X-Hub-Signature-256 header
# Compare with calculated hash

# Common issues:
- Signature mismatch
- Wrong content type
- Payload parsing errors
- Timeout errors`,
        },
        {
          title: "Webhook Testing Tools",
          code: `# Tools:
- ngrok: Local testing
- RequestBin: Capture requests
- Postman: Test endpoints
- GitHub webhook UI: Test deliveries

# Use ngrok:
ngrok http 3000
# Expose local server
# Use URL in webhook

# Use RequestBin:
# Create bin
# Use URL in webhook
# View requests`,
        },
      ],
    },
  ],
};

