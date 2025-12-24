export const phase9Content = {
  1: [
    {
      title: "Dependabot Alerts",
      description:
        "Dependabot automatically alerts you to security vulnerabilities in your dependencies.",
      examples: [
        {
          title: "Enable Dependabot Alerts",
          code: `# Steps:
1. Repository > Settings > Security
2. Code security and analysis
3. Enable "Dependabot alerts"
4. Save

# Alerts are enabled automatically
# For public repositories`,
        },
        {
          title: "View Dependabot Alerts",
          code: `# View alerts:
1. Repository > Security tab
2. Dependabot alerts section
3. View open alerts

# Or via API:
GET /repos/{owner}/{repo}/dependabot/alerts`,
        },
        {
          title: "Alert Information",
          code: `# Alert includes:
- Vulnerability severity (low, medium, high, critical)
- Affected package
- Vulnerability description
- Recommended fix
- CVE number (if available)
- Affected versions`,
        },
        {
          title: "Dismiss Alerts",
          code: `# Dismiss alert:
1. Open alert
2. Click "Dismiss"
3. Choose reason:
   - False positive
   - Won't fix
   - Tolerable risk

# Can reopen dismissed alerts`,
        },
      ],
    },
    {
      title: "Dependabot Updates",
      description:
        "Dependabot automatically creates pull requests to update dependencies.",
      examples: [
        {
          title: "Enable Dependabot Updates",
          code: `# Create .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 10`,
        },
        {
          title: "Package Ecosystems",
          code: `# Supported ecosystems:
- npm (Node.js)
- maven (Java)
- nuget (.NET)
- pip (Python)
- bundler (Ruby)
- composer (PHP)
- gradle (Java)
- docker
- terraform
- github-actions`,
        },
        {
          title: "Update Schedule",
          code: `# Schedule options:
schedule:
  interval: "daily"
  # or "weekly", "monthly"

# Or specific day:
schedule:
  interval: "weekly"
  day: "monday"
  time: "09:00"`,
        },
        {
          title: "Dependabot Configuration",
          code: `# Full example:
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5
    labels:
      - "dependencies"
      - "javascript"
    reviewers:
      - "username"
    assignees:
      - "username"`,
        },
      ],
    },
    {
      title: "Dependabot Versioning",
      description:
        "Dependabot follows semantic versioning and update strategies.",
      examples: [
        {
          title: "Version Update Types",
          code: `# Dependabot creates PRs for:
- Security updates (any version)
- Patch updates (1.0.0 -> 1.0.1)
- Minor updates (1.0.0 -> 1.1.0)
- Major updates (1.0.0 -> 2.0.0)

# Configure in dependabot.yml:
versioning-strategy: increase`,
        },
        {
          title: "Version Constraints",
          code: `# Dependabot respects:
- package.json version ranges
- requirements.txt constraints
- Gemfile version constraints

# Updates within allowed ranges`,
        },
      ],
    },
    {
      title: "Secret Scanning",
      description:
        "GitHub automatically scans repositories for exposed secrets and credentials.",
      examples: [
        {
          title: "Enable Secret Scanning",
          code: `# Steps:
1. Repository > Settings > Security
2. Code security and analysis
3. Enable "Secret scanning"
4. Save

# Enabled by default for:
- Public repositories
- Private repositories (GitHub Advanced Security)`,
        },
        {
          title: "Supported Secrets",
          code: `# Scans for:
- API keys
- Access tokens
- Database credentials
- Cloud service keys
- OAuth tokens
- Private keys
- And many more...

# 200+ secret patterns supported`,
        },
        {
          title: "Secret Alerts",
          code: `# When secret found:
1. Alert created in Security tab
2. Email notification sent
3. Secret is revoked (if supported)
4. Repository access may be restricted

# View alerts:
Repository > Security > Secret scanning`,
        },
        {
          title: "Resolve Secret Alerts",
          code: `# Steps:
1. Rotate exposed secret
2. Remove from repository history
3. Update code with new secret
4. Dismiss alert

# Use git-filter-repo to remove from history:
git filter-repo --invert-paths --path file-with-secret`,
        },
      ],
    },
    {
      title: "Code Scanning - CodeQL",
      description:
        "CodeQL is GitHub's semantic code analysis engine for finding vulnerabilities.",
      examples: [
        {
          title: "Enable CodeQL",
          code: `# Steps:
1. Repository > Settings > Security
2. Code security and analysis
3. Enable "Code scanning"
4. Choose "Set up this workflow"
5. Select CodeQL analysis
6. Commit workflow file`,
        },
        {
          title: "CodeQL Workflow",
          code: `# .github/workflows/codeql.yml
name: CodeQL Analysis

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  schedule:
    - cron: '0 0 * * 0'  # Weekly

jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Initialize CodeQL
        uses: github/codeql-action/init@v2
        with:
          languages: javascript, python
      - name: Autobuild
        uses: github/codeql-action/autobuild@v2
      - name: Perform CodeQL Analysis
        uses: github/codeql-action/analyze@v2`,
        },
        {
          title: "Supported Languages",
          code: `# CodeQL supports:
- JavaScript/TypeScript
- Python
- Java
- C/C++
- C#
- Go
- Ruby
- Swift
- Kotlin

# Specify in workflow:
languages: javascript, python, java`,
        },
        {
          title: "CodeQL Queries",
          code: `# CodeQL runs queries to find:
- SQL injection
- Cross-site scripting (XSS)
- Path traversal
- Insecure deserialization
- Command injection
- And many more...

# Custom queries can be added`,
        },
      ],
    },
    {
      title: "Third-Party Code Scanning",
      description:
        "Integrate third-party code scanning tools with GitHub.",
      examples: [
        {
          title: "SARIF Upload",
          code: `# Upload SARIF results
- name: Upload SARIF
  uses: github/codeql-action/upload-sarif@v2
  with:
    sarif_file: results.sarif

# SARIF format:
# Standard format for code analysis results`,
        },
        {
          title: "Popular Tools",
          code: `# Third-party tools:
- SonarQube
- Snyk
- Veracode
- Checkmarx
- Fortify
- Bandit (Python)
- ESLint (JavaScript)`,
        },
        {
          title: "SARIF Format",
          code: `# SARIF (Static Analysis Results Interchange Format)
# JSON format for analysis results
# Includes:
- Tool information
- Rule definitions
- Results (findings)
- Locations in code`,
        },
      ],
    },
    {
      title: "Security Policies (SECURITY.md)",
      description:
        "Create a security policy to tell users how to report vulnerabilities.",
      examples: [
        {
          title: "Create SECURITY.md",
          code: `# Create file: SECURITY.md
# In repository root or .github/ folder

# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

Please report vulnerabilities to security@example.com`,
        },
        {
          title: "Security Policy Location",
          code: `# Preferred locations:
1. .github/SECURITY.md
2. docs/SECURITY.md
3. SECURITY.md (root)

# GitHub detects automatically
# Shows link in Security tab`,
        },
        {
          title: "Policy Content",
          code: `# Include:
- Supported versions
- How to report vulnerabilities
- Response time expectations
- Disclosure policy
- Contact information`,
        },
      ],
    },
    {
      title: "Private Vulnerability Reporting",
      description:
        "Allow users to privately report security vulnerabilities.",
      examples: [
        {
          title: "Enable Private Reporting",
          code: `# Steps:
1. Repository > Settings > Security
2. Code security and analysis
3. Enable "Private vulnerability reporting"
4. Save

# Users can report privately
# Before public disclosure`,
        },
        {
          title: "Report Vulnerability",
          code: `# Users can:
1. Go to Security tab
2. Click "Report a vulnerability"
3. Fill out form:
   - Description
   - Affected versions
   - Steps to reproduce
4. Submit privately`,
        },
        {
          title: "Vulnerability Workflow",
          code: `# Process:
1. User reports vulnerability
2. Maintainer receives notification
3. Discussion in private
4. Fix is developed
5. Security advisory created
6. Coordinated disclosure`,
        },
        {
          title: "Security Advisories",
          code: `# Create advisory:
1. Security tab > Advisories
2. New draft security advisory
3. Fill details:
   - Summary
   - Description
   - Severity
   - Affected versions
   - Patched versions
4. Publish when ready`,
        },
      ],
    },
  ],
  2: [
    {
      title: "SSH Keys",
      description:
        "Use SSH keys for secure authentication with GitHub.",
      examples: [
        {
          title: "Generate SSH Key",
          code: `# Generate new SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Or RSA (if ed25519 not supported):
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"

# Follow prompts:
# - Save location (default: ~/.ssh/id_ed25519)
# - Passphrase (optional but recommended)`,
        },
        {
          title: "Add SSH Key to GitHub",
          code: `# Steps:
1. Copy public key:
   cat ~/.ssh/id_ed25519.pub

2. GitHub > Settings > SSH and GPG keys
3. Click "New SSH key"
4. Paste public key
5. Add descriptive title
6. Add SSH key`,
        },
        {
          title: "Test SSH Connection",
          code: `# Test connection
ssh -T git@github.com

# Expected output:
# Hi username! You've successfully authenticated...`,
        },
        {
          title: "Use SSH for Git",
          code: `# Clone with SSH
git clone git@github.com:owner/repo.git

# Or change remote:
git remote set-url origin git@github.com:owner/repo.git`,
        },
        {
          title: "Multiple SSH Keys",
          code: `# Use different keys for different accounts
# Configure in ~/.ssh/config:

Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519

Host github-work
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_work`,
        },
      ],
    },
    {
      title: "GPG Commit Signing",
      description:
        "Sign commits with GPG to verify authenticity.",
      examples: [
        {
          title: "Generate GPG Key",
          code: `# Generate GPG key
gpg --full-generate-key

# Choose:
# - Key type: RSA and RSA
# - Key size: 4096
# - Expiration: 1y (or none)
# - Name and email
# - Passphrase`,
        },
        {
          title: "List GPG Keys",
          code: `# List keys
gpg --list-secret-keys --keyid-format=long

# Copy key ID (after sec)
# Format: XXXX YYYY ZZZZ AAAA BBBB CCCC DDDD EEEE FFFF 1234`,
        },
        {
          title: "Export Public Key",
          code: `# Export public key
gpg --armor --export KEY_ID

# Copy the output
# Starts with: -----BEGIN PGP PUBLIC KEY BLOCK-----`,
        },
        {
          title: "Add GPG Key to GitHub",
          code: `# Steps:
1. Copy public key
2. GitHub > Settings > SSH and GPG keys
3. Click "New GPG key"
4. Paste public key
5. Add GPG key`,
        },
        {
          title: "Configure Git for Signing",
          code: `# Configure Git
git config --global user.signingkey KEY_ID
git config --global commit.gpgsign true

# Or per repository:
git config user.signingkey KEY_ID
git config commit.gpgsign true`,
        },
        {
          title: "Sign Commits",
          code: `# Sign commit
git commit -S -m "Signed commit"

# Or automatically:
git commit -m "Auto-signed commit"

# Verify signature:
git log --show-signature`,
        },
      ],
    },
    {
      title: "Personal Access Tokens",
      description:
        "Use personal access tokens for API authentication and Git operations.",
      examples: [
        {
          title: "Create Personal Access Token",
          code: `# Steps:
1. GitHub > Settings > Developer settings
2. Personal access tokens > Tokens (classic)
3. Generate new token (classic)
4. Select scopes:
   - repo (full repository access)
   - workflow (GitHub Actions)
   - read:org (read org membership)
5. Generate token
6. Copy token immediately (shown only once)`,
        },
        {
          title: "Fine-Grained Tokens",
          code: `# Fine-grained tokens (beta):
1. Personal access tokens > Fine-grained tokens
2. Generate new token
3. Configure:
   - Token name
   - Expiration
   - Repository access
   - Permissions (granular)
4. Generate token`,
        },
        {
          title: "Use Token for Git",
          code: `# Clone with token
git clone https://TOKEN@github.com/owner/repo.git

# Or use as password:
git clone https://github.com/owner/repo.git
# Username: your-username
# Password: TOKEN`,
        },
        {
          title: "Token Security",
          bulletPoints: [
            "Store tokens securely",
            "Never commit tokens to repository",
            "Use environment variables",
            "Rotate tokens regularly",
            "Use minimum required scopes",
            "Set expiration dates",
            "Revoke unused tokens",
          ],
        },
      ],
    },
    {
      title: "OAuth Apps",
      description:
        "OAuth apps allow users to authorize third-party applications to access GitHub on their behalf.",
      examples: [
        {
          title: "OAuth App Registration",
          code: `# Steps:
1. GitHub > Settings > Developer settings
2. OAuth Apps > New OAuth App
3. Configure:
   - Application name
   - Homepage URL
   - Authorization callback URL
4. Register application`,
        },
        {
          title: "OAuth Scopes",
          code: `# Request scopes:
- repo: Full repository access
- user: Read user profile
- read:org: Read organization membership
- workflow: GitHub Actions access

# Users see requested permissions
# Can approve or deny`,
        },
        {
          title: "OAuth Flow",
          code: `# OAuth flow:
1. Redirect user to GitHub
2. User authorizes app
3. GitHub redirects with code
4. Exchange code for token
5. Use token for API calls`,
        },
      ],
    },
    {
      title: "GitHub Apps",
      description:
        "GitHub Apps provide more granular permissions and better security than OAuth apps.",
      examples: [
        {
          title: "GitHub App Benefits",
          code: `# Advantages:
- Granular permissions
- Per-repository installation
- Better security model
- Webhook events
- Marketplace integration
- No user impersonation`,
        },
        {
          title: "App Permissions",
          code: `# Configure permissions:
- Repository permissions
- Organization permissions
- Account permissions

# Set read/write/admin for each
# Only request needed permissions`,
        },
        {
          title: "App Installation",
          code: `# Install on:
- User account
- Organization
- Specific repositories

# Installation token:
- Scoped to installation
- Expires after 1 hour
- Auto-refresh as needed`,
        },
      ],
    },
    {
      title: "SAML SSO (Enterprise)",
      description:
        "SAML Single Sign-On for GitHub Enterprise Cloud organizations.",
      examples: [
        {
          title: "Enable SAML SSO",
          code: `# Steps (Organization owner):
1. Organization > Settings > Security
2. Enable SAML single sign-on
3. Configure:
   - Identity provider (IdP)
   - SSO URL
   - Certificate
4. Test connection
5. Enable SAML`,
        },
        {
          title: "SAML Configuration",
          code: `# Required from IdP:
- SSO URL (SAML 2.0 endpoint)
- Certificate (X.509)
- Issuer (Entity ID)

# GitHub provides:
- Assertion Consumer Service URL
- Entity ID`,
        },
        {
          title: "Authorize Users",
          code: `# After enabling SAML:
1. Users must authorize
2. Redirected to IdP
3. Authenticate with IdP
4. Redirected back to GitHub
5. Access granted`,
        },
        {
          title: "SAML Benefits",
          code: `# Benefits:
- Centralized authentication
- Single sign-on experience
- Organization-wide enforcement
- Integration with existing IdP
- Better security control`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Branch Protection",
      description:
        "Protect important branches from unauthorized changes.",
      examples: [
        {
          title: "Enable Branch Protection",
          code: `# Steps:
1. Repository > Settings > Branches
2. Add rule
3. Branch name pattern: main (or *)
4. Configure rules:
   - Require pull request reviews
   - Require status checks
   - Require linear history
   - Include administrators
5. Create rule`,
        },
        {
          title: "Protection Rules",
          code: `# Available rules:
- Require pull request reviews
- Require status checks
- Require conversation resolution
- Require signed commits
- Require linear history
- Restrict pushes
- Restrict deletions
- Allow force pushes (not recommended)
- Allow deletions (not recommended)`,
        },
        {
          title: "Branch Protection via API",
          code: `# Update branch protection
PUT /repos/{owner}/{repo}/branches/{branch}/protection

# Body:
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["ci"]
  },
  "enforce_admins": false,
  "required_pull_request_reviews": {
    "required_approving_review_count": 1
  },
  "restrictions": null
}`,
        },
      ],
    },
    {
      title: "Required Reviews",
      description:
        "Require pull request reviews before merging.",
      examples: [
        {
          title: "Configure Required Reviews",
          code: `# In branch protection:
- Require pull request reviews before merging
- Required number of approvals: 1 (or more)
- Dismiss stale pull request approvals
- Require review from Code Owners
- Restrict who can dismiss reviews`,
        },
        {
          title: "Review Requirements",
          code: `# Options:
- Minimum approvals: 1-6
- Dismiss stale approvals: When new commits pushed
- Require Code Owner review: If CODEOWNERS file exists
- Restrict dismissals: Only specific users/teams`,
        },
        {
          title: "CODEOWNERS File",
          code: `# Create .github/CODEOWNERS
# Syntax:
* @team-name
/docs/ @docs-team
*.js @js-team @js-lead

# Code owners automatically requested
# Their approval required if enabled`,
        },
      ],
    },
    {
      title: "Status Checks",
      description:
        "Require status checks to pass before merging pull requests.",
      examples: [
        {
          title: "Enable Status Checks",
          code: `# In branch protection:
- Require status checks to pass before merging
- Require branches to be up to date before merging
- Status checks to require:
  - CI build
  - Linting
  - Tests
  - Security scans`,
        },
        {
          title: "Status Check Sources",
          code: `# Status checks from:
- GitHub Actions workflows
- Third-party CI/CD services
- Custom integrations
- Pre-commit hooks

# Must be reported via API:
POST /repos/{owner}/{repo}/statuses/{sha}`,
        },
        {
          title: "Required vs Optional",
          code: `# Required checks:
- Must pass to merge
- Block merge if failing
- Shown in PR status

# Optional checks:
- Don't block merge
- Still visible in PR
- Useful for informational checks`,
        },
      ],
    },
    {
      title: "Secret Management",
      description:
        "Manage secrets securely in GitHub repositories and workflows.",
      examples: [
        {
          title: "Repository Secrets",
          code: `# Add repository secret:
1. Repository > Settings > Secrets and variables > Actions
2. New repository secret
3. Name: MY_SECRET
4. Value: secret-value
5. Add secret

# Available in workflows:
env:
  MY_VAR: $\{{ secrets.MY_SECRET }}`,
        },
        {
          title: "Organization Secrets",
          code: `# Add organization secret:
1. Organization > Settings > Secrets > Actions
2. New organization secret
3. Configure:
   - Name
   - Value
   - Repository access (all or selected)
4. Add secret`,
        },
        {
          title: "Environment Secrets",
          code: `# Create environment:
1. Repository > Settings > Environments
2. New environment
3. Add secrets to environment
4. Use in workflow:
   environment: production`,
        },
        {
          title: "Secret Best Practices",
          bulletPoints: [
            "Never commit secrets to repository",
            "Use GitHub Secrets for sensitive data",
            "Rotate secrets regularly",
            "Use minimum required access",
            "Audit secret usage",
            "Use environment-specific secrets",
            "Mask secrets in logs",
          ],
        },
      ],
    },
    {
      title: "Dependency Management",
      description:
        "Manage dependencies securely to prevent vulnerabilities.",
      examples: [
        {
          title: "Keep Dependencies Updated",
          code: `# Use Dependabot:
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"`,
        },
        {
          title: "Pin Dependencies",
          code: `# Pin exact versions:
# package.json
{
  "dependencies": {
    "package-name": "1.2.3"  # Exact version
  }
}

# Or use lock files:
# package-lock.json
# requirements.txt with ==`,
        },
        {
          title: "Review Dependency Updates",
          code: `# Best practices:
- Review Dependabot PRs
- Test updates before merging
- Check changelogs
- Verify compatibility
- Update lock files`,
        },
        {
          title: "Remove Unused Dependencies",
          code: `# Regularly audit:
- Remove unused packages
- Check for vulnerabilities
- Update outdated packages
- Use dependency analysis tools`,
        },
      ],
    },
    {
      title: "Security Advisories",
      description:
        "Create and manage security advisories for vulnerabilities in your repository.",
      examples: [
        {
          title: "Create Security Advisory",
          code: `# Steps:
1. Repository > Security tab
2. Advisories > New draft security advisory
3. Fill details:
   - Summary
   - Description
   - Severity (low, moderate, high, critical)
   - CVE identifier (optional)
   - Affected versions
   - Patched versions
4. Save draft`,
        },
        {
          title: "Advisory Workflow",
          code: `# Process:
1. Create draft advisory
2. Add affected packages
3. Add credits (if applicable)
4. Review and publish
5. GitHub creates:
   - Security advisory page
   - CVE (if requested)
   - Security update PR`,
        },
        {
          title: "Advisory Severity",
          code: `# Severity levels:
- Critical: Immediate action required
- High: Action required soon
- Moderate: Action recommended
- Low: Action optional

# Based on CVSS score`,
        },
        {
          title: "Publish Advisory",
          code: `# When ready:
1. Review all information
2. Click "Publish advisory"
3. Choose disclosure:
   - Public immediately
   - Private (coordinate disclosure)
4. Publish

# Creates public advisory
# Notifies dependents (if package)`,
        },
      ],
    },
  ],
};

