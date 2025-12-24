export const phase14Content = {
  1: [
    {
      title: "Git Flow",
      description:
        "Git Flow is a branching model designed for projects with scheduled release cycles.",
      examples: [
        {
          title: "Git Flow Branches",
          code: `# Main branches:
- main/master: Production code
- develop: Integration branch

# Supporting branches:
- feature/*: New features
- release/*: Release preparation
- hotfix/*: Production fixes

# Branch lifecycle:
feature → develop → release → main
hotfix → main + develop`,
        },
        {
          title: "Feature Branches",
          code: `# Create feature branch:
git checkout -b feature/new-feature develop

# Work on feature:
git add .
git commit -m "Add new feature"

# Finish feature:
git checkout develop
git merge --no-ff feature/new-feature
git branch -d feature/new-feature`,
        },
        {
          title: "Release Branches",
          code: `# Create release branch:
git checkout -b release/1.0.0 develop

# Prepare release:
# - Bump version
# - Update changelog
# - Fix bugs

# Finish release:
git checkout main
git merge --no-ff release/1.0.0
git tag -a v1.0.0
git checkout develop
git merge --no-ff release/1.0.0
git branch -d release/1.0.0`,
        },
        {
          title: "Hotfix Branches",
          code: `# Create hotfix:
git checkout -b hotfix/1.0.1 main

# Fix bug:
git add .
git commit -m "Fix critical bug"

# Finish hotfix:
git checkout main
git merge --no-ff hotfix/1.0.1
git tag -a v1.0.1
git checkout develop
git merge --no-ff hotfix/1.0.1
git branch -d hotfix/1.0.1`,
        },
        {
          title: "Git Flow Pros and Cons",
          code: `# Pros:
- Clear structure
- Supports multiple releases
- Organized development
- Production stability

# Cons:
- Complex for small teams
- Many branches to manage
- Can be overkill for simple projects`,
        },
      ],
    },
    {
      title: "GitHub Flow",
      description:
        "GitHub Flow is a simple workflow optimized for continuous deployment.",
      examples: [
        {
          title: "GitHub Flow Process",
          code: `# Steps:
1. Create branch from main
2. Make changes
3. Create pull request
4. Review and discuss
5. Merge to main
6. Deploy immediately

# Simple and fast
# No release branches
# Continuous deployment`,
        },
        {
          title: "GitHub Flow Branches",
          code: `# Branch structure:
- main: Always deployable
- feature/*: Feature branches

# Create branch:
git checkout -b feature/new-feature main

# Work and commit:
git add .
git commit -m "Add feature"
git push origin feature/new-feature

# Create PR:
# Merge when ready
# Deploy from main`,
        },
        {
          title: "GitHub Flow Best Practices",
          code: `# Practices:
- Keep main deployable
- Branch names are descriptive
- Small, focused PRs
- Deploy frequently
- Use feature flags if needed
- Rollback if issues occur`,
        },
        {
          title: "GitHub Flow Pros and Cons",
          code: `# Pros:
- Simple and fast
- Continuous deployment
- Easy to understand
- Works well for web apps

# Cons:
- Less structure
- No release branches
- May not suit all projects`,
        },
      ],
    },
    {
      title: "GitLab Flow",
      description:
        "GitLab Flow combines feature-driven development with issue tracking.",
      examples: [
        {
          title: "GitLab Flow Branches",
          code: `# Branch structure:
- main/master: Production
- pre-production: Staging
- production: Production (optional)
- feature/*: Features
- environment/*: Environment branches

# Environment branches:
- staging
- pre-production
- production`,
        },
        {
          title: "GitLab Flow Process",
          code: `# Development flow:
1. Create feature branch
2. Develop feature
3. Merge to main
4. Deploy to staging
5. Merge to pre-production
6. Deploy to pre-production
7. Merge to production
8. Deploy to production`,
        },
        {
          title: "Upstream First",
          code: `# Principle:
- Always merge upstream first
- main → pre-production → production
- Never merge backwards
- Ensures stability

# Example:
main → pre-production → production
Never: production → pre-production`,
        },
        {
          title: "GitLab Flow Pros and Cons",
          code: `# Pros:
- Environment management
- Clear deployment path
- Issue integration
- Flexible structure

# Cons:
- More branches
- Requires discipline
- Can be complex`,
        },
      ],
    },
    {
      title: "Forking Workflow",
      description:
        "Forking workflow is ideal for open source projects and distributed teams.",
      examples: [
        {
          title: "Forking Workflow Process",
          code: `# Steps:
1. Fork repository
2. Clone your fork
3. Create feature branch
4. Make changes
5. Push to your fork
6. Create pull request
7. Maintainer reviews
8. Merge to upstream

# No direct push access
# Fork acts as your remote`,
        },
        {
          title: "Forking Workflow Setup",
          code: `# Fork repository:
# Click "Fork" on GitHub

# Clone your fork:
git clone https://github.com/your-username/repo.git

# Add upstream:
git remote add upstream https://github.com/original-owner/repo.git

# Verify:
git remote -v`,
        },
        {
          title: "Syncing Fork",
          code: `# Sync with upstream:
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

# Or rebase:
git fetch upstream
git checkout main
git rebase upstream/main
git push origin main`,
        },
        {
          title: "Forking Workflow Pros and Cons",
          code: `# Pros:
- Open source friendly
- No direct access needed
- Clear contribution path
- Maintainer control

# Cons:
- More steps
- Fork management
- Sync overhead`,
        },
      ],
    },
    {
      title: "Trunk-Based Development",
      description:
        "Trunk-based development emphasizes short-lived branches and frequent integration.",
      examples: [
        {
          title: "Trunk-Based Principles",
          code: `# Principles:
- Main branch is always deployable
- Short-lived feature branches
- Frequent integration
- Small commits
- Continuous integration

# Branches:
- main: Primary branch
- feature/*: Short-lived (hours/days)`,
        },
        {
          title: "Trunk-Based Process",
          code: `# Process:
1. Create short-lived branch
2. Make small changes
3. Commit frequently
4. Integrate to main quickly
5. Deploy continuously

# Branch lifetime:
- Hours to days
- Never weeks
- Merge often`,
        },
        {
          title: "Feature Flags",
          code: `# Use feature flags:
- Deploy incomplete features
- Enable/disable in production
- Test in production
- Gradual rollout

# Example:
if (featureFlags.newFeature) {
  // New feature code
}`,
        },
        {
          title: "Trunk-Based Pros and Cons",
          code: `# Pros:
- Fast integration
- Less merge conflicts
- Continuous deployment
- Simple structure

# Cons:
- Requires discipline
- Need feature flags
- Fast-paced development
- May not suit all teams`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Feature Branches",
      description:
        "Use feature branches to develop new features in isolation.",
      examples: [
        {
          title: "Feature Branch Naming",
          code: `# Naming conventions:
feature/user-authentication
feature/add-payment-gateway
feature/improve-performance

# Or:
feat/user-authentication
feat/add-payment-gateway

# Or with issue number:
feature/123-user-authentication
feature/issue-123`,
        },
        {
          title: "Create Feature Branch",
          code: `# From main:
git checkout main
git pull origin main
git checkout -b feature/new-feature

# Or from develop:
git checkout develop
git pull origin develop
git checkout -b feature/new-feature`,
        },
        {
          title: "Feature Branch Workflow",
          code: `# Work on feature:
git add .
git commit -m "Add feature X"
git push origin feature/new-feature

# Keep updated:
git checkout main
git pull origin main
git checkout feature/new-feature
git merge main  # or rebase

# When done:
# Create pull request
# Review and merge`,
        },
        {
          title: "Feature Branch Best Practices",
          bulletPoints: [
            "Keep branches focused",
            "Keep branches short-lived",
            "Sync with main regularly",
            "Use descriptive names",
            "Delete after merge",
            "One feature per branch",
          ],
        },
      ],
    },
    {
      title: "Release Branches",
      description:
        "Use release branches to prepare new releases.",
      examples: [
        {
          title: "Release Branch Purpose",
          code: `# Use for:
- Preparing new release
- Final bug fixes
- Version bumping
- Documentation updates
- Release notes

# Not for:
- New features
- Major refactoring`,
        },
        {
          title: "Create Release Branch",
          code: `# From develop:
git checkout develop
git pull origin develop
git checkout -b release/1.0.0

# Or from main:
git checkout main
git pull origin main
git checkout -b release/1.0.0`,
        },
        {
          title: "Release Branch Workflow",
          code: `# On release branch:
# 1. Bump version
# 2. Update changelog
# 3. Fix critical bugs only
# 4. Update documentation

# When ready:
git checkout main
git merge --no-ff release/1.0.0
git tag v1.0.0
git checkout develop
git merge --no-ff release/1.0.0
git branch -d release/1.0.0`,
        },
        {
          title: "Release Branch Best Practices",
          bulletPoints: [
            "Freeze new features",
            "Only critical bug fixes",
            "Update version numbers",
            "Update changelog",
            "Test thoroughly",
            "Tag releases",
          ],
        },
      ],
    },
    {
      title: "Hotfix Branches",
      description:
        "Use hotfix branches to fix critical production issues.",
      examples: [
        {
          title: "Hotfix Branch Purpose",
          code: `# Use for:
- Critical production bugs
- Security fixes
- Urgent patches

# Created from:
- Production/main branch
- Not from develop

# Merged to:
- Main/production
- Develop (to keep in sync)`,
        },
        {
          title: "Create Hotfix Branch",
          code: `# From main:
git checkout main
git pull origin main
git checkout -b hotfix/1.0.1

# Or from production tag:
git checkout -b hotfix/1.0.1 v1.0.0`,
        },
        {
          title: "Hotfix Workflow",
          code: `# On hotfix branch:
# 1. Fix the bug
# 2. Add tests
# 3. Update version
# 4. Update changelog

# Commit:
git add .
git commit -m "Fix critical bug in authentication"

# Merge to main:
git checkout main
git merge --no-ff hotfix/1.0.1
git tag v1.0.1

# Merge to develop:
git checkout develop
git merge --no-ff hotfix/1.0.1
git branch -d hotfix/1.0.1`,
        },
        {
          title: "Hotfix Best Practices",
          bulletPoints: [
            "Only for critical issues",
            "Test thoroughly",
            "Merge to both main and develop",
            "Tag the release",
            "Document the fix",
            "Deploy quickly",
          ],
        },
      ],
    },
    {
      title: "Environment Branches",
      description:
        "Use environment branches to manage deployments to different environments.",
      examples: [
        {
          title: "Environment Branch Structure",
          code: `# Common environments:
- development: Development environment
- staging: Staging environment
- pre-production: Pre-production testing
- production: Production environment

# Branch names:
development
staging
pre-production
production`,
        },
        {
          title: "Environment Branch Workflow",
          code: `# Flow:
main → development → staging → pre-production → production

# Deploy to development:
git checkout development
git merge main
# Deploy

# Deploy to staging:
git checkout staging
git merge development
# Deploy

# Deploy to production:
git checkout production
git merge pre-production
# Deploy`,
        },
        {
          title: "Environment Branch Best Practices",
          code: `# Practices:
- One branch per environment
- Merge upstream only
- Never merge backwards
- Tag production deployments
- Document deployments
- Use CI/CD for automation`,
        },
        {
          title: "Alternative: Tags for Environments",
          code: `# Instead of branches:
# Use tags for environments

# Tag deployments:
git tag -a staging-v1.0.0 -m "Deployed to staging"
git tag -a production-v1.0.0 -m "Deployed to production"

# Deploy from tags:
git checkout staging-v1.0.0
# Deploy

# Simpler than branches
# Less branch management`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Conventional Commits",
      description:
        "Conventional Commits is a specification for commit messages.",
      examples: [
        {
          title: "Conventional Commits Format",
          code: `# Format:
<type>(<scope>): <subject>

<body>

<footer>

# Example:
feat(auth): add user authentication

Implement JWT-based authentication
with refresh token support.

Closes #123`,
        },
        {
          title: "Commit Types",
          code: `# Types:
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Code style (formatting)
- refactor: Code refactoring
- perf: Performance improvement
- test: Adding tests
- chore: Maintenance tasks
- ci: CI/CD changes
- build: Build system changes`,
        },
        {
          title: "Commit Examples",
          code: `# Feature:
feat: add user registration

# Bug fix:
fix: resolve login redirect issue

# Documentation:
docs: update API documentation

# Breaking change:
feat!: change authentication API

BREAKING CHANGE: Authentication API
now requires API key instead of token.`,
        },
        {
          title: "Conventional Commits Benefits",
          code: `# Benefits:
- Automated changelog generation
- Semantic versioning
- Better commit history
- Easier code review
- Automated tooling

# Tools:
- commitlint
- semantic-release
- conventional-changelog`,
        },
      ],
    },
    {
      title: "Atomic Commits",
      description:
        "Make atomic commits that represent a single logical change.",
      examples: [
        {
          title: "Atomic Commit Principles",
          code: `# Principles:
- One logical change per commit
- Commit is complete and working
- Commit is self-contained
- Can be reverted independently
- Makes sense in isolation`,
        },
        {
          title: "Good Atomic Commits",
          code: `# Good examples:
"Add user authentication"
"Fix login redirect bug"
"Update API documentation"
"Refactor payment processing"

# Each commit:
- Does one thing
- Is complete
- Can be understood alone`,
        },
        {
          title: "Bad Commits",
          code: `# Bad examples:
"WIP" (work in progress)
"Fixes"
"Updates"
"Changes"

# Problems:
- Too vague
- Multiple changes
- Incomplete
- Hard to understand`,
        },
        {
          title: "Making Atomic Commits",
          code: `# Process:
1. Make one logical change
2. Test the change
3. Stage related files
4. Commit with clear message
5. Repeat

# Use git add -p:
# Stage parts of files
# Make focused commits`,
        },
      ],
    },
    {
      title: "Commit Frequency",
      description:
        "Commit frequently to create a clear history and enable easier collaboration.",
      examples: [
        {
          title: "Commit Often",
          code: `# Benefits:
- Clear history
- Easier rollback
- Better collaboration
- Smaller commits
- Easier code review

# Frequency:
- After each logical change
- Multiple times per day
- Before breaks
- After completing tasks`,
        },
        {
          title: "Commit Timing",
          code: `# When to commit:
- After completing a feature
- After fixing a bug
- After refactoring
- After adding tests
- Before major changes
- At end of work session`,
        },
        {
          title: "Commit Size",
          code: `# Ideal commit size:
- Small and focused
- One logical change
- Easy to review
- Easy to understand
- Easy to revert

# Avoid:
- Huge commits
- Multiple unrelated changes
- Incomplete work`,
        },
        {
          title: "Squash Commits",
          code: `# When merging PR:
# Squash commits if:
- Many small commits
- WIP commits
- Fixup commits
- Clean up history

# Keep atomic commits:
# If they're meaningful
# And tell a story`,
        },
      ],
    },
    {
      title: "Commit Signing",
      description:
        "Sign commits with GPG to verify authenticity and integrity.",
      examples: [
        {
          title: "Why Sign Commits",
          code: `# Benefits:
- Verify commit author
- Prevent tampering
- Build trust
- Compliance requirements
- Security best practice`,
        },
        {
          title: "Setup GPG Signing",
          code: `# Generate GPG key:
gpg --full-generate-key

# Configure Git:
git config --global user.signingkey KEY_ID
git config --global commit.gpgsign true

# Add key to GitHub:
# Settings > SSH and GPG keys`,
        },
        {
          title: "Sign Commits",
          code: `# Automatic signing:
git commit -m "Signed commit"
# Automatically signed if configured

# Manual signing:
git commit -S -m "Signed commit"

# Verify signature:
git log --show-signature`,
        },
        {
          title: "Signed Commits in GitHub",
          code: `# GitHub shows:
- "Verified" badge
- GPG key used
- Signature status

# Benefits:
- Trust indicator
- Security assurance
- Compliance support`,
        },
      ],
    },
  ],
  4: [
    {
      title: "Review Guidelines",
      description:
        "Establish guidelines for effective code reviews.",
      examples: [
        {
          title: "Review Checklist",
          code: `# Code review checklist:
- Code works as intended
- Code is readable
- Follows style guide
- Has tests
- Documentation updated
- No security issues
- Performance acceptable
- No unnecessary complexity`,
        },
        {
          title: "Review Best Practices",
          code: `# For reviewers:
- Be constructive
- Explain reasoning
- Suggest improvements
- Approve when ready
- Review promptly
- Be respectful

# For authors:
- Keep PRs small
- Write clear descriptions
- Respond to feedback
- Be open to suggestions
- Fix issues promptly`,
        },
        {
          title: "Review Comments",
          code: `# Types of comments:
- Questions: "Why did you...?"
- Suggestions: "Consider using..."
- Praise: "Great solution!"
- Blockers: "This needs to be fixed"

# Be specific:
- Point to exact lines
- Explain the issue
- Suggest solutions
- Reference standards`,
        },
        {
          title: "Review Timing",
          code: `# Review promptly:
- Within 24 hours
- Same day if possible
- Don't let PRs sit
- Set expectations
- Use reminders

# Benefits:
- Faster development
- Better collaboration
- Less context switching`,
        },
      ],
    },
    {
      title: "Review Automation",
      description:
        "Automate code review processes to improve efficiency and consistency.",
      examples: [
        {
          title: "Automated Checks",
          code: `# Automated checks:
- Linting (ESLint, Pylint)
- Formatting (Prettier, Black)
- Type checking (TypeScript)
- Tests (unit, integration)
- Security scanning
- Code coverage

# Run in CI/CD:
# Block merge if fails`,
        },
        {
          title: "Automated Review Tools",
          code: `# Tools:
- CodeClimate: Code quality
- SonarQube: Code analysis
- DeepCode: AI code review
- Snyk: Security scanning
- Dependabot: Dependency updates

# Integrate with GitHub:
# Comment on PRs
# Block merges
# Provide metrics`,
        },
        {
          title: "Automated Suggestions",
          code: `# GitHub features:
- Suggested changes
- Code owners
- Required reviews
- Status checks
- Branch protection

# Configure:
Repository > Settings > Branches`,
        },
        {
          title: "Review Templates",
          code: `# Create PR template:
# .github/pull_request_template.md

## Description
<!-- Describe your changes -->

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change

## Checklist
- [ ] Tests added
- [ ] Documentation updated
- [ ] Code follows style guide`,
        },
      ],
    },
    {
      title: "Review Metrics",
      description:
        "Track code review metrics to improve the review process.",
      examples: [
        {
          title: "Key Metrics",
          code: `# Metrics to track:
- Review time: Time to first review
- Review duration: Total review time
- Review cycles: Number of iterations
- Approval rate: % approved
- Comment rate: Comments per PR
- Merge time: Time to merge

# Track per:
- Team
- Repository
- Individual`,
        },
        {
          title: "Review Time Metrics",
          code: `# Time metrics:
- Time to first review
- Time to approval
- Time to merge
- Total PR lifetime

# Goals:
- First review: < 4 hours
- Approval: < 24 hours
- Merge: < 48 hours`,
        },
        {
          title: "Review Quality Metrics",
          code: `# Quality metrics:
- Comments per PR
- Issues found
- Rework required
- Test coverage
- Security issues

# Use to:
- Improve process
- Identify bottlenecks
- Train reviewers
- Set standards`,
        },
        {
          title: "Using Metrics",
          code: `# Use metrics to:
- Identify slow reviews
- Find bottlenecks
- Improve process
- Set goals
- Track improvements

# Don't use to:
- Blame individuals
- Create pressure
- Ignore context
- Focus only on speed`,
        },
      ],
    },
  ],
  5: [
    {
      title: "README Best Practices",
      description:
        "Create effective README files that help users understand and use your project.",
      examples: [
        {
          title: "README Structure",
          code: `# Project Title

Brief description of project

## Features
- Feature 1
- Feature 2
- Feature 3

## Installation
\`\`\`bash
npm install
\`\`\`

## Usage
\`\`\`javascript
const example = require('example');
\`\`\`

## Contributing
See CONTRIBUTING.md

## License
MIT`,
        },
        {
          title: "README Sections",
          code: `# Essential sections:
- Title and description
- Features
- Installation
- Usage/Examples
- Configuration
- Contributing
- License
- Badges

# Optional sections:
- Screenshots
- Roadmap
- Changelog
- FAQ
- Support
- Authors`,
        },
        {
          title: "README Best Practices",
          bulletPoints: [
            "Clear and concise",
            "Start with description",
            "Include examples",
            "Keep updated",
            "Use formatting",
            "Add badges",
            "Link to docs",
            "Include screenshots",
          ],
        },
      ],
    },
    {
      title: "CONTRIBUTING.md",
      description:
        "Create a CONTRIBUTING.md file to guide contributors.",
      examples: [
        {
          title: "CONTRIBUTING.md Structure",
          code: `# Contributing

Thank you for contributing!

## Getting Started
1. Fork the repository
2. Clone your fork
3. Create a branch
4. Make changes
5. Submit a PR

## Development Setup
\`\`\`bash
npm install
npm run dev
\`\`\`

## Code Style
- Follow ESLint rules
- Write tests
- Update documentation

## Submitting Changes
- Write clear commit messages
- Keep PRs focused
- Add tests
- Update docs`,
        },
        {
          title: "CONTRIBUTING.md Sections",
          code: `# Include:
- How to contribute
- Development setup
- Code style guide
- Testing requirements
- PR process
- Issue reporting
- Code of conduct
- Contact information`,
        },
        {
          title: "CONTRIBUTING.md Benefits",
          code: `# Benefits:
- Lower barrier to entry
- Consistent contributions
- Better code quality
- Clear expectations
- Faster onboarding`,
        },
      ],
    },
    {
      title: "LICENSE Files",
      description:
        "Include appropriate license files in your repository.",
      examples: [
        {
          title: "Common Licenses",
          code: `# Open source licenses:
- MIT: Permissive, simple
- Apache 2.0: Permissive, patent grant
- GPL v3: Copyleft, requires sharing
- BSD: Permissive, minimal restrictions

# Choose based on:
- Project goals
- Community preferences
- Legal requirements`,
        },
        {
          title: "LICENSE File",
          code: `# Create LICENSE file:
# Copy license text
# Update copyright year
# Add your name/organization

# Example (MIT):
MIT License

Copyright (c) 2024 Your Name

Permission is hereby granted...`,
        },
        {
          title: "License Best Practices",
          code: `# Practices:
- Include LICENSE file
- Reference in README
- Specify in package.json
- Use standard licenses
- Update copyright year
- Be clear about terms`,
        },
      ],
    },
    {
      title: "CHANGELOG.md",
      description:
        "Maintain a changelog to document project changes.",
      examples: [
        {
          title: "CHANGELOG Format",
          code: `# Changelog

All notable changes will be documented here.

## [1.0.0] - 2024-01-01

### Added
- User authentication
- Payment processing

### Changed
- Updated API endpoints

### Fixed
- Login redirect issue

### Removed
- Legacy authentication

## [0.9.0] - 2023-12-01
...`,
        },
        {
          title: "CHANGELOG Sections",
          code: `# Standard sections:
- Added: New features
- Changed: Changes to existing features
- Deprecated: Soon-to-be removed
- Removed: Removed features
- Fixed: Bug fixes
- Security: Security fixes

# Use semantic versioning:
- MAJOR.MINOR.PATCH
- 1.0.0, 1.1.0, 1.1.1`,
        },
        {
          title: "CHANGELOG Best Practices",
          bulletPoints: [
            "Keep it updated",
            "Use clear language",
            "Group by version",
            "Link to issues/PRs",
            "Include dates",
            "Follow format",
            "Auto-generate when possible",
          ],
        },
      ],
    },
    {
      title: "Wiki Organization",
      description:
        "Organize project wiki for better documentation.",
      examples: [
        {
          title: "Wiki Structure",
          code: `# Home page:
- Project overview
- Quick start
- Table of contents

# Main sections:
- Getting Started
- User Guide
- Developer Guide
- API Reference
- FAQ
- Troubleshooting`,
        },
        {
          title: "Wiki Best Practices",
          code: `# Practices:
- Clear navigation
- Consistent structure
- Regular updates
- Search functionality
- Examples and tutorials
- Keep it organized
- Link related pages`,
        },
        {
          title: "Wiki vs README",
          code: `# README:
- Quick overview
- Installation
- Basic usage
- Essential info

# Wiki:
- Detailed documentation
- Multiple pages
- Comprehensive guides
- Extended information

# Use both:
# README for quick start
# Wiki for detailed docs`,
        },
      ],
    },
  ],
};

