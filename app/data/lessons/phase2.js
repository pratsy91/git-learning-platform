export const phase2Content = {
  1: [
    {
      title: "Account Creation and Verification",
      description: "Setting up your GitHub account is the first step to using the platform.",
      examples: [
        {
          title: "Create Account",
          description: "Visit github.com and sign up with email or username",
          code: `# Steps:
1. Go to github.com
2. Click "Sign up"
3. Enter username, email, password
4. Verify email address
5. Complete profile setup`
        },
        {
          title: "Email Verification",
          description: "GitHub sends verification email to confirm your account",
          code: `# Check your email inbox
# Click verification link
# Account is now verified`
        }
      ]
    },
    {
      title: "Profile Customization",
      description: "Make your GitHub profile stand out with customization options.",
      examples: [
        {
          title: "Profile README",
          description: "Create a README.md in a repository named after your username",
          code: `# Repository: username/username
# File: README.md
# This displays on your profile page

# Example README.md:
---
### Hi there 👋
I'm a developer passionate about...
- 🔭 Working on...
- 🌱 Learning...
- 💬 Ask me about...
- 📫 Reach me at...
---`
        },
        {
          title: "Pin Repositories",
          description: "Showcase your best work on your profile",
          code: `# Steps:
1. Go to your profile
2. Click "Customize your pins"
3. Select up to 6 repositories
4. Arrange them in order`
        },
        {
          title: "Contributions Graph",
          description: "Visual representation of your GitHub activity",
          code: `# Shows:
- Green squares: Contributions
- Darker green: More contributions
- Calendar view of activity
- Streak counter`
        }
      ]
    },
    {
      title: "Settings - Account, Profile, Emails, Notifications",
      description: "Configure your GitHub account settings for optimal experience.",
      examples: [
        {
          title: "Account Settings",
          code: `# Access: Settings > Account
# Options:
- Change username
- Delete account
- Export account data
- Manage billing`
        },
        {
          title: "Profile Settings",
          code: `# Access: Settings > Profile
# Options:
- Name
- Bio
- Company
- Location
- Website
- Twitter username`
        },
        {
          title: "Email Settings",
          code: `# Access: Settings > Emails
# Options:
- Add email addresses
- Set primary email
- Keep email private
- Block command line pushes`
        },
        {
          title: "Notification Settings",
          code: `# Access: Settings > Notifications
# Options:
- Email notifications
- Web notifications
- Mobile notifications
- Customize notification preferences`
        }
      ]
    },
    {
      title: "Two-Factor Authentication (2FA)",
      description: "Add an extra layer of security to your GitHub account.",
      examples: [
        {
          title: "Enable 2FA",
          code: `# Steps:
1. Settings > Password and authentication
2. Click "Enable two-factor authentication"
3. Choose authentication method:
   - Authenticator app (recommended)
   - SMS
4. Follow setup instructions
5. Save recovery codes`
        },
        {
          title: "Authenticator App Setup",
          code: `# Recommended apps:
- Google Authenticator
- Microsoft Authenticator
- Authy
- 1Password

# Process:
1. Scan QR code with app
2. Enter verification code
3. Save recovery codes`
        },
        {
          title: "Recovery Codes",
          description: "Save these in a safe place - you'll need them if you lose access",
          code: `# Recovery codes allow:
- Account recovery if 2FA device is lost
- One-time use only
- Generate new codes anytime`
        }
      ]
    },
    {
      title: "SSH Keys and GPG Keys",
      description: "Secure authentication and commit signing for GitHub.",
      examples: [
        {
          title: "Generate SSH Key",
          code: `# Generate new SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Or use RSA
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"

# Save to default location: ~/.ssh/id_ed25519`
        },
        {
          title: "Add SSH Key to GitHub",
          code: `# 1. Copy public key
cat ~/.ssh/id_ed25519.pub

# 2. GitHub: Settings > SSH and GPG keys
# 3. Click "New SSH key"
# 4. Paste public key
# 5. Add title and save`
        },
        {
          title: "Test SSH Connection",
          code: `ssh -T git@github.com

# Expected output:
# Hi username! You've successfully authenticated...`
        },
        {
          title: "Generate GPG Key",
          code: `# Install GPG (if needed)
# macOS: brew install gnupg
# Linux: sudo apt-get install gnupg

# Generate key
gpg --full-generate-key

# Follow prompts:
# - Key type: RSA and RSA (default)
# - Key size: 4096
# - Expiration: Your choice
# - Name, email, comment`
        },
        {
          title: "Add GPG Key to GitHub",
          code: `# 1. List GPG keys
gpg --list-secret-keys --keyid-format=long

# 2. Copy public key
gpg --armor --export YOUR_KEY_ID

# 3. GitHub: Settings > SSH and GPG keys
# 4. Click "New GPG key"
# 5. Paste public key and save`
        },
        {
          title: "Configure Git to Use GPG",
          code: `# Set GPG key for signing
git config --global user.signingkey YOUR_KEY_ID

# Enable signing by default
git config --global commit.gpgsign true

# Or sign individual commits
git commit -S -m "Signed commit"`
        }
      ]
    },
    {
      title: "Personal Access Tokens",
      description: "Tokens for authenticating to GitHub API and Git operations.",
      examples: [
        {
          title: "Create Classic Token",
          code: `# Steps:
1. Settings > Developer settings
2. Personal access tokens > Tokens (classic)
3. Generate new token (classic)
4. Select scopes/permissions:
   - repo (full control)
   - workflow (GitHub Actions)
   - read:org (read org membership)
   - etc.
5. Generate token
6. Copy token immediately (shown only once)`
        },
        {
          title: "Create Fine-Grained Token",
          code: `# Steps:
1. Settings > Developer settings
2. Personal access tokens > Fine-grained tokens
3. Generate new token
4. Configure:
   - Token name
   - Expiration
   - Repository access (all or specific)
   - Permissions (granular control)
5. Generate token`
        },
        {
          title: "Use Token for Git",
          code: `# Clone with token
git clone https://TOKEN@github.com/user/repo.git

# Or use as password when prompted
# Username: your_username
# Password: your_token`
        },
        {
          title: "Use Token in API",
          code: `# Example: Using curl
curl -H "Authorization: token YOUR_TOKEN" \\
     https://api.github.com/user

# Or with username
curl -u username:token \\
     https://api.github.com/user`
        },
        {
          title: "Token Best Practices",
          bulletPoints: [
            "Use fine-grained tokens when possible (more secure)",
            "Set appropriate expiration dates",
            "Only grant necessary permissions",
            "Store tokens securely (never commit to repo)",
            "Revoke unused tokens regularly",
            "Use environment variables for tokens in scripts"
          ]
        }
      ]
    }
  ],
  2: [
    {
      title: "Create Repositories",
      description: "Repositories are where your project lives on GitHub.",
      examples: [
        {
          title: "Create Public Repository",
          code: `# Steps:
1. Click "+" icon > New repository
2. Repository name
3. Description (optional)
4. Choose: Public
5. Initialize with README (optional)
6. Add .gitignore (optional)
7. Choose license (optional)
8. Click "Create repository"`
        },
        {
          title: "Create Private Repository",
          code: `# Same steps, but choose "Private"
# Private repos are only visible to:
- Repository owner
- Collaborators
- Organization members (if org repo)`
        },
        {
          title: "Create from Template",
          code: `# Steps:
1. Click "Use this template"
2. Choose "Create a new repository"
3. Configure repository
4. Create repository`
        },
        {
          title: "Create via CLI",
          code: `# Using GitHub CLI
gh repo create my-repo --public
gh repo create my-repo --private
gh repo create my-repo --clone`
        }
      ]
    },
    {
      title: "Repository Settings",
      description: "Configure repository behavior and access.",
      examples: [
        {
          title: "General Settings",
          code: `# Access: Settings > General
# Options:
- Repository name
- Description
- Website
- Topics
- Default branch
- Features (Issues, Projects, Wiki, etc.)
- Archive repository
- Delete repository`
        },
        {
          title: "Access Settings",
          code: `# Access: Settings > Collaborators & teams
# Options:
- Add collaborators
- Manage team access
- Deploy keys
- Webhooks`
        },
        {
          title: "Repository Features",
          code: `# Enable/disable:
- Issues
- Projects
- Wiki
- Discussions
- Sponsorships
- Security policy`
        }
      ]
    },
    {
      title: "Branch Protection Rules",
      description: "Protect important branches from unwanted changes.",
      examples: [
        {
          title: "Enable Branch Protection",
          code: `# Steps:
1. Settings > Branches
2. Add rule
3. Branch name pattern (e.g., main, master)
4. Configure options:
   - Require pull request reviews
   - Require status checks
   - Require conversation resolution
   - Require signed commits
   - Require linear history
   - Include administrators
   - Restrict pushes
5. Save changes`
        },
        {
          title: "Required Reviews",
          code: `# Options:
- Required number of reviewers
- Dismiss stale reviews
- Require review from Code Owners
- Restrict who can dismiss reviews`
        },
        {
          title: "Status Checks",
          code: `# Require status checks to pass:
- CI/CD checks
- Code quality checks
- Security scans
- Custom checks`
        }
      ]
    },
    {
      title: "Default Branch Configuration",
      description: "Set which branch is the default for your repository.",
      examples: [
        {
          title: "Change Default Branch",
          code: `# Steps:
1. Settings > Branches
2. Default branch section
3. Switch to another branch
4. Confirm change`
        },
        {
          title: "Rename Default Branch",
          code: `# Steps:
1. Settings > Branches
2. Click rename next to branch name
3. Enter new name
4. Confirm rename`
        }
      ]
    },
    {
      title: "Repository Visibility and Transfer",
      description: "Control who can see and manage your repository.",
      examples: [
        {
          title: "Change Visibility",
          code: `# Steps:
1. Settings > General
2. Danger Zone
3. Change visibility
4. Choose: Public or Private
5. Confirm change`
        },
        {
          title: "Transfer Repository",
          code: `# Steps:
1. Settings > General
2. Danger Zone
3. Transfer ownership
4. Enter new owner name
5. Type repository name to confirm
6. Transfer`
        }
      ]
    },
    {
      title: "Archive and Delete Repositories",
      description: "Manage repository lifecycle.",
      examples: [
        {
          title: "Archive Repository",
          code: `# Steps:
1. Settings > General
2. Danger Zone
3. Archive this repository
4. Type repository name
5. Archive

# Archived repos:
- Read-only
- Cannot create issues/PRs
- Can be unarchived`
        },
        {
          title: "Delete Repository",
          code: `# Steps:
1. Settings > General
2. Danger Zone
3. Delete this repository
4. Type repository name
5. Confirm deletion

# ⚠️ Warning: Cannot be undone!`
        }
      ]
    },
    {
      title: "Repository Templates",
      description: "Create reusable repository templates.",
      examples: [
        {
          title: "Create Template",
          code: `# Steps:
1. Create repository with desired structure
2. Settings > General
3. Check "Template repository"
4. Save changes

# Now others can use "Use this template" button`
        },
        {
          title: "Use Template",
          code: `# Steps:
1. Click "Use this template"
2. Choose "Create a new repository"
3. Configure new repository
4. Create`
        }
      ]
    },
    {
      title: "Repository Topics and Description",
      description: "Help others discover your repository.",
      examples: [
        {
          title: "Add Topics",
          code: `# Steps:
1. Repository main page
2. Click gear icon next to "About"
3. Add topics (comma-separated)
4. Save changes

# Topics help with:
- Discovery
- Categorization
- Search`
        },
        {
          title: "Add Description",
          code: `# Steps:
1. Repository main page
2. Click gear icon next to "About"
3. Add description
4. Save changes`
        }
      ]
    }
  ],
  3: [
    {
      title: "Web Editor",
      description: "Edit files directly in your browser.",
      examples: [
        {
          title: "Edit File",
          code: `# Steps:
1. Navigate to file
2. Click pencil icon
3. Make changes
4. Commit changes:
   - Commit message
   - Description (optional)
   - Choose branch
   - Commit directly or create PR`
        },
        {
          title: "Create New File",
          code: `# Steps:
1. Click "Add file" > "Create new file"
2. Enter filename
3. Add content
4. Commit changes`
        }
      ]
    },
    {
      title: "File Upload",
      description: "Upload files to your repository.",
      examples: [
        {
          title: "Upload Files",
          code: `# Steps:
1. Click "Add file" > "Upload files"
2. Drag and drop files or click to browse
3. Add commit message
4. Commit changes`
        },
        {
          title: "Upload Multiple Files",
          code: `# You can upload:
- Multiple files at once
- Entire folders
- Files up to 100MB each`
        }
      ]
    },
    {
      title: "File History and Blame",
      description: "Track changes to files over time.",
      examples: [
        {
          title: "View File History",
          code: `# Steps:
1. Navigate to file
2. Click "History" button
3. See all commits that modified file
4. Click commit to see changes`
        },
        {
          title: "Blame View",
          code: `# Steps:
1. Navigate to file
2. Click "Blame" button
3. See who changed each line
4. When it was changed
5. Click line number to see commit`
        }
      ]
    },
    {
      title: "File Deletion and Restoration",
      description: "Remove files and recover them if needed.",
      examples: [
        {
          title: "Delete File",
          code: `# Steps:
1. Navigate to file
2. Click trash icon
3. Commit deletion
4. File is removed from repository`
        },
        {
          title: "Restore Deleted File",
          code: `# Steps:
1. Go to file history
2. Find commit that deleted file
3. View that commit
4. Click "Restore this file"
5. Commit restoration`
        }
      ]
    },
    {
      title: "Large File Handling (Git LFS)",
      description: "Handle large files with Git Large File Storage.",
      examples: [
        {
          title: "Install Git LFS",
          code: `# macOS
brew install git-lfs

# Linux
sudo apt-get install git-lfs

# Windows
# Download from git-lfs.github.com

# Initialize
git lfs install`
        },
        {
          title: "Track Large Files",
          code: `# Track specific file types
git lfs track "*.psd"
git lfs track "*.zip"
git lfs track "*.mp4"

# Track specific files
git lfs track "path/to/large-file.bin"

# Commit .gitattributes
git add .gitattributes
git commit -m "Track large files with LFS"`
        },
        {
          title: "Add Large Files",
          code: `# Add files normally
git add large-file.zip
git commit -m "Add large file"
git push

# LFS handles the file automatically`
        },
        {
          title: "GitHub LFS Limits",
          code: `# Free accounts:
- 1 GB storage
- 1 GB bandwidth/month

# Paid accounts:
- 50 GB storage
- 50 GB bandwidth/month

# Check usage:
# Settings > Billing > Git LFS data`
        }
      ]
    }
  ],
  4: [
    {
      title: "Issue Creation and Management",
      description: "Issues help track bugs, feature requests, and tasks.",
      examples: [
        {
          title: "Create Issue",
          code: `# Steps:
1. Go to repository
2. Click "Issues" tab
3. Click "New issue"
4. Choose template or blank
5. Fill in:
   - Title
   - Description
   - Labels
   - Assignees
   - Projects
6. Submit new issue`
        },
        {
          title: "Issue States",
          code: `# States:
- Open: Active issue
- Closed: Resolved or completed
- Reopened: Previously closed, now active again`
        },
        {
          title: "Close Issue",
          code: `# Methods:
1. Click "Close issue" button
2. Use closing keywords in commit/PR:
   - "Fixes #123"
   - "Closes #123"
   - "Resolves #123"`
        }
      ]
    },
    {
      title: "Labels - Creation, Organization, Automation",
      description: "Organize issues with labels.",
      examples: [
        {
          title: "Create Label",
          code: `# Steps:
1. Issues > Labels
2. New label
3. Configure:
   - Name
   - Description
   - Color
4. Create label`
        },
        {
          title: "Label Organization",
          code: `# Common label categories:
- Type: bug, feature, documentation
- Priority: high, medium, low
- Status: in-progress, blocked, needs-review
- Area: frontend, backend, api`
        },
        {
          title: "Label Automation",
          code: `# Using GitHub Actions:
# Auto-label based on:
- File paths changed
- Issue content
- PR size
- Author

# Example workflow:
name: Auto Label
on:
  issues:
    types: [opened]
jobs:
  label:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/labeler@v4`
        }
      ]
    },
    {
      title: "Milestones",
      description: "Group issues and track progress toward goals.",
      examples: [
        {
          title: "Create Milestone",
          code: `# Steps:
1. Issues > Milestones
2. New milestone
3. Configure:
   - Title
   - Description
   - Due date
4. Create milestone`
        },
        {
          title: "Add Issues to Milestone",
          code: `# Steps:
1. Open issue
2. Click milestone dropdown
3. Select milestone
4. Issue is now tracked in milestone`
        },
        {
          title: "Milestone Progress",
          code: `# View progress:
- Open vs closed issues
- Percentage complete
- Due date status
- Issues list`
        }
      ]
    },
    {
      title: "Issue Templates",
      description: "Standardize issue creation with templates.",
      examples: [
        {
          title: "Create Bug Template",
          code: `# File: .github/ISSUE_TEMPLATE/bug_report.md
---
name: Bug report
about: Create a report to help us improve
title: ''
labels: bug
assignees: ''
---

## Description
<!-- Describe the bug -->

## Steps to Reproduce
1.
2.
3.

## Expected Behavior
<!-- What should happen -->

## Actual Behavior
<!-- What actually happens -->

## Environment
- OS:
- Browser:
- Version:`
        },
        {
          title: "Create Feature Template",
          code: `# File: .github/ISSUE_TEMPLATE/feature_request.md
---
name: Feature request
about: Suggest an idea
title: ''
labels: enhancement
assignees: ''
---

## Problem
<!-- What problem does this solve? -->

## Solution
<!-- What would you like to see? -->

## Alternatives
<!-- Other solutions considered? -->`
        },
        {
          title: "Custom Template",
          code: `# Create custom template:
1. .github/ISSUE_TEMPLATE/
2. Create .md file
3. Add YAML frontmatter
4. Add template content`
        }
      ]
    },
    {
      title: "Issue Linking",
      description: "Connect issues with PRs, commits, and other issues.",
      examples: [
        {
          title: "Link in Commit Message",
          code: `# In commit message:
git commit -m "Fix login bug

Fixes #123
Closes #456"`
        },
        {
          title: "Link in PR Description",
          code: `# In PR description:
This PR fixes the login issue.

Fixes #123
Related to #456`
        },
        {
          title: "Link Issues Together",
          code: `# In issue comment:
This is related to #123
Blocks #456
Duplicate of #789`
        },
        {
          title: "Closing Keywords",
          code: `# Keywords that close issues:
- close
- closes
- closed
- fix
- fixes
- fixed
- resolve
- resolves
- resolved`
        }
      ]
    },
    {
      title: "Issue Search and Filters",
      description: "Find issues quickly with search and filters.",
      examples: [
        {
          title: "Basic Search",
          code: `# Search bar:
- Type keywords
- Search across all issues
- Filter by state (open/closed)`
        },
        {
          title: "Advanced Filters",
          code: `# Filter by:
- Author: author:username
- Assignee: assignee:username
- Label: label:bug
- Milestone: milestone:"v1.0"
- State: is:open, is:closed
- Comments: comments:>10`
        },
        {
          title: "Search Syntax",
          code: `# Examples:
is:issue is:open label:bug
author:octocat assignee:username
milestone:"Sprint 1" no:assignee`
        }
      ]
    },
    {
      title: "Issue Assignments",
      description: "Assign issues to team members.",
      examples: [
        {
          title: "Assign Issue",
          code: `# Steps:
1. Open issue
2. Click "Assignees"
3. Select user(s)
4. Issue is assigned`
        },
        {
          title: "Auto-Assignment",
          code: `# Using CODEOWNERS file:
# .github/CODEOWNERS
*.js @frontend-team
*.py @backend-team

# Issues in those files auto-assign`
        }
      ]
    },
    {
      title: "Issue Comments and Reactions",
      description: "Collaborate on issues through comments.",
      examples: [
        {
          title: "Add Comment",
          code: `# Steps:
1. Scroll to comment box
2. Write comment
3. Use Markdown formatting
4. Preview if needed
5. Comment`
        },
        {
          title: "Reactions",
          code: `# React to comments:
- 👍 Thumbs up
- 👎 Thumbs down
- ❤️ Heart
- 🎉 Celebration
- 🚀 Rocket
- 👀 Eyes`
        },
        {
          title: "Mention Users",
          code: `# In comments:
@username - Mention user
@organization/team - Mention team
# User gets notification`
        }
      ]
    },
    {
      title: "Issue Locking",
      description: "Lock issues to prevent further comments.",
      examples: [
        {
          title: "Lock Issue",
          code: `# Steps:
1. Open issue
2. Click "Lock conversation"
3. Choose reason:
   - Off-topic
   - Too heated
   - Spam
   - Resolved
4. Lock issue`
        },
        {
          title: "Unlock Issue",
          code: `# Steps:
1. Open locked issue
2. Click "Unlock conversation"
3. Issue is unlocked`
        }
      ]
    }
  ],
  5: [
    {
      title: "PR Creation - From Forks and Branches",
      description: "Create pull requests to propose changes.",
      examples: [
        {
          title: "PR from Branch",
          code: `# Steps:
1. Push branch to repository
2. Click "Compare & pull request"
3. Or: Pull requests > New PR
4. Select base and compare branches
5. Fill PR details
6. Create pull request`
        },
        {
          title: "PR from Fork",
          code: `# Steps:
1. Fork repository
2. Make changes in fork
3. Push to fork
4. Click "Compare & pull request"
5. Base: original repo
6. Compare: your fork
7. Create PR`
        },
        {
          title: "PR via CLI",
          code: `# Using GitHub CLI
gh pr create --title "Fix bug" \\
              --body "Description" \\
              --base main \\
              --head feature-branch`
        }
      ]
    },
    {
      title: "PR Review Process",
      description: "Review and approve changes before merging.",
      examples: [
        {
          title: "Request Review",
          code: `# Steps:
1. Open PR
2. Click "Reviewers"
3. Select reviewers
4. Reviewers get notification`
        },
        {
          title: "Review States",
          code: `# States:
- Pending: Awaiting review
- Approved: Ready to merge
- Changes requested: Needs work
- Comment: General feedback`
        }
      ]
    },
    {
      title: "Review Comments",
      description: "Provide feedback on specific lines or general comments.",
      examples: [
        {
          title: "Inline Comments",
          code: `# Steps:
1. View PR diff
2. Hover over line number
3. Click "+" icon
4. Write comment
5. Submit comment`
        },
        {
          title: "General Comments",
          code: `# Steps:
1. Scroll to review box
2. Write general comment
3. Submit comment`
        },
        {
          title: "Comment Actions",
          code: `# On comments:
- Edit comment
- Delete comment
- Resolve conversation
- Mark as resolved`
        }
      ]
    },
    {
      title: "Review States",
      description: "Express your opinion on the PR.",
      examples: [
        {
          title: "Approve",
          code: `# Steps:
1. Review PR
2. Click "Review changes"
3. Select "Approve"
4. Add optional comment
5. Submit review`
        },
        {
          title: "Request Changes",
          code: `# Steps:
1. Review PR
2. Click "Review changes"
3. Select "Request changes"
4. Add required comment
5. Submit review`
        },
        {
          title: "Comment Only",
          code: `# Steps:
1. Review PR
2. Click "Review changes"
3. Select "Comment"
4. Add comment
5. Submit review`
        }
      ]
    },
    {
      title: "PR Templates",
      description: "Standardize PR descriptions with templates.",
      examples: [
        {
          title: "Create PR Template",
          code: `# File: .github/pull_request_template.md
## Description
<!-- Describe your changes -->

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
<!-- How was this tested? -->

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests pass
- [ ] Documentation updated`
        }
      ]
    },
    {
      title: "PR Merging",
      description: "Merge PRs using different strategies.",
      examples: [
        {
          title: "Merge Commit",
          code: `# Creates merge commit
# Preserves branch history
# Shows when PR was merged`
        },
        {
          title: "Squash and Merge",
          code: `# Combines all commits into one
# Cleaner history
# Single commit message`
        },
        {
          title: "Rebase and Merge",
          code: `# Replays commits on base branch
# Linear history
# No merge commit`
        },
        {
          title: "Merge Options",
          code: `# When merging:
- Delete branch after merge
- Edit commit message (squash)
- Choose merge method`
        }
      ]
    },
    {
      title: "PR Status Checks",
      description: "Ensure quality before merging.",
      examples: [
        {
          title: "Required Checks",
          code: `# Checks can include:
- CI/CD tests
- Code quality
- Security scans
- Build status
- Coverage reports`
        },
        {
          title: "Check Status",
          code: `# View at bottom of PR:
- ✅ Passing
- ❌ Failing
- ⏳ Pending
- ⚠️ Neutral`
        }
      ]
    },
    {
      title: "Draft PRs",
      description: "Mark PRs as work in progress.",
      examples: [
        {
          title: "Create Draft PR",
          code: `# Steps:
1. Create PR normally
2. Click "Convert to draft"
3. PR is now draft

# Or create as draft:
gh pr create --draft`
        },
        {
          title: "Ready for Review",
          code: `# Steps:
1. Open draft PR
2. Click "Ready for review"
3. PR is now active`
        }
      ]
    },
    {
      title: "PR Linking and Closing Keywords",
      description: "Connect PRs with issues.",
      examples: [
        {
          title: "Close Issues",
          code: `# In PR description:
Fixes #123
Closes #456
Resolves #789

# Issues close when PR merges`
        },
        {
          title: "Reference Issues",
          code: `# In PR description:
Related to #123
Addresses #456
See also #789`
        }
      ]
    },
    {
      title: "PR Comparisons and Diffs",
      description: "Review changes in detail.",
      examples: [
        {
          title: "View Diff",
          code: `# PR shows:
- Files changed
- Additions/deletions
- Line-by-line changes
- File tree`
        },
        {
          title: "Diff Options",
          code: `# Options:
- Split view
- Unified view
- Hide whitespace
- Show more context`
        }
      ]
    }
  ],
  6: [
    {
      title: "Review Interface",
      description: "Navigate the PR review interface effectively.",
      examples: [
        {
          title: "Review Layout",
          code: `# Interface includes:
- File tree
- Diff view
- Conversation tab
- Commits tab
- Checks tab
- Review box`
        },
        {
          title: "Navigate Changes",
          code: `# Navigation:
- Jump to file
- Filter files
- Search in diff
- Collapse/expand sections`
        }
      ]
    },
    {
      title: "Suggestion Comments",
      description: "Suggest code changes directly in PR.",
      examples: [
        {
          title: "Make Suggestion",
          code: `# Steps:
1. Add inline comment
2. Click "Insert suggestion"
3. Write suggested code
4. Submit comment

# Author can apply suggestion with one click`
        },
        {
          title: "Apply Suggestion",
          code: `# Steps:
1. View suggestion comment
2. Click "Commit suggestion"
3. Commit to PR branch
4. Suggestion is applied`
        }
      ]
    },
    {
      title: "Review Requests",
      description: "Request specific reviewers for your PR.",
      examples: [
        {
          title: "Request Review",
          code: `# Steps:
1. Open PR
2. Click "Reviewers"
3. Select users/teams
4. Reviewers notified`
        },
        {
          title: "Required Reviews",
          code: `# With branch protection:
- Minimum reviewers required
- Specific reviewers required
- Code owner approval required`
        }
      ]
    },
    {
      title: "Review Summaries",
      description: "Provide overall feedback on the PR.",
      examples: [
        {
          title: "Review Summary",
          code: `# When reviewing:
- Add summary comment
- Explain overall assessment
- Highlight key points
- Provide guidance`
        }
      ]
    },
    {
      title: "Review Dismissal",
      description: "Dismiss reviews when changes are made.",
      examples: [
        {
          title: "Dismiss Review",
          code: `# Steps:
1. View review
2. Click "Dismiss review"
3. Add reason (optional)
4. Dismiss

# Only admins/PR authors can dismiss`
        }
      ]
    },
    {
      title: "Code Owners",
      description: "Automatically request reviews from code owners.",
      examples: [
        {
          title: "Create CODEOWNERS",
          code: `# File: .github/CODEOWNERS
# Lines are checked top to bottom
# Last matching pattern wins

# Global owners
* @team-leads

# Specific paths
/docs/ @docs-team
/src/ @dev-team

# File patterns
*.js @frontend-team
*.py @backend-team

# Teams
/important/ @org/important-team`
        },
        {
          title: "Code Owner Review",
          code: `# When PR changes CODEOWNERS files:
- Owners auto-requested
- Required approval (if configured)
- Shows in PR checks`
        }
      ]
    }
  ]
};


