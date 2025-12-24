export const phase11Content = {
  1: [
    {
      title: "Release Creation",
      description:
        "Create releases to package and distribute specific versions of your software.",
      examples: [
        {
          title: "Create Release via UI",
          code: `# Steps:
1. Repository > Releases
2. Click "Draft a new release"
3. Choose tag (or create new)
4. Enter release title
5. Add release notes
6. Attach binaries (optional)
7. Choose:
   - Set as latest release
   - Set as pre-release
8. Publish release`,
        },
        {
          title: "Release Tags",
          code: `# Tag format:
- Semantic versioning: v1.0.0
- Date-based: 2024-01-01
- Custom: release-1.0

# Create tag first:
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0

# Or create when publishing release`,
        },
        {
          title: "Release Title",
          code: `# Title examples:
- Version 1.0.0
- Release 1.0.0
- Major Update
- Bug Fix Release

# Appears in release list
# Shown on release page`,
        },
      ],
    },
    {
      title: "Auto-Generated Release Notes",
      description:
        "Automatically generate release notes from merged pull requests.",
      examples: [
        {
          title: "Generate Release Notes",
          code: `# When creating release:
1. Click "Generate release notes"
2. GitHub analyzes:
   - Merged PRs since last release
   - Commit messages
   - Labels
3. Generates formatted notes
4. Can edit before publishing`,
        },
        {
          title: "Release Notes Format",
          code: `# Auto-generated format:
## What's Changed
* Feature A by @user1 (#123)
* Bug fix by @user2 (#124)

## New Contributors
* @newuser made their first contribution

**Full Changelog**: v0.9.0...v1.0.0`,
        },
        {
          title: "Customize Release Notes",
          code: `# After generating:
- Edit content
- Add custom sections
- Remove items
- Reorder items
- Add images/links

# Save as draft
# Publish when ready`,
        },
      ],
    },
    {
      title: "Manual Release Notes",
      description:
        "Write custom release notes for more control over content.",
      examples: [
        {
          title: "Write Release Notes",
          code: `# Use Markdown:
# Release Notes Template

## 🎉 New Features
- Feature 1
- Feature 2

## 🐛 Bug Fixes
- Fixed issue #123
- Fixed issue #124

## 📝 Changes
- Updated dependencies
- Improved performance

## 🔗 Links
- Documentation: [link]
- Migration guide: [link]`,
        },
        {
          title: "Release Notes Best Practices",
          bulletPoints: [
            "Use clear headings",
            "Group by category",
            "Link to issues/PRs",
            "Include migration notes",
            "Add breaking changes section",
            "Use emojis for visual appeal",
            "Link to documentation",
          ],
        },
        {
          title: "Release Notes from Changelog",
          code: `# Use CHANGELOG.md:
# Copy relevant section
# Paste into release notes

# Or link to changelog:
See [CHANGELOG.md](CHANGELOG.md) for details.`,
        },
      ],
    },
    {
      title: "Pre-Releases",
      description:
        "Create pre-releases for alpha, beta, or release candidate versions.",
      examples: [
        {
          title: "Create Pre-Release",
          code: `# Steps:
1. Create release as usual
2. Check "Set as a pre-release"
3. Publish release

# Pre-release indicators:
- "Pre-release" badge
- Shown separately in list
- Not set as latest release`,
        },
        {
          title: "Pre-Release Use Cases",
          code: `# Common uses:
- Alpha releases: Early testing
- Beta releases: User testing
- Release candidates: Final testing
- Nightly builds: Development versions

# Tag examples:
- v1.0.0-alpha.1
- v1.0.0-beta.1
- v1.0.0-rc.1`,
        },
        {
          title: "Promote Pre-Release",
          code: `# Steps:
1. Go to pre-release
2. Click "Edit"
3. Uncheck "Set as a pre-release"
4. Update release notes if needed
5. Update release

# Now set as latest release
# Available to all users`,
        },
      ],
    },
    {
      title: "Release Assets",
      description:
        "Attach binaries, installers, and other files to releases.",
      examples: [
        {
          title: "Upload Assets",
          code: `# When creating release:
1. Scroll to "Attach binaries"
2. Drag and drop files
3. Or click to browse
4. Files upload automatically

# Supported formats:
- .zip, .tar.gz
- .exe, .dmg, .deb
- Any file type`,
        },
        {
          title: "Asset Best Practices",
          code: `# Recommended:
- Use descriptive names
- Include version in filename
- Provide checksums
- Sign binaries (optional)
- Include README for assets

# Example names:
- app-v1.0.0-windows.exe
- app-v1.0.0-macos.dmg
- app-v1.0.0-linux.tar.gz`,
        },
        {
          title: "Asset Size Limits",
          code: `# Limits:
- Individual file: 2 GB
- Total per release: No hard limit
- Recommended: < 100 MB per file

# For large files:
- Use Git LFS
- Host elsewhere
- Provide download links`,
        },
      ],
    },
    {
      title: "Release API",
      description:
        "Manage releases programmatically using the REST API.",
      examples: [
        {
          title: "Create Release via API",
          code: `# Create release
POST /repos/{owner}/{repo}/releases

# Body:
{
  "tag_name": "v1.0.0",
  "target_commitish": "main",
  "name": "Version 1.0.0",
  "body": "Release notes",
  "draft": false,
  "prerelease": false
}`,
        },
        {
          title: "List Releases",
          code: `# List releases
GET /repos/{owner}/{repo}/releases

# Get latest release
GET /repos/{owner}/{repo}/releases/latest

# Get release by tag
GET /repos/{owner}/{repo}/releases/tags/{tag}`,
        },
        {
          title: "Upload Release Asset",
          code: `# Upload asset
POST /repos/{owner}/{repo}/releases/{release_id}/assets?name=file.zip

# Headers:
Content-Type: application/zip
Content-Length: file-size

# Body: Binary file data`,
        },
        {
          title: "Update Release",
          code: `# Update release
PATCH /repos/{owner}/{repo}/releases/{release_id}

# Body:
{
  "tag_name": "v1.0.1",
  "name": "Updated Release",
  "body": "Updated notes",
  "prerelease": false
}`,
        },
        {
          title: "Delete Release",
          code: `# Delete release
DELETE /repos/{owner}/{repo}/releases/{release_id}

# ⚠️ Warning:
# Does not delete tag
# Cannot be undone`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Public Gists",
      description:
        "Create public gists to share code snippets and notes.",
      examples: [
        {
          title: "Create Public Gist",
          code: `# Steps:
1. Go to gist.github.com
2. Enter description
3. Enter filename
4. Add code/content
5. Choose "Create public gist"
6. Click "Create gist"`,
        },
        {
          title: "Public Gist Features",
          code: `# Public gists:
- Visible to everyone
- Searchable
- Can be forked
- Can be starred
- Can be embedded
- Appear in profile`,
        },
        {
          title: "Multiple Files in Gist",
          code: `# Add multiple files:
1. Click "Add file"
2. Enter filename
3. Add content
4. Repeat for more files

# All files in one gist
# Share single URL`,
        },
      ],
    },
    {
      title: "Secret Gists",
      description:
        "Create secret gists for private code sharing.",
      examples: [
        {
          title: "Create Secret Gist",
          code: `# Steps:
1. Go to gist.github.com
2. Enter description
3. Add files and content
4. Choose "Create secret gist"
5. Click "Create gist"`,
        },
        {
          title: "Secret Gist Privacy",
          code: `# Secret gists:
- Not searchable
- Not in public profile
- Accessible via URL
- Anyone with URL can view
- Can be made public later

# ⚠️ Not truly private!
# Use private repository for sensitive data`,
        },
        {
          title: "Make Gist Public",
          code: `# Steps:
1. Open gist
2. Click "Edit"
3. Click "Make public"
4. Confirm

# ⚠️ Cannot be made secret again
# Once public, always public`,
        },
      ],
    },
    {
      title: "Gist Forking",
      description:
        "Fork gists to create your own copy and make modifications.",
      examples: [
        {
          title: "Fork Gist",
          code: `# Steps:
1. Open gist
2. Click "Fork"
3. Confirm fork

# Creates copy in your account
# You can edit freely
# Original remains unchanged`,
        },
        {
          title: "Fork Relationships",
          code: `# Gist shows:
- Original gist link
- Fork count
- List of forks

# Your fork:
- Independent copy
- Can be edited
- Can be forked again`,
        },
        {
          title: "Fork Use Cases",
          code: `# Common uses:
- Start from template
- Modify for your needs
- Contribute improvements
- Create variations
- Share modified version`,
        },
      ],
    },
    {
      title: "Gist Embedding",
      description:
        "Embed gists in websites and documentation.",
      examples: [
        {
          title: "Embed Gist",
          code: `# Get embed code:
1. Open gist
2. Click "Embed"
3. Copy script tag
4. Paste in HTML

# Example:
<script src="https://gist.github.com/username/gist-id.js"></script>`,
        },
        {
          title: "Embed Specific File",
          code: `# Embed single file from multi-file gist:
<script src="https://gist.github.com/username/gist-id.js?file=filename.js"></script>

# Shows only specified file
# Useful for multi-file gists`,
        },
        {
          title: "Embed in Markdown",
          code: `# GitHub Flavored Markdown:
\`\`\`gist username/gist-id
\`\`\`

# Or direct link:
[View Gist](https://gist.github.com/username/gist-id)`,
        },
      ],
    },
    {
      title: "Gist API",
      description:
        "Manage gists programmatically using the REST API.",
      examples: [
        {
          title: "Create Gist via API",
          code: `# Create gist
POST /gists

# Body:
{
  "description": "My gist",
  "public": false,
  "files": {
    "file1.txt": {
      "content": "File content"
    }
  }
}`,
        },
        {
          title: "List Gists",
          code: `# List user gists
GET /users/{username}/gists

# List authenticated user gists
GET /gists

# List public gists
GET /gists/public

# List starred gists
GET /gists/starred`,
        },
        {
          title: "Get Gist",
          code: `# Get gist
GET /gists/{gist_id}

# Get specific revision
GET /gists/{gist_id}/{sha}`,
        },
        {
          title: "Update Gist",
          code: `# Update gist
PATCH /gists/{gist_id}

# Body:
{
  "description": "Updated description",
  "files": {
    "file1.txt": {
      "content": "Updated content"
    },
    "newfile.txt": {
      "content": "New file"
    },
    "oldfile.txt": null  # Delete file
  }
}`,
        },
        {
          title: "Delete Gist",
          code: `# Delete gist
DELETE /gists/{gist_id}

# ⚠️ Cannot be undone`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Notification Settings",
      description:
        "Configure how and when you receive notifications.",
      examples: [
        {
          title: "Access Notification Settings",
          code: `# Steps:
1. Click profile picture
2. Settings
3. Notifications

# Or direct link:
github.com/settings/notifications`,
        },
        {
          title: "Notification Preferences",
          code: `# Configure:
- Email notifications
- Web notifications
- Mobile notifications
- Participating vs watching
- Custom routing
- Notification filters`,
        },
        {
          title: "Email Settings",
          code: `# Email options:
- On: All notifications
- Participating: Only when mentioned/assigned
- Off: No email notifications

# Additional options:
- Include your own updates
- Include private contributions`,
        },
      ],
    },
    {
      title: "Notification Types",
      description:
        "Understand different types of notifications you can receive.",
      examples: [
        {
          title: "Issue Notifications",
          code: `# Triggered by:
- Issue assigned to you
- Mentioned in issue
- Issue comment
- Issue closed/reopened
- Issue labeled
- Issue milestone changed`,
        },
        {
          title: "Pull Request Notifications",
          code: `# Triggered by:
- PR assigned to you
- PR review requested
- PR comment
- PR approved/changes requested
- PR merged/closed
- New commits to PR`,
        },
        {
          title: "Repository Notifications",
          code: `# Triggered by:
- New release
- New discussion
- Security alert
- Dependency update
- Repository starred
- Repository forked`,
        },
        {
          title: "Workflow Notifications",
          code: `# Triggered by:
- Workflow run completed
- Workflow run failed
- Workflow job completed
- Deployment status`,
        },
      ],
    },
    {
      title: "Notification Filtering",
      description:
        "Filter notifications to focus on what matters most.",
      examples: [
        {
          title: "Notification Filters",
          code: `# Filter by:
- Repository
- Type (issue, PR, release, etc.)
- Reason (assign, mention, review, etc.)
- Unread/read status
- Saved filters

# Create custom filters
# Save for quick access`,
        },
        {
          title: "Custom Filters",
          code: `# Create filter:
1. Notifications page
2. Click "Filters"
3. "New filter"
4. Configure:
   - Repository
   - Type
   - Reason
   - Status
5. Save filter`,
        },
        {
          title: "Notification Reasons",
          code: `# Filter by reason:
- assign: Assigned to you
- author: You created it
- comment: You commented
- invitation: Repository invitation
- manual: You subscribed
- mention: You were mentioned
- review_requested: Review requested
- security_alert: Security alert
- state_change: State changed
- subscribed: Watching repository
- team_mention: Team mentioned`,
        },
      ],
    },
    {
      title: "Email Notifications",
      description:
        "Configure email notification preferences.",
      examples: [
        {
          title: "Email Notification Options",
          code: `# Options:
- All activity: Every notification
- Participating: Only when involved
- Only mentions: Only when mentioned
- Off: No email notifications

# Set per repository or globally`,
        },
        {
          title: "Email Format",
          code: `# Email includes:
- Repository name
- Issue/PR title
- Action taken
- Link to item
- Snippet of content
- Unsubscribe link`,
        },
        {
          title: "Email Frequency",
          code: `# Frequency options:
- Individual emails: Each notification
- Daily digest: Summary once per day
- Weekly digest: Summary once per week

# Configure in settings`,
        },
      ],
    },
    {
      title: "Mobile Notifications",
      description:
        "Receive notifications on mobile devices via GitHub mobile app.",
      examples: [
        {
          title: "Enable Mobile Notifications",
          code: `# Steps:
1. Install GitHub mobile app
2. Sign in
3. Enable notifications in app
4. Configure in device settings

# Available for:
- iOS
- Android`,
        },
        {
          title: "Mobile Notification Types",
          code: `# Receive:
- Push notifications
- Badge counts
- In-app notifications

# Configure per:
- Repository
- Notification type
- Time of day`,
        },
        {
          title: "Mobile App Features",
          code: `# Mobile app allows:
- View notifications
- Respond to issues/PRs
- Review code
- Merge PRs
- Manage repositories
- All from mobile device`,
        },
      ],
    },
  ],
  4: [
    {
      title: "Code Search",
      description:
        "Search code across GitHub repositories with advanced syntax.",
      examples: [
        {
          title: "Basic Code Search",
          code: `# Search syntax:
function language:javascript

# Searches for:
- "function" in JavaScript files
- Across all public repositories
- Case-insensitive by default`,
        },
        {
          title: "Code Search Qualifiers",
          code: `# Language qualifier:
language:javascript
language:python
language:java

# Repository qualifier:
repo:owner/repo-name
repo:owner/repo-name path:src/

# File extension:
extension:js
extension:py

# File path:
path:src/
path:config/
path:*.test.js`,
        },
        {
          title: "Code Search Operators",
          code: `# Boolean operators:
function AND class
function OR method
NOT deprecated

# Quotes for exact match:
"exact phrase"

# Case sensitive:
case:Function

# Regular expressions:
/rgx pattern/`,
        },
        {
          title: "Advanced Code Search",
          code: `# Complex example:
"async function" language:typescript repo:owner/repo path:src/ extension:ts

# Searches for:
- Exact phrase "async function"
- In TypeScript files
- In specific repository
- In src/ directory
- With .ts extension`,
        },
      ],
    },
    {
      title: "Repository Search",
      description:
        "Search for repositories using various criteria.",
      examples: [
        {
          title: "Basic Repository Search",
          code: `# Search by name:
react

# Search by description:
description:"JavaScript library"

# Search by topic:
topic:react
topic:machine-learning`,
        },
        {
          title: "Repository Qualifiers",
          code: `# Stars:
stars:>1000
stars:10..100

# Forks:
forks:>100

# Size:
size:>1000
size:100..500

# Language:
language:javascript
language:python

# Created/Updated:
created:>2024-01-01
pushed:>2024-01-01`,
        },
        {
          title: "Repository Search Examples",
          code: `# Popular React projects:
react stars:>10000 language:javascript

# Recently updated:
pushed:>2024-01-01 language:python

# Small projects:
size:<1000 stars:>100`,
        },
      ],
    },
    {
      title: "Issue/PR Search",
      description:
        "Search issues and pull requests across repositories.",
      examples: [
        {
          title: "Basic Issue Search",
          code: `# Search issues:
is:issue bug

# Search PRs:
is:pr feature

# Search both:
is:open bug OR feature`,
        },
        {
          title: "Issue/PR Qualifiers",
          code: `# State:
is:open
is:closed
is:merged (for PRs)

# Author:
author:username

# Assignee:
assignee:username
no:assignee

# Label:
label:bug
label:"good first issue"

# Milestone:
milestone:"v1.0"

# Comments:
comments:>10

# Reactions:
reactions:>5`,
        },
        {
          title: "Issue/PR Search Examples",
          code: `# Open bugs:
is:issue is:open label:bug

# Unassigned issues:
is:issue is:open no:assignee

# PRs needing review:
is:pr is:open review-requested:@me

# Popular issues:
is:issue reactions:>10`,
        },
      ],
    },
    {
      title: "User Search",
      description:
        "Search for users on GitHub.",
      examples: [
        {
          title: "Basic User Search",
          code: `# Search by username:
user:octocat

# Search by name:
"John Doe" type:user

# Search by location:
location:"San Francisco" type:user`,
        },
        {
          title: "User Qualifiers",
          code: `# Location:
location:"New York"

# Language:
language:javascript

# Repositories:
repos:>10
repos:10..50

# Followers:
followers:>1000

# Created:
created:>2020-01-01`,
        },
        {
          title: "User Search Examples",
          code: `# JavaScript developers in SF:
language:javascript location:"San Francisco"

# Popular users:
followers:>1000

# Active users:
repos:>50 created:>2020-01-01`,
        },
      ],
    },
    {
      title: "Advanced Search Operators",
      description:
        "Use advanced operators to refine your searches.",
      examples: [
        {
          title: "Boolean Operators",
          code: `# AND (default):
react AND hooks

# OR:
react OR vue

# NOT:
javascript NOT node

# Grouping:
(react OR vue) AND hooks`,
        },
        {
          title: "Range Operators",
          code: `# Numeric ranges:
stars:10..50
forks:100..500
size:1000..5000

# Date ranges:
created:2024-01-01..2024-12-31
pushed:>2024-01-01`,
        },
        {
          title: "Qualifier Combinations",
          code: `# Combine qualifiers:
language:javascript stars:>1000 pushed:>2024-01-01

# Multiple values:
language:(javascript OR typescript)
label:(bug OR enhancement)`,
        },
        {
          title: "Search Tips",
          bulletPoints: [
            "Use quotes for exact phrases",
            "Combine multiple qualifiers",
            "Use OR for alternatives",
            "Use NOT to exclude",
            "Group with parentheses",
            "Use ranges for numbers/dates",
            "Save searches for reuse",
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: "Repository Insights - Traffic",
      description:
        "View traffic statistics for your repository.",
      examples: [
        {
          title: "Access Traffic Insights",
          code: `# Steps:
1. Repository > Insights tab
2. Traffic section
3. View:
   - Page views
   - Unique visitors
   - Referring sites
   - Popular content`,
        },
        {
          title: "Traffic Metrics",
          code: `# Available metrics:
- Total page views
- Unique visitors
- Clones (unique cloners)
- Clones per day
- Referring sites
- Popular content (files)`,
        },
        {
          title: "Traffic Time Periods",
          code: `# View for:
- Last 14 days
- Last day
- Historical data

# Charts show:
- Daily trends
- Peak times
- Growth patterns`,
        },
      ],
    },
    {
      title: "Repository Insights - Contributors",
      description:
        "View contributor statistics and activity.",
      examples: [
        {
          title: "Contributors View",
          code: `# Repository > Insights > Contributors

# Shows:
- Total contributors
- Commits per contributor
- Additions/deletions
- Contributions over time
- Top contributors`,
        },
        {
          title: "Contributor Metrics",
          code: `# Per contributor:
- Total commits
- Lines added
- Lines deleted
- Files changed
- Contribution frequency

# Time range:
- Last week
- Last month
- Last year
- All time`,
        },
      ],
    },
    {
      title: "Repository Insights - Commits",
      description:
        "Analyze commit activity and patterns.",
      examples: [
        {
          title: "Commit Activity",
          code: `# Repository > Insights > Commits

# Shows:
- Commits per week
- Additions per week
- Deletions per week
- Contributors per week
- Activity heatmap`,
        },
        {
          title: "Commit Statistics",
          code: `# Statistics:
- Total commits
- Average per week
- Busiest day
- Most active contributor
- Longest commit streak`,
        },
      ],
    },
    {
      title: "Pulse",
      description:
        "Get a quick overview of repository activity.",
      examples: [
        {
          title: "Repository Pulse",
          code: `# Repository > Insights > Pulse

# Shows summary:
- Open/closed issues
- Open/merged PRs
- Active pull requests
- Merged pull requests
- Closed issues
- New issues
- Active contributors`,
        },
        {
          title: "Pulse Time Periods",
          code: `# View for:
- Last 7 days
- Last 30 days
- Last 3 months
- Last year

# Default: Last 7 days`,
        },
      ],
    },
    {
      title: "Community Profile",
      description:
        "Check your repository's community health and best practices.",
      examples: [
        {
          title: "Community Profile",
          code: `# Repository > Insights > Community

# Checks for:
- Description
- README
- License
- Contributing guidelines
- Code of conduct
- Issue templates
- PR templates`,
        },
        {
          title: "Community Standards",
          code: `# Best practices:
✅ Description: Clear project description
✅ README: Comprehensive documentation
✅ License: Open source license
✅ Contributing: CONTRIBUTING.md
✅ Code of conduct: CODE_OF_CONDUCT.md
✅ Issue templates: .github/ISSUE_TEMPLATE/
✅ PR templates: .github/pull_request_template.md`,
        },
        {
          title: "Community Score",
          code: `# Profile shows:
- Percentage complete
- Missing items
- Recommendations
- Links to create missing files`,
        },
      ],
    },
    {
      title: "Dependency Graph",
      description:
        "View your repository's dependencies and dependents.",
      examples: [
        {
          title: "View Dependency Graph",
          code: `# Repository > Insights > Dependency graph

# Shows:
- Dependencies: What you use
- Dependents: Who uses you
- Security vulnerabilities
- License information`,
        },
        {
          title: "Dependencies",
          code: `# View dependencies:
- Package name
- Version
- License
- Security alerts
- Update recommendations

# Filter by:
- Package manager
- License type
- Security status`,
        },
        {
          title: "Dependents",
          code: `# View dependents:
- Repositories using your package
- Packages depending on you
- Stars and forks
- Usage statistics

# Public repositories only
# For published packages`,
        },
        {
          title: "Dependency Insights",
          code: `# Insights show:
- Outdated dependencies
- Security vulnerabilities
- License conflicts
- Update paths
- Dependency tree`,
        },
      ],
    },
  ],
  6: [
    {
      title: "GitHub Sponsors Setup",
      description:
        "Set up GitHub Sponsors to receive financial support for your work.",
      examples: [
        {
          title: "Enable Sponsors",
          code: `# Steps:
1. Go to github.com/sponsors
2. Click "Set up your account"
3. Choose account type:
   - Individual
   - Organization
4. Complete profile
5. Set up payment account
6. Submit for review`,
        },
        {
          title: "Sponsor Profile",
          code: `# Profile includes:
- Bio/description
- Location
- Company
- Website
- Social links
- Sponsorship tiers
- Goals/objectives`,
        },
        {
          title: "Payment Setup",
          code: `# Required:
- Bank account (for payouts)
- Tax information
- Identity verification

# Supported regions:
- Many countries supported
- Check availability
- Different payment methods`,
        },
        {
          title: "Approval Process",
          code: `# Review process:
1. Submit application
2. GitHub reviews
3. Approval (usually 1-2 weeks)
4. Start receiving sponsorships

# Requirements:
- Active GitHub account
- Public contributions
- Community engagement`,
        },
      ],
    },
    {
      title: "Sponsorship Tiers",
      description:
        "Create sponsorship tiers with different benefits and pricing.",
      examples: [
        {
          title: "Create Tier",
          code: `# Steps:
1. Sponsors profile > Edit tiers
2. Click "Add tier"
3. Configure:
   - Tier name
   - Monthly amount
   - Description
   - Benefits
4. Save tier`,
        },
        {
          title: "Tier Examples",
          code: `# Common tiers:
- $5/month: Basic support
- $10/month: Early access
- $25/month: Priority support
- $50/month: Custom benefits
- $100/month: Premium tier

# Customize for your needs`,
        },
        {
          title: "Tier Benefits",
          code: `# Benefits can include:
- Thank you message
- Early access to features
- Priority support
- Custom content
- Recognition
- Private repository access
- Direct communication`,
        },
        {
          title: "Tier Best Practices",
          bulletPoints: [
            "Start with 3-5 tiers",
            "Clear value proposition",
            "Reasonable pricing",
            "Meaningful benefits",
            "Regular updates",
            "Show appreciation",
          ],
        },
      ],
    },
    {
      title: "Sponsorship Management",
      description:
        "Manage sponsors, payments, and sponsorship activities.",
      examples: [
        {
          title: "View Sponsors",
          code: `# Steps:
1. Go to sponsors profile
2. View sponsors list
3. See:
   - Sponsor name
   - Tier level
   - Start date
   - Total contributed`,
        },
        {
          title: "Sponsor Communication",
          code: `# Ways to communicate:
- Thank sponsors publicly
- Private messages (if enabled)
- Sponsor-only updates
- Sponsor-only repository
- Sponsor-only discussions`,
        },
        {
          title: "Payment Management",
          code: `# Payment information:
- Payout schedule
- Payment history
- Tax documents
- Earnings summary
- Withdrawal options`,
        },
        {
          title: "Sponsor Updates",
          code: `# Keep sponsors engaged:
- Regular updates
- Progress reports
- Behind-the-scenes content
- Exclusive previews
- Thank you messages`,
        },
        {
          title: "Sponsor Badges",
          code: `# Sponsor badges:
- Display on profile
- Show on repositories
- Recognition in README
- Sponsor button

# Automatically shown
# For active sponsors`,
        },
      ],
    },
  ],
};

