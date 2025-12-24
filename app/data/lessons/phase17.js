export const phase17Content = {
  1: [
    {
      title: "Plumbing Commands",
      description:
        "Use Git's low-level plumbing commands for advanced operations.",
      examples: [
        {
          title: "What are Plumbing Commands",
          code: `# Plumbing vs Porcelain:
# Porcelain: User-friendly commands (git add, commit)
# Plumbing: Low-level commands (git hash-object, cat-file)

# Plumbing commands:
- Direct object manipulation
- Lower-level operations
- More control
- Less user-friendly

# Use when:
- Need fine-grained control
- Building tools
- Understanding internals`,
        },
        {
          title: "Object Commands",
          code: `# Object commands:
git hash-object    # Create object from file
git cat-file       # Read object
git update-index   # Update index
git write-tree     # Write tree object
git commit-tree    # Create commit object

# Example:
echo "test" | git hash-object -w --stdin
git cat-file -p <hash>`,
        },
        {
          title: "Ref Commands",
          code: `# Ref commands:
git update-ref     # Update reference
git symbolic-ref   # Symbolic references
git for-each-ref   # List all refs
git show-ref       # Show refs

# Example:
git update-ref refs/heads/new-branch HEAD
git symbolic-ref HEAD refs/heads/main`,
        },
        {
          title: "Index Commands",
          code: `# Index commands:
git update-index   # Update index
git ls-files       # List indexed files
git read-tree      # Read tree into index
git write-tree     # Write index as tree

# Example:
git update-index --add file.txt
git ls-files --stage`,
        },
      ],
    },
    {
      title: "Object Manipulation",
      description:
        "Manipulate Git objects directly for advanced operations.",
      examples: [
        {
          title: "Git Object Types",
          code: `# Object types:
- blob: File content
- tree: Directory structure
- commit: Commit object
- tag: Tag object

# Each object has:
- Type
- Size
- Content
- SHA-1 hash`,
        },
        {
          title: "Create Objects",
          code: `# Create blob:
echo "content" | git hash-object -w --stdin

# Create tree:
git write-tree

# Create commit:
git commit-tree <tree-hash> -p <parent> -m "message"

# Create tag:
git mktag < tag-file`,
        },
        {
          title: "Read Objects",
          code: `# Read object:
git cat-file -t <hash>    # Type
git cat-file -s <hash>    # Size
git cat-file -p <hash>    # Pretty print

# Example:
git cat-file -p HEAD      # Show commit
git cat-file -p HEAD^{tree}  # Show tree
git cat-file -p HEAD:file.txt  # Show file`,
        },
        {
          title: "Object Storage",
          code: `# Objects stored in:
.git/objects/

# Structure:
.git/objects/ab/c123...
# ab = first 2 chars of hash
# c123... = rest of hash

# Pack files:
.git/objects/pack/
# Compressed objects
# For efficiency`,
        },
      ],
    },
    {
      title: "Ref Manipulation",
      description:
        "Manipulate Git references directly.",
      examples: [
        {
          title: "Ref Types",
          code: `# Ref types:
- heads: Branch refs (refs/heads/main)
- tags: Tag refs (refs/tags/v1.0)
- remotes: Remote refs (refs/remotes/origin/main)
- stash: Stash refs (refs/stash)

# Symbolic refs:
- HEAD: Points to current branch
- FETCH_HEAD: Last fetched ref`,
        },
        {
          title: "Update Refs",
          code: `# Update ref:
git update-ref refs/heads/branch-name <commit-hash>

# Create branch:
git update-ref refs/heads/new-branch HEAD

# Delete ref:
git update-ref -d refs/heads/old-branch

# Move ref:
git update-ref refs/heads/branch HEAD~1`,
        },
        {
          title: "Symbolic Refs",
          code: `# Symbolic refs:
# Point to other refs, not commits

# Create:
git symbolic-ref refs/heads/main refs/heads/develop

# Read:
git symbolic-ref HEAD

# Update:
git symbolic-ref HEAD refs/heads/feature`,
        },
        {
          title: "List Refs",
          code: `# List all refs:
git for-each-ref

# Filter:
git for-each-ref refs/heads/
git for-each-ref --format='%(refname) %(objectname)'

# Show refs:
git show-ref
git show-ref --heads
git show-ref --tags`,
        },
      ],
    },
    {
      title: "Index Manipulation",
      description:
        "Manipulate the Git index (staging area) directly.",
      examples: [
        {
          title: "Index Structure",
          code: `# Index file:
.git/index

# Contains:
- File paths
- Object hashes
- Timestamps
- File modes
- Stage numbers

# Stage numbers:
- 0: Normal
- 1: Base (merge)
- 2: Ours (merge)
- 3: Theirs (merge)`,
        },
        {
          title: "Update Index",
          code: `# Add file:
git update-index --add file.txt

# Remove file:
git update-index --remove file.txt

# Update file:
git update-index file.txt

# Set file mode:
git update-index --chmod=+x script.sh

# Mark as unchanged:
git update-index --assume-unchanged file.txt`,
        },
        {
          title: "Read Index",
          code: `# List indexed files:
git ls-files

# Show details:
git ls-files --stage

# Show unmerged:
git ls-files --unmerged

# Show ignored:
git ls-files --others --ignored --exclude-standard`,
        },
        {
          title: "Index Operations",
          code: `# Read tree into index:
git read-tree <tree-hash>

# Write index as tree:
git write-tree

# Clear index:
git read-tree --empty

# Merge trees:
git read-tree -m <base> <ours> <theirs>`,
        },
      ],
    },
    {
      title: "Custom Merge Drivers",
      description:
        "Create custom merge drivers for special file types.",
      examples: [
        {
          title: "What are Merge Drivers",
          code: `# Merge drivers:
- Custom merge logic
- For specific file types
- Handle conflicts automatically
- Define merge strategy

# Use cases:
- Configuration files
- Lock files
- Generated files
- Binary files`,
        },
        {
          title: "Define Merge Driver",
          code: `# In .gitconfig:
[merge "ours"]
  name = "Keep ours"
  driver = true

[merge "custom"]
  name = "Custom merge"
  driver = merge-tool.sh %O %A %B %P

# Parameters:
# %O: Base version
# %A: Our version
# %B: Their version
# %P: Result path`,
        },
        {
          title: "Use Merge Driver",
          code: `# In .gitattributes:
*.lock merge=ours
*.config merge=custom
package-lock.json merge=ours

# Driver script example:
#!/bin/bash
base=$1
ours=$2
theirs=$3
result=$4

# Custom merge logic
# Write to $result`,
        },
        {
          title: "Merge Driver Examples",
          code: `# Keep ours:
[merge "ours"]
  driver = true

# Keep theirs:
[merge "theirs"]
  driver = git merge-file -X theirs %A %O %B

# Custom script:
[merge "json"]
  driver = merge-json.sh %O %A %B %P`,
        },
      ],
    },
    {
      title: "Custom Diff Drivers",
      description:
        "Create custom diff drivers for special file types.",
      examples: [
        {
          title: "What are Diff Drivers",
          code: `# Diff drivers:
- Custom diff logic
- For specific file types
- Better diff output
- Format-specific diffs

# Use cases:
- Binary files
- Compressed files
- Database dumps
- Configuration files`,
        },
        {
          title: "Define Diff Driver",
          code: `# In .gitconfig:
[diff "custom"]
  textconv = diff-tool.sh

# Or:
[diff "custom"]
  command = diff-tool.sh

# textconv: Convert to text
# command: Custom diff command`,
        },
        {
          title: "Use Diff Driver",
          code: `# In .gitattributes:
*.db diff=custom
*.bin diff=hex
*.pdf diff=pdf

# textconv example:
[diff "hex"]
  textconv = hexdump -C

# command example:
[diff "custom"]
  command = custom-diff.sh`,
        },
        {
          title: "Diff Driver Examples",
          code: `# PDF:
[diff "pdf"]
  textconv = pdftotext

# Images:
[diff "image"]
  textconv = identify

# Database:
[diff "db"]
  textconv = sqlite-dump.sh`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Repository Structure on GitHub",
      description:
        "Understand how GitHub organizes and stores repositories.",
      examples: [
        {
          title: "GitHub Repository Components",
          code: `# Repository includes:
- Git repository data
- Issues
- Pull requests
- Discussions
- Wiki
- Releases
- Actions workflows
- Settings
- Webhooks

# All stored separately
# Linked to repository`,
        },
        {
          title: "Repository URL Structure",
          code: `# Repository URLs:
https://github.com/owner/repo

# Components:
- owner: User or organization
- repo: Repository name

# Sub-resources:
- /issues
- /pulls
- /releases
- /actions
- /settings`,
        },
        {
          title: "Repository Metadata",
          code: `# Metadata stored:
- Name and description
- Visibility (public/private)
- Default branch
- Topics/tags
- Language detection
- Statistics
- Permissions
- Settings

# Accessible via:
- Web UI
- API
- Git operations`,
        },
        {
          title: "Repository Organization",
          code: `# Organized by:
- Owner (user/org)
- Repository name
- Topics
- Language
- Stars
- Forks
- Activity

# Searchable:
- Full-text search
- Code search
- Advanced filters`,
        },
      ],
    },
    {
      title: "How GitHub Stores Data",
      description:
        "Understand GitHub's data storage architecture.",
      examples: [
        {
          title: "Git Data Storage",
          code: `# Git objects:
- Stored as Git objects
- Compressed in pack files
- Distributed across servers
- Replicated for redundancy

# Storage:
- Blob storage
- Pack files
- References
- Reflog

# Optimizations:
- Delta compression
- Pack files
- Shallow clones
- Partial clones`,
        },
        {
          title: "Metadata Storage",
          code: `# Metadata stored separately:
- Issues: Database
- PRs: Database
- Comments: Database
- Labels: Database
- Milestones: Database
- Settings: Database

# Not in Git:
- Stored in databases
- Queryable via API
- Searchable
- Indexed`,
        },
        {
          title: "File Storage",
          code: `# Files stored:
- Releases: Object storage
- Artifacts: Object storage
- Packages: Package registries
- Actions logs: Log storage
- Wiki: Git repository

# Storage types:
- Git objects
- Blob storage
- Databases
- CDN for static assets`,
        },
        {
          title: "Data Replication",
          code: `# Replication:
- Multiple data centers
- Geographic distribution
- Redundancy
- Backup systems

# Benefits:
- High availability
- Disaster recovery
- Performance
- Reliability`,
        },
      ],
    },
    {
      title: "GitHub's Infrastructure",
      description:
        "Learn about GitHub's technical infrastructure.",
      examples: [
        {
          title: "Architecture Overview",
          code: `# Infrastructure components:
- Web servers
- Application servers
- Database clusters
- Git servers
- Storage systems
- CDN
- Load balancers
- Monitoring

# Architecture:
- Distributed
- Scalable
- Redundant
- High availability`,
        },
        {
          title: "Git Operations",
          code: `# Git operations:
- Handled by Git servers
- Optimized for performance
- Cached for speed
- Load balanced

# Features:
- Smart HTTP
- SSH support
- Git protocol
- LFS support`,
        },
        {
          title: "API Infrastructure",
          code: `# API infrastructure:
- REST API
- GraphQL API
- Webhooks
- Rate limiting
- Authentication

# Performance:
- Caching
- CDN
- Load balancing
- Rate limiting`,
        },
        {
          title: "Actions Infrastructure",
          code: `# Actions infrastructure:
- GitHub-hosted runners
- Self-hosted runners
- Job queues
- Artifact storage
- Log storage

# Scalability:
- Auto-scaling
- Multiple regions
- Job distribution
- Resource management`,
        },
        {
          title: "Security Infrastructure",
          code: `# Security features:
- Encryption (at rest, in transit)
- DDoS protection
- Authentication systems
- Access controls
- Audit logging
- Security scanning

# Compliance:
- SOC 2
- ISO 27001
- GDPR
- HIPAA (Enterprise)`,
        },
      ],
    },
  ],
  3: [
    {
      title: "GitHub Apps Development",
      description:
        "Develop custom GitHub Apps to extend GitHub functionality.",
      examples: [
        {
          title: "GitHub App Architecture",
          code: `# App components:
- App registration
- Webhook endpoint
- OAuth flow
- API integration
- Installation management

# Technologies:
- Node.js
- Python
- Ruby
- Any language with HTTP

# Authentication:
- JWT for app
- Installation tokens for API`,
        },
        {
          title: "Create GitHub App",
          code: `# Steps:
1. Organization/User > Settings > Developer settings
2. GitHub Apps > New GitHub App
3. Configure:
   - Name
   - Description
   - Homepage URL
   - Webhook URL
   - Permissions
   - Events
4. Generate private key
5. Save App ID and Client ID`,
        },
        {
          title: "App Development",
          code: `# Basic app structure:
// app.js
const express = require('express');
const app = express();

app.post('/webhook', (req, res) => {
  // Handle webhook
  const event = req.headers['x-github-event'];
  const payload = req.body;
  
  // Process event
  // Make API calls
});

app.listen(3000);`,
        },
        {
          title: "App Authentication",
          code: `# Generate JWT:
const jwt = require('jsonwebtoken');
const fs = require('fs');

const privateKey = fs.readFileSync('private-key.pem');
const appId = 'YOUR_APP_ID';

const token = jwt.sign(
  { iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + 600, iss: appId },
  privateKey,
  { algorithm: 'RS256' }
);

# Get installation token:
# POST /app/installations/{installation_id}/access_tokens`,
        },
        {
          title: "App Deployment",
          code: `# Deployment options:
- Heroku
- AWS
- Azure
- Google Cloud
- Your own server

# Requirements:
- HTTPS endpoint
- Webhook URL accessible
- Handle events
- Make API calls

# Best practices:
- Error handling
- Logging
- Monitoring
- Security`,
        },
      ],
    },
    {
      title: "CLI Extensions",
      description:
        "Create extensions for GitHub CLI to add custom functionality.",
      examples: [
        {
          title: "Extension Types",
          code: `# Extension languages:
- Bash
- JavaScript/TypeScript
- Python
- Ruby
- Go
- Any executable

# Extension structure:
extension-name/
  extension.sh (or .js, .py, etc.)
  README.md`,
        },
        {
          title: "Create Extension",
          code: `# Create extension:
gh extension create my-extension

# Creates:
my-extension/
  .gitignore
  README.md
  my-extension.sh

# Edit script:
#!/usr/bin/env bash
set -e

echo "Hello from my extension!"

# Make executable:
chmod +x my-extension.sh`,
        },
        {
          title: "Extension Development",
          code: `# Bash example:
#!/usr/bin/env bash
# gh extension

command=$1

case "$command" in
  list)
    gh repo list
    ;;
  create)
    gh repo create "$2"
    ;;
  *)
    echo "Usage: gh my-extension [list|create]"
    ;;
esac

# JavaScript example:
#!/usr/bin/env node
const { execSync } = require('child_process');

const command = process.argv[2];
execSync(\`gh repo \${command}\`, { stdio: 'inherit' });`,
        },
        {
          title: "Publish Extension",
          code: `# Publish to GitHub:
1. Create repository
2. Push extension code
3. Tag release
4. Install:
   gh extension install owner/extension-name

# Or local:
gh extension install ./local-extension

# Or from URL:
gh extension install https://github.com/owner/extension`,
        },
      ],
    },
    {
      title: "Browser Extensions",
      description:
        "Create browser extensions to enhance GitHub in the browser.",
      examples: [
        {
          title: "Extension Types",
          code: `# Browser extensions:
- Chrome extension
- Firefox extension
- Edge extension
- Safari extension

# Functionality:
- UI enhancements
- Additional features
- Automation
- Integration with other tools`,
        },
        {
          title: "Extension Development",
          code: `# Chrome extension structure:
extension/
  manifest.json
  content.js
  background.js
  popup.html
  icons/

# manifest.json:
{
  "manifest_version": 3,
  "name": "GitHub Extension",
  "version": "1.0",
  "permissions": ["activeTab"],
  "content_scripts": [{
    "matches": ["https://github.com/*"],
    "js": ["content.js"]
  }]
}`,
        },
        {
          title: "Content Script Example",
          code: `// content.js
// Enhance GitHub UI

// Add button to PR page
if (window.location.pathname.includes('/pull/')) {
  const button = document.createElement('button');
  button.textContent = 'Custom Action';
  button.onclick = () => {
    // Custom functionality
  };
  document.querySelector('.gh-header-actions').appendChild(button);
}`,
        },
        {
          title: "Popular Extensions",
          code: `# Examples:
- Octotree: File tree
- Refined GitHub: UI improvements
- GitHub File Icon: File icons
- GitHub Hovercard: Hover cards
- Notifier for GitHub: Notifications

# Learn from:
- Open source extensions
- Extension stores
- GitHub repositories`,
        },
      ],
    },
    {
      title: "IDE Integrations",
      description:
        "Integrate GitHub with IDEs and development tools.",
      examples: [
        {
          title: "IDE Integration Types",
          code: `# Integration features:
- Git operations
- PR management
- Code review
- Issue tracking
- Actions integration
- Code search

# Popular IDEs:
- VS Code
- IntelliJ IDEA
- PyCharm
- Eclipse
- Atom`,
        },
        {
          title: "VS Code Integration",
          code: `# VS Code extensions:
- GitHub Pull Requests
- GitHub Copilot
- GitLens
- GitHub Actions

# Features:
- View PRs
- Review code
- Create PRs
- Merge PRs
- View issues
- Actions workflows`,
        },
        {
          title: "IntelliJ Integration",
          code: `# IntelliJ plugins:
- GitHub
- Git Integration
- GitHub Copilot

# Features:
- Clone repositories
- Create PRs
- Review code
- View issues
- Actions integration`,
        },
        {
          title: "Custom IDE Integration",
          code: `# Build custom integration:
- Use GitHub API
- IDE plugin SDK
- Webhooks
- OAuth

# Example flow:
1. User action in IDE
2. Call GitHub API
3. Display results
4. Handle responses

# Technologies:
- IDE plugin framework
- GitHub API client
- OAuth library`,
        },
      ],
    },
  ],
  4: [
    {
      title: "Importing from Other VCS",
      description:
        "Import repositories from other version control systems.",
      examples: [
        {
          title: "Supported VCS",
          code: `# Can import from:
- Subversion (SVN)
- Mercurial (Hg)
- Perforce
- TFS
- CVS
- Bazaar

# Import methods:
- GitHub Importer
- git-svn
- git-remote-hg
- Manual import`,
        },
        {
          title: "GitHub Importer",
          code: `# Steps:
1. Repository > Settings
2. Scroll to "Danger Zone"
3. Click "Import code"
4. Enter repository URL
5. Choose repository name
6. Select visibility
7. Start import

# Supports:
- Subversion
- Mercurial
- TFS
- Direct Git URLs`,
        },
        {
          title: "Import from SVN",
          code: `# Using git-svn:
# Clone SVN repository:
git svn clone https://svn.example.com/repo

# Or existing repo:
git svn init https://svn.example.com/repo
git svn fetch

# Clean up:
git svn rebase
git remote add origin https://github.com/owner/repo.git
git push -u origin main`,
        },
        {
          title: "Import from Mercurial",
          code: `# Using git-remote-hg:
# Install:
pip install git-remote-hg

# Clone:
git clone hg::https://hg.example.com/repo

# Or convert:
hg-fast-export.sh -r /path/to/hg/repo

# Then:
cd repo.git
git remote add origin https://github.com/owner/repo.git
git push -u origin main`,
        },
        {
          title: "Import Best Practices",
          bulletPoints: [
            "Preserve history when possible",
            "Test import before finalizing",
            "Verify all branches imported",
            "Check tags imported",
            "Update documentation",
            "Notify team members",
            "Archive old repository",
          ],
        },
      ],
    },
    {
      title: "Repository Migration",
      description:
        "Migrate repositories between GitHub accounts or organizations.",
      examples: [
        {
          title: "Transfer Repository",
          code: `# Steps:
1. Repository > Settings
2. Scroll to "Danger Zone"
3. Click "Transfer ownership"
4. Enter new owner name
5. Type repository name to confirm
6. Transfer repository

# Requirements:
- Admin access
- New owner must accept
- Can transfer back`,
        },
        {
          title: "Transfer Considerations",
          code: `# What transfers:
- Repository code
- Issues
- Pull requests
- Releases
- Wiki
- Settings

# What doesn't transfer:
- Stars
- Watchers
- Forks (become forks of new location)
- Some webhooks
- Some integrations`,
        },
        {
          title: "Bulk Migration",
          code: `# Migrate multiple repos:
# Use GitHub API:
# List repositories
GET /orgs/{org}/repos

# Transfer each:
POST /repos/{owner}/{repo}/transfer
{
  "new_owner": "new-org"
}

# Or use GitHub CLI:
gh repo list org-name | while read repo; do
  gh repo transfer $repo --target new-org
done`,
        },
        {
          title: "Migration Checklist",
          bulletPoints: [
            "Backup repositories",
            "Notify team members",
            "Update documentation",
            "Update CI/CD configurations",
            "Update webhooks",
            "Update integrations",
            "Test after migration",
            "Archive old repositories",
          ],
        },
      ],
    },
    {
      title: "Issue Migration",
      description:
        "Migrate issues from other systems or repositories.",
      examples: [
        {
          title: "Import Issues",
          code: `# Methods:
- GitHub Importer (for some systems)
- GitHub API
- Third-party tools
- Manual migration

# GitHub API:
POST /repos/{owner}/{repo}/issues
{
  "title": "Issue title",
  "body": "Issue description",
  "labels": ["bug"],
  "assignees": ["username"]
}`,
        },
        {
          title: "Issue Migration Tools",
          code: `# Tools:
- GitHub Importer
- github-issue-migrator
- jira-github-migrator
- Custom scripts

# Considerations:
- Preserve issue numbers (if possible)
- Maintain relationships
- Preserve comments
- Preserve labels
- Preserve assignees`,
        },
        {
          title: "Migrate from Jira",
          code: `# Process:
1. Export from Jira
2. Transform data
3. Import via API
4. Link issues
5. Update references

# Tools:
- Jira export
- GitHub API
- Migration script

# Map fields:
- Jira issue → GitHub issue
- Jira comments → GitHub comments
- Jira labels → GitHub labels`,
        },
        {
          title: "Issue Migration Best Practices",
          bulletPoints: [
            "Export all data first",
            "Test with small batch",
            "Preserve issue numbers if possible",
            "Maintain relationships",
            "Update references in code",
            "Notify users",
            "Document migration",
          ],
        },
      ],
    },
    {
      title: "Wiki Migration",
      description:
        "Migrate wiki content to or from GitHub.",
      examples: [
        {
          title: "GitHub Wiki",
          code: `# GitHub Wiki:
- Git repository
- Cloneable
- Editable via web or Git
- Markdown format

# Clone wiki:
git clone https://github.com/owner/repo.wiki.git

# Wiki structure:
- Home.md
- Other pages
- Images/`,
        },
        {
          title: "Import Wiki",
          code: `# Methods:
- Clone wiki repo
- Add files
- Push changes

# Steps:
1. Clone wiki repository
2. Add markdown files
3. Commit changes
4. Push to wiki

# Or via web:
1. Go to Wiki tab
2. Create pages
3. Edit content`,
        },
        {
          title: "Export Wiki",
          code: `# Export wiki:
git clone https://github.com/owner/repo.wiki.git

# Files are markdown
# Can convert to other formats

# Convert to HTML:
# Use markdown converter
# Or GitHub Pages`,
        },
        {
          title: "Wiki Migration Tools",
          code: `# Tools:
- Git (clone/push)
- Markdown converters
- Wiki converters
- Custom scripts

# From other wikis:
- Confluence → Markdown
- MediaWiki → Markdown
- DokuWiki → Markdown
- Custom → Markdown

# Then import to GitHub Wiki`,
        },
        {
          title: "Wiki Best Practices",
          bulletPoints: [
            "Use clear page names",
            "Organize with structure",
            "Link between pages",
            "Keep updated",
            "Use images appropriately",
            "Follow markdown standards",
            "Version control via Git",
          ],
        },
      ],
    },
  ],
};

