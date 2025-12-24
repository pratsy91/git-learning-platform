export const phase1Content = {
  1: [
    {
      title: "Version Control Basics",
      description: "Version control is a system that records changes to files over time, allowing you to recall specific versions later. Git is a distributed version control system, meaning every developer has a complete copy of the project history.",
      bulletPoints: [
        "Tracks changes to files and directories",
        "Maintains a complete history of modifications",
        "Enables collaboration without overwriting work",
        "Allows reverting to previous versions",
        "Supports branching for parallel development"
      ]
    },
    {
      title: "Repository Structure (.git directory)",
      description: "Every Git repository contains a .git directory that stores all the metadata and object database for the project. This directory is hidden by default.",
      code: `# View repository structure
.git/
├── HEAD                    # Points to current branch
├── config                  # Repository configuration
├── description             # Repository description
├── hooks/                  # Git hooks directory
├── info/                   # Additional info (exclude patterns)
├── objects/               # Object database (blobs, trees, commits)
│   ├── pack/              # Packed objects
│   └── [0-9a-f][0-9a-f]/  # Loose objects
├── refs/                   # References (branches, tags)
│   ├── heads/             # Branch references
│   ├── tags/              # Tag references
│   └── remotes/           # Remote references
├── index                   # Staging area (binary file)
└── logs/                   # Reflog history`,
      examples: [
        {
          title: "View .git directory",
          description: "List all files in the .git directory",
          code: `# On Unix/Linux/macOS
ls -la .git

# On Windows
dir /a .git`
        }
      ]
    },
    {
      title: "Three States: Working Directory, Staging Area, Commit History",
      description: "Git has three main states that files can reside in: working directory (modified), staging area (staged), and commit history (committed).",
      examples: [
        {
          title: "File States",
          description: "Understanding the three states",
          code: `# Working Directory (Modified)
# Files you're currently editing
# Changes not yet staged

# Staging Area (Staged)
# Files marked for next commit
git add file.txt

# Commit History (Committed)
# Files safely stored in repository
git commit -m "Add file.txt"`
        },
        {
          title: "Check File Status",
          description: "See which state your files are in",
          code: `git status

# Output shows:
# - Modified files (working directory)
# - Staged files (staging area)
# - Untracked files (not in any state)`
        }
      ]
    },
    {
      title: "SHA-1 Hashes and Object Model",
      description: "Git uses SHA-1 hashes to uniquely identify every object in the repository. Each commit, tree, and blob has a unique 40-character hexadecimal hash.",
      examples: [
        {
          title: "View Commit Hash",
          description: "Every commit has a unique SHA-1 hash",
          code: `git log --oneline

# Output:
# a1b2c3d Commit message
# e4f5g6h Previous commit
# i7j8k9l Older commit`
        },
        {
          title: "View Object Details",
          description: "Inspect any Git object by its hash",
          code: `# View commit object
git show a1b2c3d

# View tree object
git ls-tree a1b2c3d

# View blob object
git show a1b2c3d:file.txt`
        },
        {
          title: "Object Types",
          description: "Git stores four types of objects",
          code: `# Blob: File content
# Tree: Directory structure
# Commit: Snapshot with metadata
# Tag: Named reference to commit`
        }
      ]
    },
    {
      title: "HEAD, Branches, and Tags",
      description: "HEAD is a pointer to the current branch. Branches are movable pointers to commits. Tags are fixed references to specific commits.",
      examples: [
        {
          title: "HEAD",
          description: "HEAD points to the current branch",
          code: `# View current HEAD
cat .git/HEAD
# Output: ref: refs/heads/main

# View what HEAD points to
git rev-parse HEAD
# Output: a1b2c3d4e5f6...`
        },
        {
          title: "Branches",
          description: "Branches are pointers to commits",
          code: `# List all branches
git branch

# Create new branch
git branch feature-branch

# Switch to branch
git checkout feature-branch

# View branch pointer
git rev-parse feature-branch`
        },
        {
          title: "Tags",
          description: "Tags are fixed references to commits",
          code: `# Create lightweight tag
git tag v1.0.0

# Create annotated tag
git tag -a v1.0.0 -m "Version 1.0.0"

# List tags
git tag

# View tag
git show v1.0.0`
        }
      ]
    }
  ],
  2: [
    {
      title: "git init - Initialize Repository",
      description: "Creates a new Git repository in the current directory or specified path.",
      examples: [
        {
          title: "Initialize in Current Directory",
          code: `git init`
        },
        {
          title: "Initialize in Specific Directory",
          code: `git init my-project`
        },
        {
          title: "Initialize with Default Branch Name",
          code: `git init -b main`
        },
        {
          title: "Initialize Bare Repository",
          description: "Bare repositories don't have a working directory",
          code: `git init --bare`
        }
      ]
    },
    {
      title: "git clone - Clone Repository",
      description: "Creates a copy of a remote repository on your local machine.",
      examples: [
        {
          title: "Clone via HTTPS",
          code: `git clone https://github.com/user/repo.git`
        },
        {
          title: "Clone via SSH",
          code: `git clone git@github.com:user/repo.git`
        },
        {
          title: "Clone to Specific Directory",
          code: `git clone https://github.com/user/repo.git my-folder`
        },
        {
          title: "Clone Specific Branch",
          code: `git clone -b develop https://github.com/user/repo.git`
        },
        {
          title: "Shallow Clone",
          description: "Clone with limited history",
          code: `git clone --depth 1 https://github.com/user/repo.git`
        }
      ]
    },
    {
      title: "git status - Check Repository Status",
      description: "Shows the state of the working directory and staging area.",
      examples: [
        {
          title: "Basic Status",
          code: `git status`
        },
        {
          title: "Short Format",
          code: `git status -s
# Output:
# M  modified.txt
# A  newfile.txt
# ?? untracked.txt`
        },
        {
          title: "Show Branch Information",
          code: `git status -b`
        }
      ]
    },
    {
      title: "git add - Stage Changes",
      description: "Adds files to the staging area. Multiple modes available.",
      examples: [
        {
          title: "Add Single File",
          code: `git add file.txt`
        },
        {
          title: "Add All Files in Directory",
          code: `git add src/`
        },
        {
          title: "Add All Changes",
          code: `git add .`
        },
        {
          title: "Add All Files (Including Deletions)",
          code: `git add -A`
        },
        {
          title: "Add with Pattern",
          code: `git add *.js
git add src/**/*.ts`
        },
        {
          title: "Interactive Add",
          description: "Selectively stage parts of files",
          code: `git add -p
# Choose chunks to stage interactively`
        },
        {
          title: "Add by Patch",
          code: `git add --patch file.txt`
        }
      ]
    },
    {
      title: "git commit - Record Changes",
      description: "Creates a snapshot of staged changes in the repository history.",
      examples: [
        {
          title: "Basic Commit",
          code: `git commit -m "Add new feature"`
        },
        {
          title: "Commit with Multi-line Message",
          code: `git commit -m "Add new feature" -m "Detailed description"`
        },
        {
          title: "Open Editor for Message",
          code: `git commit`
        },
        {
          title: "Amend Last Commit",
          code: `git commit --amend -m "Updated message"`
        },
        {
          title: "Amend with Changes",
          code: `git add forgotten-file.txt
git commit --amend --no-edit`
        },
        {
          title: "Empty Commit",
          description: "Create commit without changes (useful for triggers)",
          code: `git commit --allow-empty -m "Trigger CI"`
        },
        {
          title: "Commit All Changes (Skip Staging)",
          code: `git commit -a -m "Commit all modified files"`
        }
      ]
    },
    {
      title: "git log - View Commit History",
      description: "Displays commit history with various formatting and filtering options.",
      examples: [
        {
          title: "Basic Log",
          code: `git log`
        },
        {
          title: "One-line Format",
          code: `git log --oneline`
        },
        {
          title: "Graph View",
          code: `git log --graph --oneline --all`
        },
        {
          title: "Decorate with Branches/Tags",
          code: `git log --decorate --oneline`
        },
        {
          title: "Show Statistics",
          code: `git log --stat`
        },
        {
          title: "Show Patch (Diffs)",
          code: `git log -p`
        },
        {
          title: "Limit Number of Commits",
          code: `git log -5`
        },
        {
          title: "Filter by Author",
          code: `git log --author="John Doe"`
        },
        {
          title: "Filter by Date",
          code: `git log --since="2 weeks ago"
git log --until="2024-01-01"`
        },
        {
          title: "Filter by File",
          code: `git log -- file.txt`
        },
        {
          title: "Search in Messages",
          code: `git log --grep="bug fix"`
        },
        {
          title: "Custom Format",
          code: `git log --pretty=format:"%h - %an, %ar : %s"`
        }
      ]
    },
    {
      title: "git diff - Show Differences",
      description: "Shows changes between working directory, staging area, and commits.",
      examples: [
        {
          title: "Working Directory vs Staging Area",
          code: `git diff`
        },
        {
          title: "Staging Area vs HEAD",
          code: `git diff --staged
# or
git diff --cached`
        },
        {
          title: "Between Two Commits",
          code: `git diff commit1 commit2`
        },
        {
          title: "Between Branches",
          code: `git diff main feature`
        },
        {
          title: "Show Stats Only",
          code: `git diff --stat`
        },
        {
          title: "Word-level Diff",
          code: `git diff --word-diff`
        },
        {
          title: "Diff Specific File",
          code: `git diff file.txt`
        }
      ]
    },
    {
      title: "git show - Display Commit Details",
      description: "Shows one or more objects (commits, tags, trees, blobs).",
      examples: [
        {
          title: "Show Latest Commit",
          code: `git show`
        },
        {
          title: "Show Specific Commit",
          code: `git show a1b2c3d`
        },
        {
          title: "Show File from Commit",
          code: `git show a1b2c3d:file.txt`
        },
        {
          title: "Show Tag",
          code: `git show v1.0.0`
        },
        {
          title: "Show Only Stats",
          code: `git show --stat`
        }
      ]
    }
  ]
};

