export const phase1Lessons3to4 = {
  3: [
    {
      title: "Branch Creation, Switching, Deletion",
      description: "Branches allow you to work on different features simultaneously without affecting the main codebase.",
      examples: [
        {
          title: "Create Branch",
          code: `git branch feature-branch`
        },
        {
          title: "Create and Switch",
          code: `git checkout -b feature-branch
# or with newer Git
git switch -c feature-branch`
        },
        {
          title: "Switch Branch",
          code: `git checkout feature-branch
# or
git switch feature-branch`
        },
        {
          title: "Delete Branch",
          code: `git branch -d feature-branch
# Force delete (even if not merged)
git branch -D feature-branch`
        },
        {
          title: "List Branches",
          code: `git branch
# List remote branches
git branch -r
# List all branches
git branch -a`
        }
      ]
    },
    {
      title: "git branch - Branch Management",
      description: "Comprehensive branch operations including listing, creating, deleting, renaming, and tracking.",
      examples: [
        {
          title: "List Local Branches",
          code: `git branch`
        },
        {
          title: "List with Last Commit",
          code: `git branch -v`
        },
        {
          title: "List Merged Branches",
          code: `git branch --merged`
        },
        {
          title: "List Unmerged Branches",
          code: `git branch --no-merged`
        },
        {
          title: "Create Branch from Commit",
          code: `git branch feature-branch a1b2c3d`
        },
        {
          title: "Rename Branch",
          code: `git branch -m old-name new-name`
        },
        {
          title: "Set Upstream Tracking",
          code: `git branch --set-upstream-to=origin/main main`
        },
        {
          title: "Show Tracking Info",
          code: `git branch -vv`
        }
      ]
    },
    {
      title: "git checkout - Switch Contexts",
      description: "Switch branches, restore files, or detach HEAD to view specific commits.",
      examples: [
        {
          title: "Switch Branch",
          code: `git checkout feature-branch`
        },
        {
          title: "Create and Switch",
          code: `git checkout -b new-branch`
        },
        {
          title: "Restore File from Commit",
          code: `git checkout HEAD -- file.txt
git checkout a1b2c3d -- file.txt`
        },
        {
          title: "Detach HEAD",
          description: "View specific commit without creating branch",
          code: `git checkout a1b2c3d
# Creates detached HEAD state`
        },
        {
          title: "Create Branch from Detached HEAD",
          code: `git checkout -b new-branch`
        }
      ]
    },
    {
      title: "git switch and git restore",
      description: "Newer, more intuitive commands for switching branches and restoring files.",
      examples: [
        {
          title: "Switch Branch",
          code: `git switch feature-branch`
        },
        {
          title: "Create and Switch",
          code: `git switch -c new-branch`
        },
        {
          title: "Restore File from Working Directory",
          code: `git restore file.txt`
        },
        {
          title: "Restore File from Staging",
          code: `git restore --staged file.txt`
        },
        {
          title: "Restore from Specific Commit",
          code: `git restore --source=a1b2c3d file.txt`
        }
      ]
    },
    {
      title: "git merge - Combine Branches",
      description: "Integrates changes from one branch into another. Supports multiple merge strategies.",
      examples: [
        {
          title: "Fast-forward Merge",
          code: `git checkout main
git merge feature-branch
# If no divergence, creates fast-forward`
        },
        {
          title: "No Fast-forward (Always Create Merge Commit)",
          code: `git merge --no-ff feature-branch`
        },
        {
          title: "3-way Merge",
          description: "Automatic when branches have diverged",
          code: `git merge feature-branch`
        },
        {
          title: "Octopus Merge",
          description: "Merge multiple branches at once",
          code: `git merge branch1 branch2 branch3`
        },
        {
          title: "Squash Merge",
          code: `git merge --squash feature-branch
git commit -m "Squashed feature"`
        },
        {
          title: "Abort Merge",
          code: `git merge --abort`
        }
      ]
    },
    {
      title: "Merge Conflicts - Detection, Resolution, Tools",
      description: "When Git cannot automatically merge changes, conflicts occur that must be resolved manually.",
      examples: [
        {
          title: "Identify Conflicts",
          code: `git status
# Shows files with conflicts`
        },
        {
          title: "Conflict Markers",
          code: `<<<<<<< HEAD
Current branch changes
=======
Incoming branch changes
>>>>>>> feature-branch`
        },
        {
          title: "Resolve Conflict Manually",
          description: "Edit file, remove markers, keep desired changes",
          code: `# Edit conflicted file
# Remove conflict markers
# Keep desired changes
git add resolved-file.txt
git commit`
        },
        {
          title: "Use Merge Tool",
          code: `git mergetool
# Opens configured merge tool (vimdiff, kdiff3, etc.)`
        },
        {
          title: "Accept Current Changes",
          code: `git checkout --ours file.txt
git add file.txt`
        },
        {
          title: "Accept Incoming Changes",
          code: `git checkout --theirs file.txt
git add file.txt`
        }
      ]
    },
    {
      title: "git rebase - Reapply Commits",
      description: "Moves or combines commits by replaying them on top of another base commit.",
      examples: [
        {
          title: "Basic Rebase",
          code: `git checkout feature-branch
git rebase main`
        },
        {
          title: "Interactive Rebase",
          code: `git rebase -i HEAD~3
# Opens editor with:
# pick, reword, edit, squash, fixup, drop`
        },
        {
          title: "Rebase onto Different Base",
          code: `git rebase --onto new-base old-base feature-branch`
        },
        {
          title: "Autosquash",
          code: `git rebase -i --autosquash HEAD~5`
        },
        {
          title: "Autostash",
          description: "Automatically stash uncommitted changes",
          code: `git rebase --autostash main`
        },
        {
          title: "Continue After Conflict",
          code: `# Resolve conflicts
git add .
git rebase --continue`
        },
        {
          title: "Abort Rebase",
          code: `git rebase --abort`
        }
      ]
    },
    {
      title: "Rebase vs Merge",
      description: "Understanding when to use rebase versus merge.",
      bulletPoints: [
        "Merge: Preserves history, creates merge commits, shows when branches were integrated",
        "Rebase: Linear history, cleaner, rewrites commit history",
        "Use merge for public/shared branches",
        "Use rebase for local feature branches before merging",
        "Never rebase commits that have been pushed and shared"
      ]
    }
  ],
  4: [
    {
      title: "Remote Concepts",
      description: "Remotes are references to other repositories. Common remotes include 'origin' (default) and 'upstream' (for forks).",
      examples: [
        {
          title: "View Remotes",
          code: `git remote -v`
        },
        {
          title: "Multiple Remotes",
          code: `# origin: your fork
# upstream: original repository
git remote add upstream https://github.com/original/repo.git`
        }
      ]
    },
    {
      title: "git remote - Manage Remotes",
      description: "Add, remove, rename, and configure remote repositories.",
      examples: [
        {
          title: "Add Remote",
          code: `git remote add origin https://github.com/user/repo.git`
        },
        {
          title: "Remove Remote",
          code: `git remote remove origin`
        },
        {
          title: "Rename Remote",
          code: `git remote rename old-name new-name`
        },
        {
          title: "Change Remote URL",
          code: `git remote set-url origin https://github.com/user/new-repo.git`
        },
        {
          title: "Show Remote Details",
          code: `git remote show origin`
        }
      ]
    },
    {
      title: "git fetch - Download Changes",
      description: "Downloads objects and refs from remote without merging.",
      examples: [
        {
          title: "Fetch All Remotes",
          code: `git fetch`
        },
        {
          title: "Fetch Specific Remote",
          code: `git fetch origin`
        },
        {
          title: "Fetch Specific Branch",
          code: `git fetch origin main`
        },
        {
          title: "Fetch with Refspecs",
          code: `git fetch origin main:local-main`
        },
        {
          title: "Fetch All Branches",
          code: `git fetch --all`
        },
        {
          title: "Fetch Tags",
          code: `git fetch --tags`
        },
        {
          title: "Prune Deleted Remote Branches",
          code: `git fetch --prune`
        }
      ]
    },
    {
      title: "git pull - Fetch and Merge",
      description: "Downloads changes and merges them into current branch.",
      examples: [
        {
          title: "Basic Pull",
          code: `git pull`
        },
        {
          title: "Pull with Merge",
          code: `git pull --no-rebase origin main`
        },
        {
          title: "Pull with Rebase",
          code: `git pull --rebase origin main`
        },
        {
          title: "Fast-forward Only",
          code: `git pull --ff-only`
        },
        {
          title: "Pull Specific Branch",
          code: `git pull origin feature-branch`
        }
      ]
    },
    {
      title: "git push - Upload Changes",
      description: "Uploads local commits to remote repository.",
      examples: [
        {
          title: "Push Current Branch",
          code: `git push`
        },
        {
          title: "Push Specific Branch",
          code: `git push origin feature-branch`
        },
        {
          title: "Push All Branches",
          code: `git push --all origin`
        },
        {
          title: "Push Tags",
          code: `git push --tags
# or specific tag
git push origin v1.0.0`
        },
        {
          title: "Force Push",
          description: "⚠️ Use with caution - overwrites remote history",
          code: `git push --force
# Safer option
git push --force-with-lease`
        },
        {
          title: "Set Upstream and Push",
          code: `git push -u origin feature-branch`
        },
        {
          title: "Push to Different Remote",
          code: `git push upstream main`
        }
      ]
    },
    {
      title: "Push Refspecs and Patterns",
      description: "Advanced push operations using refspecs.",
      examples: [
        {
          title: "Push with Refspec",
          code: `git push origin local-branch:remote-branch`
        },
        {
          title: "Delete Remote Branch",
          code: `git push origin --delete branch-name`
        },
        {
          title: "Push Matching Branches",
          code: `git push origin :`
        }
      ]
    }
  ]
};

