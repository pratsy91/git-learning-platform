export const phase1Lessons5to6 = {
  5: [
    {
      title: "git reset - Move HEAD",
      description: "Moves the current branch pointer to a different commit, with options for staging area and working directory.",
      examples: [
        {
          title: "Soft Reset",
          description: "Moves HEAD, keeps changes staged",
          code: `git reset --soft HEAD~1`
        },
        {
          title: "Mixed Reset (Default)",
          description: "Moves HEAD, unstages changes, keeps in working directory",
          code: `git reset HEAD~1
# or
git reset --mixed HEAD~1`
        },
        {
          title: "Hard Reset",
          description: "⚠️ Moves HEAD, discards all changes",
          code: `git reset --hard HEAD~1`
        },
        {
          title: "Reset to Specific Commit",
          code: `git reset --hard a1b2c3d`
        },
        {
          title: "Keep Reset",
          description: "Reset but keep uncommitted changes in working directory",
          code: `git reset --keep HEAD~1`
        },
        {
          title: "Merge Reset",
          description: "Reset during merge conflict",
          code: `git reset --merge`
        }
      ]
    },
    {
      title: "git revert - Undo Commits",
      description: "Creates new commits that undo changes from previous commits. Safe for shared history.",
      examples: [
        {
          title: "Revert Last Commit",
          code: `git revert HEAD`
        },
        {
          title: "Revert Specific Commit",
          code: `git revert a1b2c3d`
        },
        {
          title: "Revert Range",
          code: `git revert HEAD~3..HEAD`
        },
        {
          title: "Revert Merge Commit",
          code: `git revert -m 1 merge-commit-hash
# -m 1 specifies mainline parent`
        },
        {
          title: "Revert Without Committing",
          code: `git revert --no-commit HEAD`
        }
      ]
    },
    {
      title: "git stash - Temporarily Save Changes",
      description: "Saves uncommitted changes for later use without committing.",
      examples: [
        {
          title: "Save Stash",
          code: `git stash
# or with message
git stash save "Work in progress"`
        },
        {
          title: "List Stashes",
          code: `git stash list`
        },
        {
          title: "Apply Stash",
          description: "Keeps stash in list",
          code: `git stash apply
# or specific stash
git stash apply stash@{1}`
        },
        {
          title: "Pop Stash",
          description: "Applies and removes from list",
          code: `git stash pop
# or specific stash
git stash pop stash@{1}`
        },
        {
          title: "Drop Stash",
          code: `git stash drop stash@{1}`
        },
        {
          title: "Clear All Stashes",
          code: `git stash clear`
        },
        {
          title: "Create Branch from Stash",
          code: `git stash branch new-branch stash@{1}`
        },
        {
          title: "Stash Untracked Files",
          code: `git stash -u`
        },
        {
          title: "Stash with Message",
          code: `git stash push -m "Saving work"`
        }
      ]
    },
    {
      title: "git cherry-pick - Apply Specific Commits",
      description: "Applies changes from specific commits to current branch.",
      examples: [
        {
          title: "Cherry-pick Single Commit",
          code: `git cherry-pick a1b2c3d`
        },
        {
          title: "Cherry-pick Range",
          code: `git cherry-pick commit1..commit2
# Note: commit1 is NOT included
git cherry-pick commit1^..commit2
# Includes commit1`
        },
        {
          title: "Cherry-pick Without Committing",
          code: `git cherry-pick -n a1b2c3d
# or
git cherry-pick --no-commit a1b2c3d`
        },
        {
          title: "Continue After Conflict",
          code: `# Resolve conflicts
git add .
git cherry-pick --continue`
        },
        {
          title: "Abort Cherry-pick",
          code: `git cherry-pick --abort`
        }
      ]
    },
    {
      title: "git reflog - Reference Log",
      description: "Records every change to branch tips. Essential for recovery.",
      examples: [
        {
          title: "View Reflog",
          code: `git reflog`
        },
        {
          title: "View Specific Branch Reflog",
          code: `git reflog show branch-name`
        },
        {
          title: "Recover Lost Commit",
          code: `# Find commit in reflog
git reflog
# Recover it
git checkout a1b2c3d
git branch recovered-branch`
        },
        {
          title: "Expire Old Reflog Entries",
          code: `git reflog expire --expire=90.days.ago
git gc --prune=now`
        }
      ]
    },
    {
      title: "git bisect - Binary Search for Bugs",
      description: "Uses binary search to find the commit that introduced a bug.",
      examples: [
        {
          title: "Start Bisect",
          code: `git bisect start`
        },
        {
          title: "Mark Bad Commit",
          code: `git bisect bad
# or specific commit
git bisect bad a1b2c3d`
        },
        {
          title: "Mark Good Commit",
          code: `git bisect good e4f5g6h`
        },
        {
          title: "Automatic Bisect",
          code: `git bisect start
git bisect bad
git bisect good e4f5g6h
git bisect run test-script.sh`
        },
        {
          title: "Skip Commit",
          code: `git bisect skip`
        },
        {
          title: "Reset Bisect",
          code: `git bisect reset`
        }
      ]
    },
    {
      title: "git blame and git annotate",
      description: "Shows who last modified each line of a file.",
      examples: [
        {
          title: "Blame File",
          code: `git blame file.txt`
        },
        {
          title: "Blame Specific Lines",
          code: `git blame -L 10,20 file.txt`
        },
        {
          title: "Ignore Whitespace",
          code: `git blame -w file.txt`
        },
        {
          title: "Annotate (Alternative)",
          code: `git annotate file.txt`
        }
      ]
    },
    {
      title: "git grep - Search in Repository",
      description: "Searches for patterns in tracked files.",
      examples: [
        {
          title: "Basic Search",
          code: `git grep "search term"`
        },
        {
          title: "Case Insensitive",
          code: `git grep -i "search"`
        },
        {
          title: "Show Line Numbers",
          code: `git grep -n "search"`
        },
        {
          title: "Search in Specific Commit",
          code: `git grep "search" a1b2c3d`
        },
        {
          title: "Recursive Search",
          code: `git grep -r "search"`
        }
      ]
    },
    {
      title: "git clean - Remove Untracked Files",
      description: "Removes untracked files from working directory.",
      examples: [
        {
          title: "Dry Run",
          code: `git clean -n
# or
git clean --dry-run`
        },
        {
          title: "Remove Untracked Files",
          code: `git clean -f`
        },
        {
          title: "Remove Directories",
          code: `git clean -fd`
        },
        {
          title: "Interactive Mode",
          code: `git clean -i`
        },
        {
          title: "Remove Ignored Files",
          code: `git clean -fX`
        }
      ]
    },
    {
      title: "git archive - Create Archive",
      description: "Creates an archive of files from a named tree.",
      examples: [
        {
          title: "Create Tar Archive",
          code: `git archive --format=tar --output=repo.tar HEAD`
        },
        {
          title: "Create Zip Archive",
          code: `git archive --format=zip --output=repo.zip HEAD`
        },
        {
          title: "Archive Specific Directory",
          code: `git archive --output=src.zip HEAD src/`
        },
        {
          title: "Archive with Prefix",
          code: `git archive --prefix=repo-name/ --output=repo.tar HEAD`
        }
      ]
    }
  ],
  6: [
    {
      title: "git config - Configuration Management",
      description: "Git configuration can be set at system, global, or local (repository) level.",
      examples: [
        {
          title: "Set Global Config",
          code: `git config --global user.name "John Doe"
git config --global user.email "john@example.com"`
        },
        {
          title: "Set Local Config",
          code: `git config user.name "John Doe"
git config user.email "john@example.com"`
        },
        {
          title: "Set System Config",
          code: `git config --system core.editor vim`
        },
        {
          title: "View Config",
          code: `git config --list
# View specific
git config user.name`
        },
        {
          title: "Edit Config File",
          code: `git config --global --edit`
        },
        {
          title: "Unset Config",
          code: `git config --global --unset user.name`
        }
      ]
    },
    {
      title: "Core Settings",
      description: "Essential Git configuration options.",
      examples: [
        {
          title: "Set Default Editor",
          code: `git config --global core.editor "code --wait"
git config --global core.editor vim
git config --global core.editor "nano -w"`
        },
        {
          title: "Set Default Pager",
          code: `git config --global core.pager "less -R"
# Disable pager
git config --global core.pager ""`
        },
        {
          title: "Create Aliases",
          code: `git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"`
        },
        {
          title: "Use Aliases",
          code: `git st
git co feature-branch
git ci -m "Message"`
        },
        {
          title: "Line Ending Configuration",
          code: `# Windows
git config --global core.autocrlf true
# Linux/macOS
git config --global core.autocrlf input`
        }
      ]
    },
    {
      title: "Hooks - Pre-commit, Post-commit, Pre-push, etc.",
      description: "Git hooks are scripts that run automatically at certain points in the Git workflow.",
      examples: [
        {
          title: "Hook Locations",
          code: `# Local hooks (per repository)
.git/hooks/

# Global hooks (Git 2.9+)
git config --global core.hooksPath ~/.git-hooks`
        },
        {
          title: "Pre-commit Hook",
          description: "Runs before commit is created",
          code: `#!/bin/sh
# .git/hooks/pre-commit
# Example: Run linter
npm run lint
# Exit with non-zero to abort commit`
        },
        {
          title: "Post-commit Hook",
          description: "Runs after commit is created",
          code: `#!/bin/sh
# .git/hooks/post-commit
# Example: Send notification
echo "Commit created: $(git log -1 --pretty=format:'%s')"`
        },
        {
          title: "Pre-push Hook",
          description: "Runs before push",
          code: `#!/bin/sh
# .git/hooks/pre-push
# Example: Run tests
npm test`
        },
        {
          title: "Commit-msg Hook",
          description: "Validates commit message",
          code: `#!/bin/sh
# .git/hooks/commit-msg
commit_msg=$(cat $1)
if ! echo "$commit_msg" | grep -qE "^[A-Z].{10,}"; then
  echo "Commit message too short or doesn't start with capital"
  exit 1
fi`
        },
        {
          title: "Make Hook Executable",
          code: `chmod +x .git/hooks/pre-commit`
        },
        {
          title: "Available Hooks",
          bulletPoints: [
            "pre-commit: Before commit",
            "prepare-commit-msg: Before commit message editor",
            "commit-msg: Validate commit message",
            "post-commit: After commit",
            "pre-rebase: Before rebase",
            "post-rewrite: After rewrite (rebase, amend)",
            "pre-push: Before push",
            "post-receive: After receive on server"
          ]
        }
      ]
    },
    {
      title: "Custom Hooks and Scripting",
      description: "Create custom hooks for your workflow needs.",
      examples: [
        {
          title: "Example: Auto-format Code",
          code: `#!/bin/sh
# .git/hooks/pre-commit
# Format code before commit
npm run format
git add .`
        },
        {
          title: "Example: Check Branch Name",
          code: `#!/bin/sh
# .git/hooks/pre-push
branch=$(git symbolic-ref --short HEAD)
if [[ ! $branch =~ ^(feature|bugfix|hotfix)/ ]]; then
  echo "Branch name must start with feature/, bugfix/, or hotfix/"
  exit 1
fi`
        }
      ]
    }
  ]
};

