export const curriculum = {
  phases: [
    {
      id: 1,
      title: "Git Fundamentals",
      lessons: [
        {
          id: 1,
          title: "Core Concepts",
          topics: [
            "Version control basics",
            "Repository structure (.git directory)",
            "Three states: working directory, staging area, commit history",
            "SHA-1 hashes and object model",
            "HEAD, branches, tags"
          ]
        },
        {
          id: 2,
          title: "Basic Operations",
          topics: [
            "git init, git clone, git status",
            "git add (all modes: file, directory, patterns, interactive)",
            "git commit (message formats, amend, empty commits)",
            "git log (formats, filtering, graph, decoration)",
            "git diff (working vs staged, staged vs HEAD, between commits, between branches)",
            "git show"
          ]
        },
        {
          id: 3,
          title: "Branching and Merging",
          topics: [
            "Branch creation, switching, deletion",
            "git branch (list, create, delete, rename, track)",
            "git checkout (branches, files, detach HEAD)",
            "git switch and git restore",
            "git merge (fast-forward, 3-way, strategies, octopus)",
            "Merge conflicts (detection, resolution, tools)",
            "git rebase (interactive, onto, autosquash, autostash)",
            "Rebase vs merge"
          ]
        },
        {
          id: 4,
          title: "Remote Operations",
          topics: [
            "Remote concepts (origin, upstream, multiple remotes)",
            "git remote (add, remove, rename, set-url, show)",
            "git fetch (all, specific remote, refspecs)",
            "git pull (merge vs rebase, fast-forward only)",
            "git push (branches, tags, force, upstream tracking)",
            "Push refspecs and patterns"
          ]
        },
        {
          id: 5,
          title: "Advanced Git",
          topics: [
            "git reset (soft, mixed, hard, --keep, --merge)",
            "git revert (single, range, merge commits)",
            "git stash (save, list, apply, pop, drop, clear, branch)",
            "git cherry-pick (single, range, conflicts)",
            "git reflog (recovery, expiration)",
            "git bisect (manual, automatic, skip)",
            "git blame and git annotate",
            "git grep",
            "git clean",
            "git archive"
          ]
        },
        {
          id: 6,
          title: "Configuration and Hooks",
          topics: [
            "git config (system, global, local, file)",
            "Core settings (editor, pager, aliases)",
            "Hooks (pre-commit, post-commit, pre-push, etc.)",
            "Custom hooks and scripting"
          ]
        },
        {
          id: 7,
          title: "Submodules and Subtrees",
          topics: [
            "Submodule setup and management",
            "Subtree merging",
            "Submodule vs subtree trade-offs"
          ]
        },
        {
          id: 8,
          title: "Git Internals",
          topics: [
            "Object database (blobs, trees, commits, tags)",
            "Packfiles and compression",
            "Refs (heads, tags, remotes)",
            "Index structure",
            "Worktree operations"
          ]
        }
      ]
    },
    {
      id: 2,
      title: "GitHub Basics",
      lessons: [
        {
          id: 1,
          title: "Account and Profile",
          topics: [
            "Account creation and verification",
            "Profile customization (README, pinned repos, contributions graph)",
            "Settings (account, profile, emails, notifications)",
            "Two-factor authentication",
            "SSH keys and GPG keys",
            "Personal access tokens (classic, fine-grained)"
          ]
        },
        {
          id: 2,
          title: "Repository Management",
          topics: [
            "Create repositories (public, private, template)",
            "Repository settings (general, access, features)",
            "Branch protection rules",
            "Default branch configuration",
            "Repository visibility and transfer",
            "Archive and delete repositories",
            "Repository templates",
            "Repository topics and description"
          ]
        },
        {
          id: 3,
          title: "File Operations",
          topics: [
            "Web editor",
            "File upload",
            "File history and blame",
            "File deletion and restoration",
            "Large file handling (Git LFS)"
          ]
        },
        {
          id: 4,
          title: "Issues",
          topics: [
            "Issue creation and management",
            "Labels (creation, organization, automation)",
            "Milestones",
            "Issue templates (bug, feature, custom)",
            "Issue linking (PRs, commits, other issues)",
            "Issue search and filters",
            "Issue assignments",
            "Issue comments and reactions",
            "Issue locking"
          ]
        },
        {
          id: 5,
          title: "Pull Requests",
          topics: [
            "PR creation (from forks, branches)",
            "PR review process",
            "Review comments (inline, general)",
            "Review states (approve, request changes, comment)",
            "PR templates",
            "PR merging (merge commit, squash, rebase)",
            "PR status checks",
            "Draft PRs",
            "PR linking and closing keywords",
            "PR comparisons and diffs"
          ]
        },
        {
          id: 6,
          title: "Code Review",
          topics: [
            "Review interface",
            "Suggestion comments",
            "Review requests",
            "Review summaries",
            "Review dismissal",
            "Code owners"
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Collaboration",
      lessons: [
        {
          id: 1,
          title: "Forks",
          topics: [
            "Forking repositories",
            "Fork relationships (upstream, origin)",
            "Syncing forks",
            "Fork vs clone",
            "Contributing via forks"
          ]
        },
        {
          id: 2,
          title: "Organizations",
          topics: [
            "Organization creation",
            "Member management (roles, permissions)",
            "Team management",
            "Organization settings",
            "Billing and plans",
            "Organization webhooks"
          ]
        },
        {
          id: 3,
          title: "Permissions and Access",
          topics: [
            "Repository permissions (read, write, admin)",
            "Organization roles (owner, member, outside collaborator)",
            "Team permissions",
            "Protected branches (required reviews, status checks, restrictions)",
            "Security policies"
          ]
        },
        {
          id: 4,
          title: "Discussions",
          topics: [
            "Repository discussions",
            "Categories (announcements, general, Q&A, ideas, polls)",
            "Discussion moderation",
            "Pinning discussions"
          ]
        },
        {
          id: 5,
          title: "Wikis",
          topics: [
            "Wiki creation and editing",
            "Wiki permissions",
            "Wiki history"
          ]
        }
      ]
    },
    {
      id: 4,
      title: "GitHub Actions",
      lessons: [
        {
          id: 1,
          title: "Fundamentals",
          topics: [
            "Workflow concepts",
            "YAML syntax",
            "Workflow files (.github/workflows)",
            "Events (push, pull_request, schedule, workflow_dispatch, etc.)",
            "Jobs and steps",
            "Runners (GitHub-hosted, self-hosted)"
          ]
        },
        {
          id: 2,
          title: "Workflow Syntax",
          topics: [
            "name, on, jobs, steps",
            "runs-on (matrix, include, exclude)",
            "env (workflow, job, step)",
            "if conditions",
            "timeout-minutes",
            "strategy (matrix, fail-fast, max-parallel)",
            "needs (job dependencies)",
            "outputs (job, step)",
            "secrets and variables",
            "permissions",
            "concurrency"
          ]
        },
        {
          id: 3,
          title: "Actions",
          topics: [
            "Using actions (actions/checkout, actions/setup-node, etc.)",
            "Action versions (tags, branches, SHAs)",
            "Composite actions",
            "JavaScript actions",
            "Docker actions",
            "Creating custom actions",
            "Action metadata (inputs, outputs, runs)"
          ]
        },
        {
          id: 4,
          title: "Built-in Functions",
          topics: [
            "github context (event, actor, repository, etc.)",
            "env context",
            "job context",
            "steps context",
            "runner context",
            "secrets context",
            "vars context",
            "Expression syntax",
            "Functions (contains, startsWith, endsWith, join, toJSON, etc.)"
          ]
        },
        {
          id: 5,
          title: "Advanced Workflows",
          topics: [
            "Reusable workflows",
            "Workflow calls (inputs, outputs, secrets)",
            "Workflow triggers (workflow_run, repository_dispatch)",
            "Conditional execution",
            "Dynamic matrices",
            "Artifacts (upload, download)",
            "Caching (actions/cache, cache scopes)",
            "Environment protection rules",
            "Deployment environments"
          ]
        },
        {
          id: 6,
          title: "CI/CD Patterns",
          topics: [
            "Testing workflows (unit, integration, e2e)",
            "Build and deployment workflows",
            "Multi-environment deployments",
            "Release automation",
            "Dependency management",
            "Security scanning workflows",
            "Performance testing"
          ]
        },
        {
          id: 7,
          title: "Self-hosted Runners",
          topics: [
            "Runner setup (Linux, Windows, macOS)",
            "Runner groups",
            "Runner labels",
            "Runner security",
            "Runner scaling"
          ]
        },
        {
          id: 8,
          title: "Actions Marketplace",
          topics: [
            "Finding and evaluating actions",
            "Popular action categories",
            "Action security best practices"
          ]
        }
      ]
    },
    {
      id: 5,
      title: "GitHub Packages",
      lessons: [
        {
          id: 1,
          title: "Package Registries",
          topics: [
            "npm (Node.js)",
            "Maven (Java)",
            "NuGet (.NET)",
            "RubyGems (Ruby)",
            "Docker (containers)",
            "npm (container registry)"
          ]
        },
        {
          id: 2,
          title: "Package Management",
          topics: [
            "Publishing packages",
            "Installing packages",
            "Package permissions",
            "Package versioning",
            "Package deletion and restoration",
            "Package billing"
          ]
        },
        {
          id: 3,
          title: "Integration with Actions",
          topics: [
            "Publishing via Actions",
            "Installing in workflows",
            "Package caching"
          ]
        }
      ]
    },
    {
      id: 6,
      title: "GitHub Pages",
      lessons: [
        {
          id: 1,
          title: "Static Site Hosting",
          topics: [
            "Pages setup (source branch, folder)",
            "Jekyll themes",
            "Custom domains and HTTPS",
            "Pages settings and limits"
          ]
        },
        {
          id: 2,
          title: "Deployment Methods",
          topics: [
            "Automatic deployment",
            "GitHub Actions deployment",
            "Custom build processes"
          ]
        },
        {
          id: 3,
          title: "Advanced Pages",
          topics: [
            "Multiple sites per repository",
            "Private repositories (GitHub Pro/Team)",
            "Custom 404 pages"
          ]
        }
      ]
    },
    {
      id: 7,
      title: "GitHub CLI",
      lessons: [
        {
          id: 1,
          title: "Installation and Setup",
          topics: [
            "Installation (Windows, macOS, Linux)",
            "Authentication (browser, token)",
            "Configuration"
          ]
        },
        {
          id: 2,
          title: "Core Commands",
          topics: [
            "gh auth (login, logout, status, refresh)",
            "gh repo (create, clone, view, fork, list)",
            "gh issue (create, list, view, close, reopen)",
            "gh pr (create, list, view, checkout, merge, close)",
            "gh release (create, list, view, download, delete)",
            "gh gist (create, list, view, edit, delete)"
          ]
        },
        {
          id: 3,
          title: "Advanced CLI",
          topics: [
            "gh workflow (list, run, view, enable, disable)",
            "gh api (REST API calls)",
            "gh extension (create, install, list, upgrade)",
            "Custom extensions",
            "Aliases and scripting",
            "Output formatting (JSON, YAML)"
          ]
        }
      ]
    },
    {
      id: 8,
      title: "GitHub API",
      lessons: [
        {
          id: 1,
          title: "REST API",
          topics: [
            "Authentication (PAT, OAuth, GitHub App)",
            "Rate limiting",
            "Pagination",
            "Endpoints: Repositories, Issues, Pull Requests, Commits, Branches, Tags, Releases, Users, Organizations, Teams, Webhooks, Gists, Search, Actions, Packages, Projects, Discussions"
          ]
        },
        {
          id: 2,
          title: "GraphQL API",
          topics: [
            "GraphQL basics",
            "Queries and mutations",
            "Schema exploration",
            "Variables and fragments",
            "Rate limiting",
            "Authentication"
          ]
        },
        {
          id: 3,
          title: "Webhooks",
          topics: [
            "Webhook setup",
            "Event types",
            "Payload structure",
            "Security (secret verification)",
            "Delivery retries",
            "Webhook management API"
          ]
        },
        {
          id: 4,
          title: "GitHub Apps",
          topics: [
            "App creation and registration",
            "Permissions and events",
            "Installation",
            "Authentication (JWT, installation tokens)",
            "App webhooks",
            "Marketplace apps"
          ]
        },
        {
          id: 5,
          title: "OAuth Apps",
          topics: [
            "OAuth flow",
            "Scopes",
            "Token management"
          ]
        }
      ]
    },
    {
      id: 9,
      title: "Security",
      lessons: [
        {
          id: 1,
          title: "Security Features",
          topics: [
            "Dependabot (alerts, updates, versioning)",
            "Secret scanning",
            "Code scanning (CodeQL, third-party)",
            "Security policies (SECURITY.md)",
            "Private vulnerability reporting"
          ]
        },
        {
          id: 2,
          title: "Authentication and Authorization",
          topics: [
            "SSH keys",
            "GPG commit signing",
            "Personal access tokens",
            "OAuth apps",
            "GitHub Apps",
            "SAML SSO (Enterprise)"
          ]
        },
        {
          id: 3,
          title: "Security Best Practices",
          topics: [
            "Branch protection",
            "Required reviews",
            "Status checks",
            "Secret management",
            "Dependency management",
            "Security advisories"
          ]
        }
      ]
    },
    {
      id: 10,
      title: "Project Management",
      lessons: [
        {
          id: 1,
          title: "Projects (Classic)",
          topics: [
            "Project boards",
            "Columns and cards",
            "Automation",
            "Project templates"
          ]
        },
        {
          id: 2,
          title: "Projects (New)",
          topics: [
            "Project creation",
            "Views (table, board, roadmap)",
            "Fields and custom fields",
            "Iterations",
            "Insights",
            "Project templates"
          ]
        },
        {
          id: 3,
          title: "Milestones",
          topics: [
            "Creation and management",
            "Progress tracking",
            "Milestone linking"
          ]
        },
        {
          id: 4,
          title: "Labels",
          topics: [
            "Label management",
            "Label colors and descriptions",
            "Label automation"
          ]
        }
      ]
    },
    {
      id: 11,
      title: "Advanced Features",
      lessons: [
        {
          id: 1,
          title: "Releases",
          topics: [
            "Release creation",
            "Release notes (auto-generated, manual)",
            "Pre-releases",
            "Release assets",
            "Release API"
          ]
        },
        {
          id: 2,
          title: "Gists",
          topics: [
            "Public and secret gists",
            "Gist forking",
            "Gist embedding",
            "Gist API"
          ]
        },
        {
          id: 3,
          title: "Notifications",
          topics: [
            "Notification settings",
            "Notification types",
            "Notification filtering",
            "Email notifications",
            "Mobile notifications"
          ]
        },
        {
          id: 4,
          title: "Search",
          topics: [
            "Code search (syntax, qualifiers)",
            "Repository search",
            "Issue/PR search",
            "User search",
            "Advanced search operators"
          ]
        },
        {
          id: 5,
          title: "Insights",
          topics: [
            "Repository insights (traffic, contributors, commits)",
            "Pulse",
            "Community profile",
            "Dependency graph"
          ]
        },
        {
          id: 6,
          title: "Sponsors",
          topics: [
            "GitHub Sponsors setup",
            "Sponsorship tiers",
            "Sponsorship management"
          ]
        }
      ]
    },
    {
      id: 12,
      title: "Integrations",
      lessons: [
        {
          id: 1,
          title: "Third-Party Integrations",
          topics: [
            "CI/CD tools (Jenkins, CircleCI, Travis CI, etc.)",
            "Project management (Jira, Trello, Asana)",
            "Communication (Slack, Discord, Teams)",
            "Code quality (SonarQube, CodeClimate)",
            "Deployment platforms (Heroku, Vercel, AWS, Azure)"
          ]
        },
        {
          id: 2,
          title: "Marketplace",
          topics: [
            "GitHub Marketplace",
            "App installation",
            "App management"
          ]
        }
      ]
    },
    {
      id: 13,
      title: "Enterprise Features",
      lessons: [
        {
          id: 1,
          title: "GitHub Enterprise Cloud",
          topics: [
            "Enterprise accounts",
            "Organization management",
            "Billing and usage",
            "Audit logs",
            "Policies"
          ]
        },
        {
          id: 2,
          title: "GitHub Enterprise Server",
          topics: [
            "Self-hosted installation",
            "High availability",
            "Backup and restore",
            "Upgrades",
            "Administration"
          ]
        },
        {
          id: 3,
          title: "Advanced Enterprise",
          topics: [
            "SAML SSO",
            "LDAP integration",
            "IP allow lists",
            "Enterprise policies",
            "Compliance features"
          ]
        }
      ]
    },
    {
      id: 14,
      title: "Best Practices and Workflows",
      lessons: [
        {
          id: 1,
          title: "Git Workflows",
          topics: [
            "Git Flow",
            "GitHub Flow",
            "GitLab Flow",
            "Forking workflow",
            "Trunk-based development"
          ]
        },
        {
          id: 2,
          title: "Branching Strategies",
          topics: [
            "Feature branches",
            "Release branches",
            "Hotfix branches",
            "Environment branches"
          ]
        },
        {
          id: 3,
          title: "Commit Practices",
          topics: [
            "Commit message conventions (Conventional Commits)",
            "Atomic commits",
            "Commit frequency",
            "Commit signing"
          ]
        },
        {
          id: 4,
          title: "Code Review Practices",
          topics: [
            "Review guidelines",
            "Review automation",
            "Review metrics"
          ]
        },
        {
          id: 5,
          title: "Documentation",
          topics: [
            "README best practices",
            "CONTRIBUTING.md",
            "LICENSE files",
            "CHANGELOG.md",
            "Wiki organization"
          ]
        }
      ]
    },
    {
      id: 15,
      title: "Troubleshooting and Optimization",
      lessons: [
        {
          id: 1,
          title: "Common Issues",
          topics: [
            "Merge conflicts",
            "Push/pull errors",
            "Authentication issues",
            "Permission problems",
            "Large file handling"
          ]
        },
        {
          id: 2,
          title: "Performance Optimization",
          topics: [
            "Repository size management",
            "History cleanup (BFG, git-filter-repo)",
            "Shallow clones",
            "Partial clones",
            "Sparse checkout"
          ]
        },
        {
          id: 3,
          title: "Debugging",
          topics: [
            "Git debugging (reflog, fsck)",
            "Actions debugging",
            "API debugging",
            "Webhook debugging"
          ]
        }
      ]
    },
    {
      id: 16,
      title: "Community and Ecosystem",
      lessons: [
        {
          id: 1,
          title: "Open Source",
          topics: [
            "Contributing to open source",
            "Maintaining open source projects",
            "Community management",
            "Code of conduct"
          ]
        },
        {
          id: 2,
          title: "GitHub Education",
          topics: [
            "Student Developer Pack",
            "Campus Program",
            "Classroom"
          ]
        },
        {
          id: 3,
          title: "GitHub Community",
          topics: [
            "GitHub Discussions",
            "GitHub Support",
            "Community forums"
          ]
        }
      ]
    },
    {
      id: 17,
      title: "Advanced Topics",
      lessons: [
        {
          id: 1,
          title: "Git Internals Mastery",
          topics: [
            "Plumbing commands",
            "Object manipulation",
            "Ref manipulation",
            "Index manipulation",
            "Custom merge drivers",
            "Custom diff drivers"
          ]
        },
        {
          id: 2,
          title: "GitHub Internals",
          topics: [
            "Repository structure on GitHub",
            "How GitHub stores data",
            "GitHub's infrastructure"
          ]
        },
        {
          id: 3,
          title: "Custom Tooling",
          topics: [
            "GitHub Apps development",
            "CLI extensions",
            "Browser extensions",
            "IDE integrations"
          ]
        },
        {
          id: 4,
          title: "Migration and Import",
          topics: [
            "Importing from other VCS",
            "Repository migration",
            "Issue migration",
            "Wiki migration"
          ]
        }
      ]
    },
    {
      id: 18,
      title: "Certification and Mastery",
      lessons: [
        {
          id: 1,
          title: "GitHub Certifications",
          topics: [
            "Study materials",
            "Practice exams",
            "Certification paths"
          ]
        },
        {
          id: 2,
          title: "Real-World Projects",
          topics: [
            "Build complex workflows",
            "Contribute to major projects",
            "Maintain your own projects",
            "Build GitHub Apps",
            "Create Actions for marketplace"
          ]
        },
        {
          id: 3,
          title: "Teaching and Mentoring",
          topics: [
            "Document your learning",
            "Help others",
            "Create tutorials",
            "Contribute to documentation"
          ]
        }
      ]
    },
    {
      id: 19,
      title: "Interview Cheatsheet",
      lessons: [
        {
          id: 1,
          title: "Git Fundamentals - Interview",
          topics: [
            "Core concepts and commands",
            "Branching and merging",
            "Remote operations",
            "Common interview questions"
          ]
        },
        {
          id: 2,
          title: "GitHub Features - Interview",
          topics: [
            "Repository management",
            "Pull requests and code review",
            "Issues and project management",
            "Common interview questions"
          ]
        },
        {
          id: 3,
          title: "GitHub Actions & CI/CD - Interview",
          topics: [
            "Workflow concepts",
            "Common patterns",
            "Troubleshooting",
            "Common interview questions"
          ]
        },
        {
          id: 4,
          title: "Collaboration & Workflows - Interview",
          topics: [
            "Team workflows",
            "Branching strategies",
            "Code review process",
            "Common interview questions"
          ]
        },
        {
          id: 5,
          title: "Security & Best Practices - Interview",
          topics: [
            "Security features",
            "Authentication methods",
            "Best practices",
            "Common interview questions"
          ]
        },
        {
          id: 6,
          title: "Advanced Topics - Interview",
          topics: [
            "Git internals",
            "GitHub API",
            "Troubleshooting scenarios",
            "Common interview questions"
          ]
        }
      ]
    }
  ]
};

