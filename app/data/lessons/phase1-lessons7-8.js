export const phase1Lessons7to8 = {
  7: [
    {
      title: "Submodule Setup and Management",
      description: "Submodules allow you to include one Git repository as a subdirectory of another.",
      examples: [
        {
          title: "Add Submodule",
          code: `git submodule add https://github.com/user/repo.git path/to/submodule`
        },
        {
          title: "Clone Repository with Submodules",
          code: `git clone --recurse-submodules https://github.com/user/repo.git
# Or after clone
git submodule update --init --recursive`
        },
        {
          title: "Update Submodules",
          code: `git submodule update --remote
# Update to latest on remote`
        },
        {
          title: "Initialize Submodules",
          code: `git submodule init`
        },
        {
          title: "Remove Submodule",
          code: `git submodule deinit path/to/submodule
git rm path/to/submodule
rm -rf .git/modules/path/to/submodule`
        },
        {
          title: "Submodule Status",
          code: `git submodule status`
        }
      ]
    },
    {
      title: "Subtree Merging",
      description: "Alternative to submodules - merges external repository into subdirectory.",
      examples: [
        {
          title: "Add Subtree",
          code: `git subtree add --prefix=vendor/library https://github.com/user/library.git main --squash`
        },
        {
          title: "Pull Subtree Updates",
          code: `git subtree pull --prefix=vendor/library https://github.com/user/library.git main --squash`
        },
        {
          title: "Push Subtree Changes",
          code: `git subtree push --prefix=vendor/library https://github.com/user/library.git main`
        }
      ]
    },
    {
      title: "Submodule vs Subtree Trade-offs",
      bulletPoints: [
        "Submodules: Separate repositories, requires extra commands, better for large dependencies",
        "Subtrees: Single repository, simpler workflow, history included in main repo",
        "Use submodules when: Dependency is large, you want to track specific versions",
        "Use subtrees when: You want simpler workflow, dependency is small, you need to modify dependency"
      ]
    }
  ],
  8: [
    {
      title: "Object Database - Blobs, Trees, Commits, Tags",
      description: "Git's object database stores all repository data as objects with SHA-1 hashes.",
      examples: [
        {
          title: "View Object Type",
          code: `git cat-file -t a1b2c3d`
        },
        {
          title: "View Object Content",
          code: `git cat-file -p a1b2c3d`
        },
        {
          title: "View Object Size",
          code: `git cat-file -s a1b2c3d`
        },
        {
          title: "Blob Object",
          description: "Stores file content",
          code: `# Create blob
echo "content" | git hash-object -w --stdin
# View blob
git cat-file -p <hash>`
        },
        {
          title: "Tree Object",
          description: "Stores directory structure",
          code: `# View tree
git ls-tree HEAD
# View specific tree
git ls-tree a1b2c3d`
        },
        {
          title: "Commit Object",
          description: "Contains tree hash, parent commits, author, message",
          code: `git cat-file -p HEAD`
        },
        {
          title: "Tag Object",
          description: "Annotated tags are objects",
          code: `git cat-file -p v1.0.0`
        }
      ]
    },
    {
      title: "Packfiles and Compression",
      description: "Git compresses objects into packfiles for efficiency.",
      examples: [
        {
          title: "Create Packfile",
          code: `git gc
# Garbage collection creates packfiles`
        },
        {
          title: "View Packfiles",
          code: `ls .git/objects/pack/`
        },
        {
          title: "Verify Packfile",
          code: `git verify-pack -v .git/objects/pack/pack-*.idx`
        },
        {
          title: "Manual Garbage Collection",
          code: `git gc --aggressive --prune=now`
        }
      ]
    },
    {
      title: "Refs - Heads, Tags, Remotes",
      description: "References are pointers to commits stored in .git/refs.",
      examples: [
        {
          title: "View Branch Ref",
          code: `cat .git/refs/heads/main
# Contains commit hash`
        },
        {
          title: "View Tag Ref",
          code: `cat .git/refs/tags/v1.0.0`
        },
        {
          title: "View Remote Ref",
          code: `cat .git/refs/remotes/origin/main`
        },
        {
          title: "Update Ref Manually",
          code: `echo "a1b2c3d" > .git/refs/heads/branch-name`
        },
        {
          title: "List All Refs",
          code: `git show-ref`
        }
      ]
    },
    {
      title: "Index Structure",
      description: "The index (staging area) is a binary file that tracks what will be in the next commit.",
      examples: [
        {
          title: "View Index",
          code: `git ls-files --stage`
        },
        {
          title: "Index File Location",
          code: `# Binary file at:
.git/index`
        },
        {
          title: "Update Index",
          code: `git update-index --add file.txt
git update-index --remove file.txt`
        },
        {
          title: "Assume Unchanged",
          code: `git update-index --assume-unchanged file.txt
# Tell Git to ignore changes`
        }
      ]
    },
    {
      title: "Worktree Operations",
      description: "Multiple working directories for the same repository.",
      examples: [
        {
          title: "Add Worktree",
          code: `git worktree add ../feature-branch feature-branch`
        },
        {
          title: "List Worktrees",
          code: `git worktree list`
        },
        {
          title: "Remove Worktree",
          code: `git worktree remove ../feature-branch
# Or
git worktree prune`
        },
        {
          title: "Move Worktree",
          code: `git worktree move ../old-path ../new-path`
        }
      ]
    }
  ]
};

