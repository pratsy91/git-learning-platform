export const phase3Content = {
  1: [
    {
      title: "Forking Repositories",
      description:
        "Forking creates a copy of a repository in your account, allowing you to experiment without affecting the original.",
      examples: [
        {
          title: "Fork a Repository",
          code: `# Steps:
1. Navigate to repository
2. Click "Fork" button (top right)
3. Choose destination:
   - Your account
   - Organization (if you have access)
4. Click "Create fork"

# Fork is created in your account`,
        },
        {
          title: "Fork via CLI",
          code: `# Using GitHub CLI
gh repo fork owner/repo

# Fork to organization
gh repo fork owner/repo --org my-org`,
        },
        {
          title: "What Gets Forked",
          code: `# Forked:
- All branches
- All commits
- All files
- Issue templates
- Pull request templates

# Not forked:
- Issues
- Pull requests
- Wiki (unless enabled)
- Settings
- Secrets`,
        },
      ],
    },
    {
      title: "Fork Relationships - Upstream and Origin",
      description:
        "Understanding the relationship between your fork and the original repository.",
      examples: [
        {
          title: "Remote Setup",
          code: `# After forking, you have:
# origin: Your fork (default remote)
# upstream: Original repository (add manually)

# View remotes
git remote -v

# Output:
# origin    https://github.com/YOUR_USERNAME/repo.git (fetch)
# origin    https://github.com/YOUR_USERNAME/repo.git (push)
# upstream  https://github.com/ORIGINAL_OWNER/repo.git (fetch)
# upstream  https://github.com/ORIGINAL_OWNER/repo.git (push)`,
        },
        {
          title: "Add Upstream Remote",
          code: `# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/repo.git

# Verify
git remote -v`,
        },
        {
          title: "Understanding Remotes",
          code: `# origin:
- Points to your fork
- Where you push your changes
- Your personal copy

# upstream:
- Points to original repository
- Where you fetch updates
- Source of truth`,
        },
      ],
    },
    {
      title: "Syncing Forks",
      description: "Keep your fork up to date with the original repository.",
      examples: [
        {
          title: "Sync via Web Interface",
          code: `# Steps:
1. Go to your fork
2. Click "Sync fork"
3. Click "Update branch"
4. Fork is now synced`,
        },
        {
          title: "Sync via Command Line",
          code: `# Steps:
1. Fetch from upstream
git fetch upstream

2. Checkout your main branch
git checkout main

3. Merge upstream changes
git merge upstream/main

4. Push to your fork
git push origin main`,
        },
        {
          title: "Sync Specific Branch",
          code: `# Sync feature branch
git fetch upstream
git checkout feature-branch
git merge upstream/feature-branch
git push origin feature-branch`,
        },
        {
          title: "Sync via CLI",
          code: `# Using GitHub CLI
gh repo sync owner/repo

# Syncs your fork with upstream`,
        },
        {
          title: "Automated Sync",
          code: `# Use GitHub Actions to auto-sync:
# .github/workflows/sync-fork.yml
name: Sync Fork
on:
  schedule:
    - cron: '0 0 * * *'  # Daily
  workflow_dispatch:
jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/fork-sync@v1
        with:
          github_token: $\{{ secrets.GITHUB_TOKEN }}
        }
      ]
    }`,
        },
      ],
    },
    {
      title: "Fork vs Clone",
      description: "Understanding when to fork versus clone.",
      examples: [
        {
          title: "When to Fork",
          code: `# Fork when:
- You want to contribute to project
- You need your own copy on GitHub
- You want to propose changes via PR
- You want to maintain your own version
- Project requires fork for contributions`,
        },
        {
          title: "When to Clone",
          code: `# Clone when:
- You just want to use the code locally
- You don't need GitHub copy
- You're not contributing back
- You want to experiment locally only
- You're setting up development environment`,
        },
        {
          title: "Fork and Clone Workflow",
          code: `# Complete workflow:
1. Fork repository (creates GitHub copy)
2. Clone your fork (get local copy)
3. Make changes locally
4. Push to your fork
5. Create PR from fork to original`,
        },
        {
          title: "Clone Only Workflow",
          code: `# Simple workflow:
1. Clone original repository
2. Make changes locally
3. Use locally (no GitHub copy needed)`,
        },
      ],
    },
    {
      title: "Contributing via Forks",
      description:
        "The standard workflow for contributing to open source projects.",
      examples: [
        {
          title: "Complete Contribution Workflow",
          code: `# Step 1: Fork repository
# Click "Fork" on GitHub

# Step 2: Clone your fork
git clone https://github.com/YOUR_USERNAME/repo.git
cd repo

# Step 3: Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/repo.git

# Step 4: Create feature branch
git checkout -b feature/my-feature

# Step 5: Make changes
# Edit files, add features, fix bugs

# Step 6: Commit changes
git add .
git commit -m "Add new feature"

# Step 7: Push to your fork
git push origin feature/my-feature

# Step 8: Create Pull Request
# Go to GitHub, click "Compare & pull request"
# Or use CLI:
gh pr create --base main --head YOUR_USERNAME:feature/my-feature`,
        },
        {
          title: "Keep Fork Updated",
          code: `# Before starting new work:
# Always sync with upstream first

git fetch upstream
git checkout main
git merge upstream/main
git push origin main

# Then create new branch
git checkout -b new-feature`,
        },
        {
          title: "Update Existing PR",
          code: `# If PR needs changes:
# Make changes locally
git add .
git commit -m "Address review comments"
git push origin feature-branch

# PR automatically updates`,
        },
        {
          title: "Multiple PRs from Same Fork",
          code: `# Create separate branches for each PR
git checkout -b feature-1
# Make changes, commit, push
# Create PR

# Start new feature
git checkout main
git checkout -b feature-2
# Make changes, commit, push
# Create PR

# Both PRs from same fork, different branches`,
        },
        {
          title: "Best Practices",
          bulletPoints: [
            "Always sync fork before creating new branch",
            "One feature per branch",
            "Keep PRs focused and small",
            "Write clear commit messages",
            "Follow project's contribution guidelines",
            "Test changes before submitting PR",
            "Respond to review comments promptly",
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: "Organization Creation",
      description:
        "Organizations allow teams to collaborate on projects with shared resources and permissions.",
      examples: [
        {
          title: "Create Organization",
          code: `# Steps:
1. Click your profile picture
2. Click "Settings"
3. Click "Organizations"
4. Click "New organization"
5. Choose plan:
   - Free
   - Team ($4/user/month)
   - Enterprise
6. Enter organization name
7. Add billing email
8. Complete setup`,
        },
        {
          title: "Organization Types",
          code: `# Free:
- Unlimited public repos
- Unlimited private repos
- Basic features

# Team:
- Everything in Free
- Advanced features
- Team management
- Audit logs

# Enterprise:
- Everything in Team
- Advanced security
- SAML SSO
- Priority support`,
        },
      ],
    },
    {
      title: "Member Management - Roles and Permissions",
      description:
        "Manage who has access to your organization and what they can do.",
      examples: [
        {
          title: "Add Member",
          code: `# Steps:
1. Organization > People
2. Click "Invite member"
3. Enter username or email
4. Choose role:
   - Owner
   - Member
5. Send invitation`,
        },
        {
          title: "Organization Roles",
          code: `# Owner:
- Full control
- Manage billing
- Delete organization
- Manage all settings

# Member:
- Can create repos
- Can be added to teams
- Limited settings access`,
        },
        {
          title: "Remove Member",
          code: `# Steps:
1. Organization > People
2. Find member
3. Click "..." menu
4. Click "Remove from organization"
5. Confirm removal`,
        },
        {
          title: "Change Member Role",
          code: `# Steps:
1. Organization > People
2. Find member
3. Click role dropdown
4. Select new role
5. Save changes`,
        },
      ],
    },
    {
      title: "Team Management",
      description: "Organize members into teams for better collaboration.",
      examples: [
        {
          title: "Create Team",
          code: `# Steps:
1. Organization > Teams
2. Click "New team"
3. Enter team name
4. Choose visibility:
   - Visible
   - Secret
5. Add description
6. Create team`,
        },
        {
          title: "Add Members to Team",
          code: `# Steps:
1. Go to team page
2. Click "Members" tab
3. Click "Add a member"
4. Search and add members
5. Choose role:
   - Maintainer
   - Member`,
        },
        {
          title: "Team Roles",
          code: `# Maintainer:
- Can manage team
- Add/remove members
- Manage team repositories

# Member:
- Part of team
- Inherits team permissions`,
        },
        {
          title: "Assign Repositories to Team",
          code: `# Steps:
1. Go to team page
2. Click "Repositories" tab
3. Click "Add repository"
4. Search and select repositories
5. Choose permission:
   - Read
   - Write
   - Admin
6. Add repository`,
        },
      ],
    },
    {
      title: "Organization Settings",
      description: "Configure organization-wide settings and preferences.",
      examples: [
        {
          title: "Profile Settings",
          code: `# Access: Settings > Profile
# Options:
- Organization name
- Display name
- Description
- Website
- Location
- Company
- Email`,
        },
        {
          title: "Member Privileges",
          code: `# Access: Settings > Member privileges
# Options:
- Repository creation
- Repository visibility
- Issue creation
- Wiki creation
- Team creation`,
        },
        {
          title: "Third-Party Access",
          code: `# Access: Settings > Third-party access
# Manage:
- OAuth applications
- Authorized applications
- Installed GitHub Apps`,
        },
        {
          title: "Audit Log",
          code: `# Access: Settings > Audit log
# View:
- Member actions
- Repository changes
- Security events
- Settings changes`,
        },
      ],
    },
    {
      title: "Billing and Plans",
      description: "Manage organization subscription and billing.",
      examples: [
        {
          title: "View Billing",
          code: `# Access: Settings > Billing
# View:
- Current plan
- Seats used
- Billing cycle
- Payment method
- Billing history`,
        },
        {
          title: "Change Plan",
          code: `# Steps:
1. Settings > Billing
2. Click "Change plan"
3. Select new plan
4. Confirm changes`,
        },
        {
          title: "Manage Seats",
          code: `# Steps:
1. Settings > Billing
2. Adjust number of seats
3. Update payment
4. Save changes`,
        },
        {
          title: "Payment Methods",
          code: `# Add payment method:
1. Settings > Billing
2. Payment information
3. Add credit card
4. Save`,
        },
      ],
    },
    {
      title: "Organization Webhooks",
      description: "Receive notifications about organization events.",
      examples: [
        {
          title: "Create Webhook",
          code: `# Steps:
1. Settings > Webhooks
2. Add webhook
3. Configure:
   - Payload URL
   - Content type
   - Secret
   - Events to subscribe
4. Add webhook`,
        },
        {
          title: "Webhook Events",
          code: `# Organization events:
- Member added/removed
- Repository created/deleted
- Team created/updated
- Organization renamed`,
        },
        {
          title: "Test Webhook",
          code: `# Steps:
1. Go to webhook
2. Click "Recent Deliveries"
3. Click delivery
4. View payload
5. Redeliver if needed`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Repository Permissions",
      description: "Control who can do what in your repositories.",
      examples: [
        {
          title: "Read Permission",
          code: `# Allows:
- View repository
- Clone repository
- Download code
- View issues/PRs
- Cannot modify anything`,
        },
        {
          title: "Write Permission",
          code: `# Allows:
- Everything in Read
- Push to repository
- Create branches
- Create issues/PRs
- Edit wiki (if enabled)
- Cannot delete repository
- Cannot change settings`,
        },
        {
          title: "Admin Permission",
          code: `# Allows:
- Everything in Write
- Delete repository
- Change settings
- Manage collaborators
- Manage webhooks
- Full control`,
        },
        {
          title: "Set Repository Permissions",
          code: `# Steps:
1. Repository > Settings > Collaborators
2. Add collaborator
3. Choose permission level
4. Add collaborator`,
        },
      ],
    },
    {
      title: "Organization Roles",
      description:
        "Roles determine what members can do across the organization.",
      examples: [
        {
          title: "Owner Role",
          code: `# Capabilities:
- Full organization control
- Manage billing
- Delete organization
- Manage all members
- Access all repositories
- Manage settings`,
        },
        {
          title: "Member Role",
          code: `# Capabilities:
- Create repositories
- Join teams
- Limited organization settings
- Depends on team permissions`,
        },
        {
          title: "Outside Collaborator",
          code: `# Capabilities:
- Not organization member
- Direct repository access
- Repository-specific permissions
- No organization-wide access`,
        },
      ],
    },
    {
      title: "Team Permissions",
      description:
        "Teams can have different permission levels for repositories.",
      examples: [
        {
          title: "Team Repository Permissions",
          code: `# Permission levels:
- Read: View only
- Write: Can push
- Admin: Full control

# Set for team:
1. Team > Repositories
2. Add repository
3. Choose permission
4. Add`,
        },
        {
          title: "Team Inheritance",
          code: `# Team members inherit:
- Team's repository permissions
- Team's access level
- Cannot exceed team permissions`,
        },
      ],
    },
    {
      title: "Protected Branches",
      description:
        "Enforce rules on important branches to maintain code quality.",
      examples: [
        {
          title: "Required Reviews",
          code: `# Configure:
1. Settings > Branches
2. Add rule
3. Enable "Require pull request reviews"
4. Set:
   - Required reviewers (number)
   - Dismiss stale reviews
   - Require Code Owner review
5. Save`,
        },
        {
          title: "Status Checks",
          code: `# Configure:
1. Settings > Branches
2. Branch protection rule
3. Enable "Require status checks to pass"
4. Select required checks:
   - CI tests
   - Code quality
   - Security scans
5. Save`,
        },
        {
          title: "Branch Restrictions",
          code: `# Options:
- Restrict who can push
- Require linear history
- Include administrators
- Allow force pushes (not recommended)
- Allow deletions`,
        },
        {
          title: "Required Conversation Resolution",
          code: `# Enable:
- All comments must be resolved
- All review comments addressed
- Prevents merging with unresolved discussions`,
        },
      ],
    },
    {
      title: "Security Policies",
      description:
        "Define security policies for your repositories and organization.",
      examples: [
        {
          title: "Security Policy File",
          code: `# Create: .github/SECURITY.md
# Security Policy

## Supported Versions
| Version | Supported          |
| ------- | ------------------ |
| 5.1.x   | :white_check_mark: |
| 5.0.x   | :white_check_mark: |
| 4.0.x   | :x:                |

## Reporting a Vulnerability
Please report vulnerabilities to security@example.com`,
        },
        {
          title: "Private Vulnerability Reporting",
          code: `# Enable:
1. Settings > Security & analysis
2. Enable "Private vulnerability reporting"
3. Security researchers can report privately
4. You get notified privately`,
        },
        {
          title: "Security Advisories",
          code: `# Create advisory:
1. Security tab
2. Security advisories
3. New draft security advisory
4. Fill in details
5. Publish when ready`,
        },
      ],
    },
  ],
  4: [
    {
      title: "Repository Discussions",
      description:
        "Discussions provide a place for community conversations outside of issues and PRs.",
      examples: [
        {
          title: "Enable Discussions",
          code: `# Steps:
1. Repository > Settings > Features
2. Enable "Discussions"
3. Save changes

# Discussions tab appears in repository`,
        },
        {
          title: "Create Discussion",
          code: `# Steps:
1. Go to Discussions tab
2. Click "New discussion"
3. Choose category
4. Enter title
5. Write content (Markdown)
6. Publish discussion`,
        },
        {
          title: "Discussion Features",
          code: `# Features:
- Markdown support
- Code blocks
- Mentions (@username)
- Reactions
- Labels
- Pinning
- Locking`,
        },
      ],
    },
    {
      title: "Discussion Categories",
      description: "Organize discussions by type with categories.",
      examples: [
        {
          title: "Announcements",
          code: `# Use for:
- Project updates
- Release announcements
- Important news
- Policy changes

# Typically:
- Only maintainers can create
- Community can comment`,
        },
        {
          title: "General",
          code: `# Use for:
- General questions
- Community chat
- Casual conversations
- Getting help

# Open to:
- Everyone can create
- Everyone can participate`,
        },
        {
          title: "Q&A",
          code: `# Use for:
- Questions and answers
- How-to questions
- Technical questions
- Support requests

# Features:
- Mark answers
- Help others find solutions`,
        },
        {
          title: "Ideas",
          code: `# Use for:
- Feature requests
- Improvement suggestions
- Brainstorming
- Product ideas

# Can be:
- Upvoted
- Converted to issues`,
        },
        {
          title: "Polls",
          code: `# Use for:
- Community decisions
- Voting on features
- Gathering opinions
- Making choices

# Features:
- Multiple choice
- Results visible
- Anonymous or named votes`,
        },
        {
          title: "Create Custom Category",
          code: `# Steps:
1. Discussions > Categories
2. New category
3. Configure:
   - Name
   - Description
   - Emoji
   - Who can create
4. Create category`,
        },
      ],
    },
    {
      title: "Discussion Moderation",
      description: "Manage discussions to maintain a healthy community.",
      examples: [
        {
          title: "Lock Discussion",
          code: `# Steps:
1. Open discussion
2. Click "Lock conversation"
3. Choose reason:
   - Off-topic
   - Too heated
   - Spam
   - Resolved
4. Lock discussion`,
        },
        {
          title: "Delete Discussion",
          code: `# Steps:
1. Open discussion
2. Click "..." menu
3. Delete discussion
4. Confirm deletion

# Only maintainers can delete`,
        },
        {
          title: "Mark as Answer",
          code: `# In Q&A category:
1. Find helpful comment
2. Click "Mark as answer"
3. Comment is marked
4. Helps others find solution`,
        },
        {
          title: "Convert to Issue",
          code: `# Steps:
1. Open discussion
2. Click "..." menu
3. Convert to issue
4. Choose issue type
5. Issue is created from discussion`,
        },
      ],
    },
    {
      title: "Pinning Discussions",
      description: "Highlight important discussions at the top of the list.",
      examples: [
        {
          title: "Pin Discussion",
          code: `# Steps:
1. Open discussion
2. Click "..." menu
3. Pin discussion
4. Discussion appears at top

# Can pin up to 4 discussions`,
        },
        {
          title: "Unpin Discussion",
          code: `# Steps:
1. Open pinned discussion
2. Click "..." menu
3. Unpin discussion
4. Discussion returns to normal list`,
        },
        {
          title: "Best Practices for Pinning",
          bulletPoints: [
            "Pin important announcements",
            "Pin community guidelines",
            "Pin frequently asked questions",
            "Keep pinned discussions current",
            "Limit to most important items",
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: "Wiki Creation and Editing",
      description:
        "Wikis provide a place to document your project in a collaborative way.",
      examples: [
        {
          title: "Enable Wiki",
          code: `# Steps:
1. Repository > Settings > Features
2. Enable "Wikis"
3. Save changes

# Wiki tab appears in repository`,
        },
        {
          title: "Create Wiki Page",
          code: `# Steps:
1. Go to Wiki tab
2. Click "Create the first page" or "New Page"
3. Enter page name
4. Write content (Markdown)
5. Add optional message
6. Save page`,
        },
        {
          title: "Edit Wiki Page",
          code: `# Steps:
1. Go to Wiki tab
2. Open page
3. Click "Edit" button
4. Make changes
5. Save page`,
        },
        {
          title: "Wiki Features",
          code: `# Supports:
- Markdown formatting
- Code blocks
- Images
- Links
- Tables
- Headers
- Lists`,
        },
        {
          title: "Wiki Home Page",
          code: `# Home page:
- First page created
- Usually named "Home"
- Appears by default
- Can be changed in settings`,
        },
        {
          title: "Wiki Sidebar",
          code: `# Sidebar:
- Navigation menu
- Table of contents
- Customizable
- Edit via "Edit" button`,
        },
      ],
    },
    {
      title: "Wiki Permissions",
      description: "Control who can edit your wiki.",
      examples: [
        {
          title: "Public Repository Wiki",
          code: `# Default:
- Anyone can view
- Only collaborators can edit
- Requires write access to edit`,
        },
        {
          title: "Private Repository Wiki",
          code: `# Default:
- Only collaborators can view
- Only collaborators can edit
- Requires repository access`,
        },
        {
          title: "Restrict Wiki Editing",
          code: `# Options:
- Only repository admins
- Only specific teams
- Only organization members

# Configure in:
Settings > Features > Wikis`,
        },
        {
          title: "Wiki Access Control",
          code: `# For organizations:
- Can set organization-wide policy
- Can restrict to members only
- Can allow outside collaborators`,
        },
      ],
    },
    {
      title: "Wiki History",
      description: "Track changes to wiki pages over time.",
      examples: [
        {
          title: "View Page History",
          code: `# Steps:
1. Open wiki page
2. Click "Page history"
3. See all revisions
4. View changes between versions`,
        },
        {
          title: "Compare Versions",
          code: `# Steps:
1. Go to page history
2. Select two versions
3. Click "Compare selected"
4. See differences highlighted`,
        },
        {
          title: "Restore Previous Version",
          code: `# Steps:
1. Go to page history
2. Find version to restore
3. Click "View" or "Edit"
4. Restore content
5. Save page`,
        },
        {
          title: "Wiki Commit History",
          code: `# Wiki is a Git repository:
- Can clone wiki
- Can view commit history
- Can revert changes
- Can collaborate via Git

# Clone wiki:
git clone https://github.com/owner/repo.wiki.git`,
        },
        {
          title: "Wiki Best Practices",
          bulletPoints: [
            "Keep documentation up to date",
            "Use clear page names",
            "Organize with sidebar",
            "Link related pages",
            "Use Markdown effectively",
            "Review changes regularly",
            "Maintain consistent style",
          ],
        },
      ],
    },
  ],
};
