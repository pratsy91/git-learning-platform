export const phase19Content = {
  1: [
    {
      title: "Core Git Concepts - Quick Reference",
      description:
        "Essential Git concepts and commands for interviews.",
      examples: [
        {
          title: "Git Basics",
          description:
            "Fundamental Git commands form the foundation of version control. Understanding these commands is crucial for interviews as they demonstrate your ability to work with Git repositories.",
          code: `# Initialize repository
git init
# Theory: Creates a new Git repository in current directory.
# Initializes .git folder with all necessary Git metadata.
# Use when starting a new project from scratch.

# Clone repository
git clone <url>
# Theory: Creates a local copy of remote repository.
# Downloads entire history and sets up remote tracking.
# Most common way to get started with existing projects.

# Check status
git status
# Theory: Shows current state of working directory.
# Displays staged, modified, and untracked files.
# Essential for understanding what changes are pending.

# Add files
git add <file>
git add .  # All files
# Theory: Moves files from working directory to staging area.
# Staging allows you to prepare specific changes for commit.
# Staging area (index) is intermediate between work and repository.

# Commit
git commit -m "message"
git commit -am "message"  # Add and commit
# Theory: Creates a snapshot of staged changes.
# Commit is permanent record in repository history.
# -am flag stages modified files and commits in one step.

# View history
git log
git log --oneline
git log --graph --oneline --all
# Theory: Displays commit history.
# Shows who, what, when for each commit.
# --oneline: Compact view, --graph: Visual branch structure, --all: All branches`,
        },
        {
          title: "Common Interview Questions",
          description:
            "These fundamental questions test your understanding of Git's core concepts. Be prepared to explain not just what things are, but why they exist and how they work together.",
          code: `# Q: What is Git?
A: Distributed version control system for tracking changes
Theory: Git is a distributed VCS, meaning every developer has full repository
history locally. This enables offline work and faster operations. Unlike
centralized systems, there's no single point of failure.

# Q: Difference between Git and GitHub?
A: Git is the tool, GitHub is the hosting service
Theory: Git is the version control software you install locally. GitHub is
a cloud-based platform that hosts Git repositories and adds collaboration
features like pull requests, issues, and web interface.

# Q: What is a commit?
A: Snapshot of repository at a point in time
Theory: A commit is a complete snapshot of all files at that moment, not
just the changes. Git stores the full state, making it efficient to switch
between versions. Each commit has unique SHA-1 hash identifier.

# Q: What is staging area?
A: Intermediate area between working directory and repository
Theory: Staging area (index) allows selective commits. You can stage only
specific files or parts of files. This enables atomic commits - grouping
related changes together before committing.`,
        },
        {
          title: "Key Concepts",
          description:
            "Understanding Git's three-tree architecture is fundamental. These concepts explain how Git organizes and tracks changes through different states.",
          code: `# Working Directory
# Files you're currently working on
Theory: Your actual project files where you make edits. Changes here are
not yet tracked by Git until you stage them. This is your "sandbox" where
you can experiment freely.

# Staging Area (Index)
# Files ready to be committed
Theory: Intermediate buffer between working directory and repository.
Staging allows you to curate exactly what goes into next commit. You can
stage partial files using git add -p. The index is stored in .git/index.

# Repository
# Committed snapshots
Theory: Permanent storage of all commits. Located in .git/objects directory.
Once committed, changes are permanently recorded (though can be rewritten
with care). Repository contains complete history of project.

# HEAD
# Pointer to current branch/commit
Theory: HEAD is a reference pointing to current branch, which points to
latest commit. When you checkout a branch, HEAD moves. Detached HEAD means
HEAD points directly to commit, not a branch.`,
        },
      ],
    },
    {
      title: "Branching and Merging - Quick Reference",
      description:
        "Essential branching and merging commands and concepts.",
      examples: [
        {
          title: "Branch Commands",
          description:
            "Branches are lightweight pointers to commits. They enable parallel development and experimentation without affecting main codebase. Understanding branching is critical for collaborative workflows.",
          code: `# List branches
git branch
git branch -a  # All branches
Theory: Lists all local branches. Current branch marked with *.
-a shows both local and remote branches. Branches are just pointers to
commits, making them very lightweight to create.

# Create branch
git branch <name>
git checkout -b <name>  # Create and switch
Theory: Creates new branch pointing to current commit. Branch is just a
reference, so creation is instant. checkout -b combines creation and
switching in one command for convenience.

# Switch branch
git checkout <name>
git switch <name>
Theory: Updates working directory to match branch's commit. Git changes
files to match that branch's state. switch is newer, clearer command
specifically for switching branches.

# Delete branch
git branch -d <name>  # Safe delete
git branch -D <name>  # Force delete
Theory: -d only deletes if branch is fully merged (safe). -D forces
deletion even if unmerged. Deleting branch doesn't delete commits, just
the pointer. Commits remain in reflog for recovery.`,
        },
        {
          title: "Merge Commands",
          description:
            "Merging combines changes from different branches. Understanding merge types and when to use each is important for maintaining clean project history and resolving conflicts.",
          code: `# Merge branch
git merge <branch>
Theory: Combines changes from specified branch into current branch.
Creates merge commit if branches diverged. Preserves history of both
branches showing they were merged together.

# Merge types:
git merge --no-ff  # Always create merge commit
git merge --squash  # Squash all commits
git merge --ff-only  # Fast-forward only
Theory: --no-ff forces merge commit even if fast-forward possible. Useful
for preserving branch history. --squash combines all commits into one,
losing individual commit history. --ff-only fails if fast-forward not
possible, ensuring linear history.

# Abort merge
git merge --abort
Theory: Cancels merge operation if conflicts occur. Returns repository to
state before merge started. Use when merge becomes too complex or you
want to try different approach.`,
        },
        {
          title: "Rebase Commands",
          description:
            "Rebase rewrites commit history by replaying commits on top of another branch. It creates linear history but rewrites commits, which can be dangerous on shared branches.",
          code: `# Rebase current branch
git rebase <branch>
Theory: Takes commits from current branch and replays them on top of
specified branch. Creates new commits with different hashes. Results in
linear history without merge commits. Never rebase shared/public branches.

# Interactive rebase
git rebase -i HEAD~3
Theory: Allows editing, reordering, squashing, or dropping commits.
Opens editor with list of commits. Useful for cleaning up commit history
before pushing. Can rewrite commit messages or combine commits.

# Abort rebase
git rebase --abort
Theory: Cancels rebase operation, returns to state before rebase started.
Use when rebase becomes too complex or conflicts are difficult to resolve.

# Continue rebase
git rebase --continue
Theory: After resolving conflicts during rebase, continue the process.
Git applies next commit in sequence. Repeat until all commits replayed.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "These questions test your understanding of Git's merging mechanisms. Interviewers want to see you understand not just the commands, but the implications and best practices.",
          code: `# Q: Difference between merge and rebase?
A: Merge creates merge commit, rebase replays commits
Theory: Merge preserves both branch histories and creates merge commit
showing branches came together. Rebase rewrites history, making it appear
as if commits were made on top of target branch. Merge preserves truth,
rebase creates cleaner history.

# Q: When to use merge vs rebase?
A: Merge for shared branches, rebase for feature branches
Theory: Always merge public/shared branches to avoid rewriting others'
history. Rebase is safe for local feature branches before merging. Golden
rule: Never rebase commits that have been pushed and others might have
based work on.

# Q: What is fast-forward merge?
A: When branch pointer moves forward without merge commit
Theory: Occurs when target branch hasn't diverged. Git simply moves
branch pointer forward to include new commits. No merge commit needed
because history is linear. Can be prevented with --no-ff to always
create merge commit.

# Q: What is conflict?
A: When same lines changed in both branches
Theory: Git cannot automatically determine which version to keep when
same lines modified differently. Conflict markers show both versions.
Developer must manually resolve by choosing correct version or combining
both. Conflicts indicate need for communication between developers.`,
        },
      ],
    },
    {
      title: "Remote Operations - Quick Reference",
      description:
        "Essential remote repository operations.",
      examples: [
        {
          title: "Remote Commands",
          description:
            "Remote operations connect your local repository with remote repositories (like GitHub). Understanding fetch vs pull and when to use force push is crucial for safe collaboration.",
          code: `# List remotes
git remote -v
Theory: Shows configured remote repositories. -v shows both name and URL.
"origin" is default name for cloned repository. Remotes are stored in
.git/config file.

# Add remote
git remote add <name> <url>
Theory: Registers remote repository with local repo. Allows pushing and
pulling from that location. Can have multiple remotes (origin, upstream,
etc.) for different collaboration patterns.

# Remove remote
git remote remove <name>
Theory: Unregisters remote from local repository. Doesn't delete remote
repository itself, just removes reference. Useful when remote URL changes
or remote no longer needed.

# Fetch
git fetch <remote>
git fetch --all
Theory: Downloads commits and refs from remote without merging. Updates
remote-tracking branches (origin/main). Safe operation that doesn't
modify your working directory. Use to see what others have done.

# Pull
git pull <remote> <branch>
git pull --rebase
Theory: Combines fetch and merge in one command. Downloads and merges
changes into current branch. --rebase option replays local commits on top
of fetched commits instead of merging. Pull is fetch + merge.

# Push
git push <remote> <branch>
git push -u origin main  # Set upstream
git push --force  # ⚠️ Dangerous
Theory: Uploads local commits to remote repository. -u sets upstream
tracking so future pulls/pushes know which branch. --force overwrites
remote history - only use when absolutely necessary and coordinate with
team. Force push rewrites remote history.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Remote operations are fundamental to collaboration. These questions test your understanding of how local and remote repositories interact.",
          code: `# Q: Difference between fetch and pull?
A: Fetch downloads, pull downloads and merges
Theory: Fetch is safe, read-only operation that updates your knowledge
of remote state. Pull is fetch followed by merge, which modifies your
working directory. Use fetch when you want to review changes before
merging. Pull when you're ready to integrate immediately.

# Q: What is upstream branch?
A: Remote branch that local branch tracks
Theory: Upstream is the remote branch your local branch is connected to.
Set with -u flag or git branch --set-upstream. Git uses this to know
which remote branch to push to or pull from. Simplifies commands like
git pull without specifying remote/branch.

# Q: When to use force push?
A: Only when rewriting history, coordinate with team
Theory: Force push overwrites remote branch with your local version.
Necessary after rebase, amend, or history rewrite. Extremely dangerous
on shared branches - can destroy others' work. Always coordinate with
team and ensure no one else is working on that branch.

# Q: What is origin?
A: Default name for remote repository
Theory: "origin" is conventional name for primary remote repository.
Created automatically when you clone. Not special - just a name. You can
rename it or have multiple remotes. It's the default remote Git uses
when you don't specify one.`,
        },
      ],
    },
    {
      title: "Git Interview Scenarios",
      description:
        "Common Git scenarios asked in interviews.",
      examples: [
        {
          title: "Scenario 1: Undo Last Commit",
          description:
            "Undoing commits is a common need. Different reset modes serve different purposes. Understanding the three reset modes is crucial for safe history manipulation.",
          code: `# Keep changes:
git reset --soft HEAD~1
Theory: Moves HEAD back one commit but keeps changes staged. Useful when
you want to modify commit message or add more changes to same commit.
Changes remain in staging area ready to recommit. Safe operation.

# Discard changes:
git reset --hard HEAD~1
Theory: Moves HEAD back and discards all changes. Destructive operation
that permanently loses uncommitted work. Use with extreme caution.
Cannot recover discarded changes easily. Only use when absolutely sure.

# Just update message:
git commit --amend -m "new message"
Theory: Modifies the most recent commit. Changes commit message or adds
forgotten files. Creates new commit with different hash. If already
pushed, requires force push. Safe for local commits, dangerous if shared.`,
        },
        {
          title: "Scenario 2: Recover Deleted Branch",
          description:
            "Git rarely loses data. The reflog keeps track of all HEAD movements, making recovery possible even after branch deletion. This demonstrates Git's safety mechanisms.",
          code: `# Find in reflog:
git reflog
Theory: Reflog records every movement of HEAD and branch references.
Shows history of all operations (checkout, commit, merge, etc.). Entries
include commit hash, action, and timestamp. Reflog expires after 90 days
by default but can be configured.

# Recover:
git checkout -b <branch> <commit-hash>
Theory: Creates new branch pointing to commit found in reflog. Since
commits aren't deleted when branch is deleted (only the pointer is),
you can recreate branch from any commit hash. This is why Git is so
forgiving - commits persist even when branches are gone.`,
        },
        {
          title: "Scenario 3: Stash Changes",
          description:
            "Stashing temporarily saves uncommitted changes so you can switch branches or pull updates. It's like a clipboard for your working directory, essential for context switching.",
          code: `# Stash:
git stash
git stash save "message"
Theory: Saves current working directory and staging area changes to
temporary storage. Returns working directory to clean state (matching
HEAD). Stash is stored as commit-like object but not part of branch
history. Useful when you need to switch branches with uncommitted work.

# List stashes:
git stash list
Theory: Shows all stashed changes with index numbers. Stashes are stored
in stack (LIFO - Last In First Out). Each stash has unique identifier.
Can have multiple stashes for different sets of changes.

# Apply stash:
git stash apply
git stash pop  # Apply and remove
Theory: apply restores stashed changes but keeps stash in list. pop
applies and removes stash from list. If conflicts occur, resolve them
manually. Stash can be applied to any branch, not just the one it was
created on.

# Drop stash:
git stash drop
Theory: Permanently deletes stash without applying. Use when stash is no
longer needed. Can specify stash index: git stash drop stash@{0}.`,
        },
        {
          title: "Scenario 4: Cherry-pick Commit",
          description:
            "Cherry-picking applies specific commits from one branch to another. Useful for hotfixes or selectively bringing changes. Creates new commits with different hashes.",
          code: `# Apply specific commit:
git cherry-pick <commit-hash>
Theory: Takes changes from specified commit and applies them to current
branch. Creates new commit with same changes but different hash. Useful
for applying bug fixes to multiple branches. Preserves commit message
unless you modify it.

# Multiple commits:
git cherry-pick <hash1> <hash2>
Theory: Applies multiple commits in sequence. Order matters - commits
applied in order specified. Each creates new commit. If conflicts occur,
resolve and continue with git cherry-pick --continue.

# Range:
git cherry-pick <hash1>..<hash2>
Theory: Applies all commits between hash1 and hash2 (exclusive of hash1,
inclusive of hash2). Useful for applying series of related commits.
Maintains commit order and creates new commits for each.`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Repository Management - Quick Reference",
      description:
        "Essential GitHub repository concepts for interviews.",
      examples: [
        {
          title: "Repository Concepts",
          description:
            "Repositories are the fundamental unit of organization on GitHub. Understanding repository structure and components is essential for effective collaboration and project management.",
          code: `# Repository types:
- Public: Visible to everyone
- Private: Only collaborators
Theory: Public repositories are open source by default - anyone can view,
fork, and contribute. Private repositories restrict access to authorized
collaborators only. Visibility affects discoverability, contribution
patterns, and security considerations.

# Repository components:
- Code
- Issues
- Pull requests
- Wiki
- Releases
- Actions
- Settings
Theory: Repository is more than just code. Issues track bugs and features,
PRs enable code review, Wiki provides documentation, Releases package
versions, Actions automate workflows, Settings control access and
behavior. All components work together to support project lifecycle.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Forking is a key open source contribution mechanism. Understanding the fork workflow demonstrates your ability to contribute to projects you don't have direct write access to.",
          code: `# Q: What is a fork?
A: Personal copy of someone else's repository
Theory: Fork creates your own copy of repository on GitHub. You have full
control over your fork. Original repository is called "upstream". Forking
enables contributing to projects without write access. Maintains connection
to original for syncing updates.

# Q: Fork vs Clone?
A: Fork creates copy on GitHub, clone downloads locally
Theory: Fork is GitHub operation creating remote copy. Clone is Git
operation downloading repository to your machine. You can clone any
repository (if you have access), but fork is specifically for creating
your own copy to contribute back via pull requests.

# Q: What is upstream?
A: Original repository you forked from
Theory: Upstream is the original repository your fork came from. You add
it as remote to sync changes. When upstream gets updates, you fetch and
merge them into your fork to stay current. Essential for long-term
contributions to active projects.

# Q: How to sync fork?
A: Fetch from upstream, merge to your fork
Theory: Add upstream as remote, fetch latest changes, merge into your
fork's main branch. Keeps your fork updated with original project. Can
automate with GitHub Actions. Important to sync before creating new PRs
to avoid conflicts.`,
        },
        {
          title: "Repository Operations",
          description:
            "Basic repository operations form the foundation of working with GitHub. Each operation serves specific purposes in the development workflow.",
          code: `# Create repository:
# Via UI or API
Theory: Can create through GitHub web interface or REST API. Choose
visibility, add description, initialize with README/license/.gitignore.
Repository is empty container ready for code. Creation is instant but
requires proper configuration for effective use.

# Clone:
git clone https://github.com/owner/repo.git
Theory: Downloads entire repository including full history to local
machine. Sets up remote tracking automatically. Creates working directory
ready for development. Clone is one-time operation - subsequent updates
use pull/fetch.

# Fork:
# Click Fork button on GitHub
Theory: Creates your personal copy of repository on GitHub. Maintains
connection to original. You can modify your fork freely. Changes in your
fork don't affect original. Use fork to contribute via pull requests when
you don't have write access.

# Archive:
# Settings > Archive repository
Theory: Marks repository as read-only. Prevents new issues, PRs, and
commits. Useful for completed projects or deprecated code. Archive
preserves all content but indicates project is no longer active. Can be
unarchived if needed.`,
        },
      ],
    },
    {
      title: "Pull Requests - Quick Reference",
      description:
        "Essential pull request concepts for interviews.",
      examples: [
        {
          title: "PR Concepts",
          description:
            "Pull requests are GitHub's code review mechanism. They enable discussion, review, and controlled integration of changes. Understanding PR lifecycle and merge options is crucial for collaboration.",
          code: `# Pull request:
# Propose changes to repository
Theory: PR is request to merge changes from one branch into another.
Enables code review before merging. PRs are discussion forums where team
can review, comment, and approve changes. They provide visibility into
what's being changed and why.

# PR states:
- Open
- Closed
- Merged
- Draft
Theory: Open PRs are active and ready for review. Closed PRs were
rejected or abandoned. Merged PRs were successfully integrated. Draft PRs
are work-in-progress, not ready for review. States help track PR
lifecycle and team workflow.

# Merge options:
- Merge commit
- Squash and merge
- Rebase and merge
Theory: Merge commit preserves branch history with merge commit showing
branches came together. Squash combines all PR commits into one commit,
cleaner history but loses individual commits. Rebase creates linear
history by replaying commits, cleanest but rewrites history. Choose based
on team preference and history requirements.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Pull requests are central to GitHub workflows. These questions test your understanding of the review process and quality gates.",
          code: `# Q: What is pull request?
A: Request to merge changes into repository
Theory: PR is formal request to integrate changes. It's not just the
merge - it's entire process including discussion, review, and approval.
PRs enable asynchronous code review and maintain code quality through
peer review before changes enter main codebase.

# Q: PR vs Merge?
A: PR is review process, merge is the action
Theory: PR is the workflow mechanism - the request, discussion, and review
process. Merge is the final action that integrates changes. You can merge
without PR (direct push) but lose review benefits. PR ensures quality
through mandatory review process.

# Q: What is code review?
A: Process of reviewing code before merging
Theory: Code review is examination of code changes by peers. Reviewers
check correctness, style, tests, documentation, and design. Catches bugs
early, shares knowledge, maintains standards. Essential for quality and
team learning. Can be blocking (require approval) or advisory.

# Q: What are status checks?
A: Automated checks that must pass before merge
Theory: Status checks are automated validations (tests, linting, builds)
that run on PRs. They must pass before merge can occur. Enforced through
branch protection rules. Prevents broken code from entering repository.
Common checks: CI tests, code quality, security scans.`,
        },
        {
          title: "PR Workflow",
          description:
            "The PR workflow is a structured process ensuring code quality through review. Understanding each step helps you contribute effectively and maintain project standards.",
          code: `# Create PR:
1. Create branch
2. Make changes
3. Push branch
4. Create PR on GitHub
5. Request reviewers
6. Address feedback
7. Merge when approved
Theory: Standard PR workflow ensures quality through structured review.
Branch isolation allows independent development. Pushing makes changes
visible. PR creation starts review process. Reviewers provide feedback.
Iteration improves code quality. Final merge integrates approved changes.
This process catches bugs, shares knowledge, and maintains standards.`,
        },
      ],
    },
    {
      title: "Issues and Project Management - Quick Reference",
      description:
        "Essential issue and project management concepts.",
      examples: [
        {
          title: "Issue Concepts",
          description:
            "Issues are GitHub's project management and bug tracking system. They organize work, track progress, and facilitate communication about project needs.",
          code: `# Issue types:
- Bug
- Feature request
- Question
- Documentation
Theory: Issues categorize different types of work. Bugs track problems to
fix. Feature requests propose new functionality. Questions seek help or
clarification. Documentation issues track docs improvements. Categorization
helps prioritize and assign work appropriately.

# Issue states:
- Open
- Closed
- Locked
Theory: Open issues are active and need attention. Closed issues are
resolved or no longer relevant. Locked issues prevent further comments
(used for resolved issues or moderation). State management helps track
project progress and focus effort on active work.

# Issue linking:
- Link to PRs
- Link to commits
- Link to other issues
Theory: Linking creates connections between related work. PRs can
automatically close issues using keywords (Closes #123). Commits can
reference issues. Issues can reference each other for dependencies.
Linking provides traceability and context for changes.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Issues are fundamental to project management on GitHub. These questions test your understanding of how issues organize and track work.",
          code: `# Q: What are GitHub Issues?
A: Bug tracking and feature request system
Theory: Issues are GitHub's built-in project management tool. They track
bugs, features, questions, and tasks. Issues provide discussion forum,
assignment, labels, and milestones. They're central to organizing work
and communicating about project needs. More than just bug tracker -
complete project management system.

# Q: How to link issue to PR?
A: Use keywords: Closes #123, Fixes #123
Theory: Special keywords in PR description automatically link and close
issues. "Closes", "Fixes", "Resolves" all work. GitHub recognizes these
keywords and creates link. When PR merges, linked issues automatically
close. Provides traceability from problem to solution.

# Q: What are labels?
A: Categorization system for issues/PRs
Theory: Labels are tags for categorizing and filtering issues/PRs. Can
create custom labels (bug, enhancement, priority:high). Labels enable
filtering, searching, and automation. Help organize large numbers of
issues. Can be used in automation rules and workflows.

# Q: What are milestones?
A: Group of issues for specific goal
Theory: Milestones group related issues together for tracking progress
toward specific goal (like release or feature). Show completion percentage
based on closed issues. Help plan and track releases. Link issues to
milestones to organize work by target or deadline.`,
        },
        {
          title: "Project Management",
          description:
            "GitHub provides multiple tools for project management. Understanding how to use projects, milestones, and labels effectively helps organize complex work.",
          code: `# Projects:
- Kanban boards
- Roadmaps
- Task tracking
Theory: Projects provide visual organization of work. Kanban boards
show work flow through columns. Roadmaps show timeline view. Both help
track progress and visualize work. Projects can span multiple
repositories. Useful for coordinating larger initiatives across teams.

# Milestones:
- Group issues
- Track progress
- Set deadlines
Theory: Milestones organize issues around specific goals (releases,
features, sprints). Show completion percentage automatically. Help plan
work and track progress toward deadlines. Link issues to milestones to
see what's needed for completion. Essential for release planning.

# Labels:
- Categorize
- Filter
- Organize
Theory: Labels are flexible tagging system. Create custom labels for your
workflow (priority, type, component). Use labels to filter and search.
Enable automation based on labels. Help quickly identify issue/PR type and
priority. Essential for managing large numbers of items.`,
        },
      ],
    },
    {
      title: "GitHub Interview Scenarios",
      description:
        "Common GitHub scenarios in interviews.",
      examples: [
        {
          title: "Scenario 1: Resolve Merge Conflict in PR",
          description:
            "Merge conflicts in PRs are common in collaborative environments. This scenario tests your ability to resolve conflicts while maintaining code quality.",
          code: `# Steps:
1. Pull latest from main
2. Merge or rebase
3. Resolve conflicts
4. Test changes
5. Push updates
6. PR updates automatically
Theory: Conflicts occur when main branch has changes that conflict with
your PR. First, update your branch with latest main. Then merge or rebase
to bring in changes. Git marks conflicts for manual resolution. After
resolving, test to ensure everything works. Push updates PR automatically.
This process ensures your PR works with latest codebase.`,
        },
        {
          title: "Scenario 2: Review Process",
          description:
            "Code review is a quality gate. Understanding review states and requirements demonstrates your knowledge of collaborative development practices.",
          code: `# Review states:
- Approve: Ready to merge
- Request changes: Needs fixes
- Comment: General feedback
Theory: Approve indicates code is acceptable and ready to merge. Request
changes blocks merge until issues addressed. Comment provides feedback
without blocking. Review states communicate reviewer's assessment clearly.
Multiple reviewers can provide different states - all must approve for
merge if required.

# Review requirements:
- Minimum approvals
- Code owner approval
- Status checks must pass
Theory: Branch protection can require minimum number of approvals before
merge. Code owners (defined in CODEOWNERS file) must approve changes to
their code areas. Status checks (CI, tests) must pass. These requirements
ensure quality and prevent broken code from entering repository. All
requirements must be met simultaneously.`,
        },
        {
          title: "Scenario 3: Hotfix Process",
          description:
            "Hotfixes are urgent production fixes that bypass normal development flow. This scenario tests your understanding of emergency procedures while maintaining quality.",
          code: `# Steps:
1. Create hotfix branch from main
2. Fix the bug
3. Test thoroughly
4. Create PR
5. Get approval
6. Merge to main
7. Deploy immediately
8. Merge back to develop
Theory: Hotfixes address critical production issues. Start from main
(production code) not develop. Fix must be minimal and focused. Testing
is crucial even under time pressure. PR still required for review but
process is expedited. After merging to main, deploy immediately to fix
production. Then merge back to develop so fix is included in future
releases. This maintains codebase consistency.`,
        },
      ],
    },
  ],
  3: [
    {
      title: "GitHub Actions Concepts - Quick Reference",
      description:
        "Essential GitHub Actions concepts for interviews.",
      examples: [
        {
          title: "Workflow Basics",
          description:
            "GitHub Actions workflows automate software development processes. Understanding workflow structure is essential for CI/CD implementation.",
          code: `# Workflow file:
.github/workflows/ci.yml
Theory: Workflows are YAML files defining automated processes. Must be in
.github/workflows/ directory. File extension can be .yml or .yaml. Multiple
workflows can exist in same repository. Each workflow is independent but
can trigger others. Workflows are version controlled like code.

# Basic structure:
name: CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm test
Theory: name identifies workflow in UI. on defines trigger events - this
triggers on any push. jobs contain work to be done. runs-on specifies
runner OS. steps are sequential tasks. uses runs an action (reusable
component). run executes shell command. This structure enables automation
of any development task.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "GitHub Actions terminology is fundamental. These questions test your understanding of the CI/CD platform's architecture and components.",
          code: `# Q: What is GitHub Actions?
A: CI/CD platform integrated with GitHub
Theory: GitHub Actions is continuous integration and deployment platform
built into GitHub. It automates software workflows directly in repository.
Supports any language and can automate testing, building, deploying, and
more. Integrated with GitHub's features like issues, PRs, and releases.

# Q: What is a workflow?
A: Automated process defined in YAML
Theory: Workflow is complete automated process defined in YAML file.
Contains jobs, steps, and configuration. Workflows are triggered by
events (push, PR, schedule, etc.). Multiple workflows can run
simultaneously. Workflows are version controlled and can be tested like
code.

# Q: What is a job?
A: Set of steps that run on same runner
Theory: Job is collection of steps that execute on same runner (VM).
Jobs run in parallel by default. Can define dependencies between jobs
using needs. Each job runs in fresh environment. Jobs can have different
runners, environments, and permissions.

# Q: What is a step?
A: Individual task in a job
Theory: Step is single task within job. Steps run sequentially in order
defined. Can be action (uses) or shell command (run). Steps share
environment and can pass data between them. Steps can have conditions
(if) to run conditionally.

# Q: What is a runner?
A: Server that executes jobs
Theory: Runner is server (VM) that executes workflow jobs. GitHub provides
hosted runners (Ubuntu, Windows, macOS) or you can use self-hosted
runners. Runner provides isolated environment for job execution. Each job
runs on fresh runner instance.`,
        },
        {
          title: "Workflow Triggers",
          description:
            "Workflows are triggered by events. Understanding different trigger types helps you design workflows that run at appropriate times.",
          code: `# Common triggers:
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  schedule:
    - cron: '0 0 * * *'
  workflow_dispatch:  # Manual
Theory: push triggers on code pushes to specified branches. Most common
for CI workflows. pull_request triggers on PR events (opened, updated,
etc.). Essential for PR validation. schedule uses cron syntax for
periodic execution (daily builds, cleanup tasks). workflow_dispatch
allows manual triggering from GitHub UI. Can combine multiple triggers
for flexible automation.`,
        },
        {
          title: "Key Concepts",
          description:
            "Understanding these core concepts helps you design effective workflows and troubleshoot issues.",
          code: `# Events:
# Things that trigger workflows
Theory: Events are activities that happen in repository (push, PR, issue
created, etc.). Workflows listen for specific events. Event payload
contains information about what happened. Can filter events by branch,
path, or other criteria. Events are the starting point of all workflows.

# Jobs:
# Run in parallel by default
Theory: Jobs are independent units of work. They run simultaneously unless
dependencies specified. Each job gets fresh runner. Jobs can share data
via artifacts or outputs. Parallel execution speeds up workflows. Use
needs to create job dependencies when order matters.

# Steps:
# Run sequentially
Theory: Steps within job execute one after another. Each step can use
output from previous steps. Steps share same environment (files, env vars).
If step fails, job fails (unless continue-on-error set). Sequential
execution ensures proper ordering of operations.

# Actions:
# Reusable units of work
Theory: Actions are reusable components that encapsulate common tasks.
Can be JavaScript, Docker, or composite actions. Actions from marketplace
or custom actions. Using actions reduces duplication and standardizes
processes. Actions can have inputs and outputs for flexibility.

# Secrets:
# Encrypted variables
Theory: Secrets are encrypted environment variables for sensitive data
(API keys, passwords, tokens). Never exposed in logs. Scoped to
repository, organization, or environment. Access controlled through
permissions. Essential for secure automation.`,
        },
      ],
    },
    {
      title: "Common Workflow Patterns - Quick Reference",
      description:
        "Common GitHub Actions patterns for interviews.",
      examples: [
        {
          title: "CI Pattern",
          description:
            "Continuous Integration automatically tests code changes. This pattern ensures code quality before merging.",
          code: `# Continuous Integration:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm test
Theory: CI runs automated tests on every change. checkout gets code.
setup-node configures Node.js environment. install gets dependencies.
test runs test suite. If tests pass, code is likely safe to merge. CI
catches bugs early before they reach production. Essential for maintaining
code quality at scale.`,
        },
        {
          title: "CD Pattern",
          description:
            "Continuous Deployment automatically deploys code after successful tests. This pattern enables rapid, reliable releases.",
          code: `# Continuous Deployment:
jobs:
  deploy:
    needs: test
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        run: ./deploy.sh
Theory: CD automates deployment after CI passes. needs ensures tests pass
before deployment. environment provides protection rules (approvals,
secrets). Deploy step runs deployment script. This pattern enables
automated releases reducing manual work and human error. Environment
protection adds safety gates for production deployments.`,
        },
        {
          title: "Matrix Build",
          description:
            "Matrix strategy runs jobs with multiple configurations simultaneously. Essential for testing across different environments and versions.",
          code: `# Test on multiple versions:
strategy:
  matrix:
    node-version: [14, 16, 18]
    os: [ubuntu-latest, windows-latest]
runs-on: $\{{ matrix.os }}
steps:
  - uses: actions/setup-node@v3
    with:
      node-version: $\{{ matrix.node-version }}
Theory: Matrix creates job for each combination of variables. This runs
6 jobs (3 node versions × 2 OSes). Each job tests same code on different
configuration. Matrix variables accessible via matrix context. Enables
comprehensive testing across platforms/versions. All matrix jobs must pass
for workflow to succeed (unless allow-failure specified).`,
        },
        {
          title: "Common Interview Questions",
          description:
            "CI/CD concepts are fundamental to modern development. These questions test your understanding of automation practices.",
          code: `# Q: What is CI/CD?
A: Continuous Integration/Continuous Deployment
Theory: CI automatically tests code changes to catch bugs early. CD
automatically deploys tested code to production. Together they enable rapid,
reliable software delivery. CI ensures quality, CD enables speed. Both
reduce manual work and human error. Essential for agile development.

# Q: What is matrix strategy?
A: Run job with multiple configurations
Theory: Matrix runs same job with different variable combinations. Tests
code across multiple versions, platforms, or configurations
simultaneously. Creates Cartesian product of matrix variables. Enables
comprehensive testing without writing separate jobs. All matrix jobs run
in parallel for efficiency.

# Q: What are artifacts?
A: Files produced by workflow
Theory: Artifacts are files created during workflow execution (build
outputs, test reports, logs). Can be uploaded and downloaded between
jobs. Persist after workflow completes (with retention period). Enable
sharing data between jobs or downloading build outputs. Essential for
multi-job workflows.

# Q: What is caching?
A: Store dependencies to speed up builds
Theory: Caching stores dependencies (node_modules, packages) between
workflow runs. Subsequent runs use cached dependencies instead of
downloading. Dramatically speeds up workflows. Cache keyed by dependency
file hash - invalidates when dependencies change. Reduces build time and
GitHub Actions minutes usage.`,
        },
      ],
    },
    {
      title: "Actions Troubleshooting - Quick Reference",
      description:
        "Common troubleshooting scenarios for Actions.",
      examples: [
        {
          title: "Debug Workflows",
          description:
            "Debugging workflows requires understanding logs and common failure modes. This knowledge helps troubleshoot CI/CD issues quickly.",
          code: `# Enable debug logging:
# Add secrets:
ACTIONS_STEP_DEBUG: true
ACTIONS_RUNNER_DEBUG: true
Theory: Debug secrets enable verbose logging. ACTIONS_STEP_DEBUG shows
detailed step execution. ACTIONS_RUNNER_DEBUG shows runner-level details.
Useful for troubleshooting complex issues. Adds significant log output.
Remove after debugging to reduce log noise.

# View logs:
# Repository > Actions > Workflow run
Theory: Workflow logs show execution details. Expand steps to see output.
Logs show commands, output, errors, and timing. Can download logs for
offline analysis. Logs are searchable. Understanding log structure helps
identify issues quickly.

# Common issues:
- Permission errors
- Path errors
- Secret errors
- Timeout errors
Theory: Permission errors occur when workflow lacks required permissions.
Fix by adding permissions block. Path errors from incorrect file paths -
use absolute paths or check working-directory. Secret errors from missing
or incorrectly named secrets. Timeout errors when jobs exceed time limit -
increase timeout-minutes. Most issues are configuration problems.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Troubleshooting and workflow design questions test your practical knowledge of GitHub Actions.",
          code: `# Q: How to debug failed workflow?
A: Check logs, enable debug mode, verify secrets
Theory: Start by examining workflow logs for error messages. Enable debug
logging for more details. Verify all secrets are set correctly. Check
permissions are sufficient. Verify paths and file existence. Test
commands locally if possible. Most issues are visible in logs with
debugging enabled.

# Q: How to handle secrets?
A: Store in repository secrets, use $\{{ secrets.NAME }}
Theory: Never hardcode secrets in workflow files. Store in repository
settings as encrypted secrets. Reference using secrets context. Secrets
are automatically masked in logs. Use environment secrets for
environment-specific values. Rotate secrets regularly. Follow principle
of least privilege for secret scopes.

# Q: How to share data between jobs?
A: Use artifacts or job outputs
Theory: Jobs run in parallel on different runners, so they don't share
filesystem. Upload artifacts in one job, download in another. Or use job
outputs for simple values. Artifacts persist between jobs. Outputs are
accessible via needs context. Choose based on data type and size.

# Q: How to conditionally run steps?
A: Use if conditions
Theory: if conditions control step execution based on expressions. Can
check job status, branch, event type, or custom conditions. Enables
flexible workflows that adapt to context. Common patterns: run only on
main branch, skip on draft PRs, run only if previous step succeeded.
Expressions use GitHub context and functions.`,
        },
      ],
    },
  ],
  4: [
    {
      title: "Team Workflows - Quick Reference",
      description:
        "Essential team collaboration workflows for interviews.",
      examples: [
        {
          title: "Workflow Types",
          description:
            "Different workflows suit different team structures and release cadences. Understanding when to use each demonstrates architectural thinking.",
          code: `# Git Flow:
# Feature → Develop → Release → Main
Theory: Structured workflow with long-lived branches. Develop branch for
integration, release branches for preparation, main for production.
Supports multiple releases in development. More complex but provides
clear structure. Good for projects with scheduled releases and multiple
versions in maintenance.

# GitHub Flow:
# Feature → Main (via PR)
Theory: Simple workflow optimized for continuous deployment. Feature
branches merge directly to main via PR. Main is always deployable. No
long-lived branches except main. Fast and simple. Ideal for web
applications with frequent deployments. Less structure but faster
iteration.

# GitLab Flow:
# Feature → Main → Environment branches
Theory: Combines feature-driven development with environment management.
Features merge to main, then flow to environment branches (staging,
production). Upstream-first principle prevents backward merges. Good
for projects needing environment-specific deployments. Balances
simplicity with environment management.

# Trunk-based:
# Short-lived feature branches → Main
Theory: Emphasizes frequent integration with very short-lived branches.
Branches exist for hours or days, not weeks. Frequent merges to main.
Uses feature flags for incomplete features. Enables continuous
deployment. Requires discipline and good testing. Best for teams with
strong CI/CD and testing culture.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Workflow questions test your understanding of team collaboration patterns and when to apply different strategies.",
          code: `# Q: Explain Git Flow
A: Branching model with develop, feature, release, hotfix branches
Theory: Git Flow uses multiple branch types for different purposes.
Develop is integration branch. Features branch from develop. Releases
prepare for production. Hotfixes fix production issues. Provides clear
structure and supports parallel development of multiple features. More
complex but organized. Good for teams needing release management.

# Q: Explain GitHub Flow
A: Simple workflow: branch, commit, PR, merge, deploy
Theory: GitHub Flow is minimal workflow. Create feature branch, make
changes, create PR, review, merge, deploy. Main branch is always
deployable. No long-lived branches. Simple and fast. Enables rapid
iteration. Best for continuous deployment scenarios. Less overhead, more
speed. Requires good testing and deployment automation.

# Q: When to use each workflow?
A: Git Flow for releases, GitHub Flow for continuous deployment
Theory: Choose workflow based on release cadence and team needs. Git Flow
suits scheduled releases, multiple versions, complex release processes.
GitHub Flow suits frequent deployments, simple releases, web
applications. Consider team size, release frequency, and deployment
complexity when choosing. No one-size-fits-all solution.

# Q: What is trunk-based development?
A: Short-lived branches, frequent integration to main
Theory: Trunk-based emphasizes main branch as primary. Feature branches
are very short-lived (hours to days). Frequent merges prevent divergence.
Uses feature flags for incomplete work. Requires excellent CI/CD and
testing. Enables continuous deployment. Best for mature teams with
strong engineering practices. Reduces merge conflicts through frequent
integration.`,
        },
      ],
    },
    {
      title: "Branching Strategies - Quick Reference",
      description:
        "Essential branching strategies for interviews.",
      examples: [
        {
          title: "Branch Types",
          description:
            "Different branch types serve different purposes in development workflows. Understanding when to use each demonstrates strategic thinking.",
          code: `# Feature branches:
feature/user-authentication
Theory: Feature branches isolate new functionality development. Allow
parallel work without conflicts. Enable code review before integration.
Should be short-lived to minimize divergence. Delete after merging.
Naming convention helps identify purpose. Essential for collaborative
development.

# Release branches:
release/1.0.0
Theory: Release branches prepare code for production. Created from main
or develop. Used for final testing, version bumping, documentation.
Only bug fixes allowed, no new features. Merged to both main and develop.
Deleted after release. Enables release preparation without blocking
development.

# Hotfix branches:
hotfix/critical-bug
Theory: Hotfix branches fix urgent production issues. Created from main
(production code). Bypass normal development flow. Must be minimal and
focused. Merged to main immediately, then back to develop. Enables rapid
production fixes while maintaining code quality through PR process.

# Environment branches:
staging, production
Theory: Environment branches represent deployment environments. Code flows
from main through environments. Each environment can have specific
configuration. Enables controlled deployment progression. Can use tags
instead of branches for environments. Choose based on deployment
strategy.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Branch strategy questions test your understanding of how to organize work effectively.",
          code: `# Q: What is feature branch?
A: Branch for developing new feature
Theory: Feature branch isolates work on specific feature. Enables
parallel development, code review, and testing before integration.
Should be focused on single feature. Kept short-lived to minimize
divergence. Deleted after merging. Essential for maintaining main branch
stability while developing new features.

# Q: What is release branch?
A: Branch for preparing release
Theory: Release branch is preparation phase for production release.
Created when feature development is complete. Used for final testing,
version updates, release notes. Only critical bug fixes allowed, no new
features. Merged to main when ready, then to develop to include fixes.
Enables release preparation without blocking ongoing development.

# Q: What is hotfix branch?
A: Branch for urgent production fixes
Theory: Hotfix branch addresses critical production issues immediately.
Created from main (production code), not develop. Bypasses normal
development workflow for speed. Must be minimal and well-tested. Merged
to main for immediate deployment, then to develop to include in future
releases. Balances speed with quality through PR process.

# Q: Branch naming conventions?
A: Use prefixes: feature/, bugfix/, hotfix/
Theory: Naming conventions help identify branch purpose quickly.
Common prefixes: feature/, bugfix/, hotfix/, release/. Include issue
number or brief description. Consistent naming enables automation and
filtering. Helps team understand branch purpose at a glance.`,
        },
      ],
    },
    {
      title: "Code Review Process - Quick Reference",
      description:
        "Essential code review concepts for interviews.",
      examples: [
        {
          title: "Review Process",
          description:
            "Code review is a quality gate and knowledge sharing mechanism. Understanding the review process demonstrates your collaborative skills.",
          code: `# Review steps:
1. Create PR
2. Request reviewers
3. Reviewers review
4. Address feedback
5. Get approval
6. Merge
Theory: Structured review process ensures code quality. PR creation
starts review cycle. Requesting reviewers assigns responsibility.
Reviewers examine code for correctness, style, tests, documentation.
Feedback improves code quality. Approval indicates readiness. Merge
integrates approved changes. This process catches bugs and shares
knowledge across team.

# Review states:
- Approve
- Request changes
- Comment
Theory: Approve indicates code is acceptable and ready to merge. Request
changes blocks merge until issues addressed - reviewer must re-approve
after fixes. Comment provides feedback without blocking - useful for
suggestions or questions. Multiple reviewers can have different states.
All must approve if required by branch protection.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Code review questions test your understanding of quality processes and team collaboration.",
          code: `# Q: What is code review?
A: Process of reviewing code before merging
Theory: Code review is examination of code changes by peers before
integration. Reviewers check correctness, design, style, tests, and
documentation. Catches bugs early when they're cheapest to fix. Shares
knowledge across team. Maintains code quality and consistency. Essential
for collaborative development and quality assurance.

# Q: Why code review?
A: Catch bugs, share knowledge, maintain quality
Theory: Code review serves multiple purposes. Catches bugs and issues
before production. Shares knowledge - reviewers learn, authors learn from
feedback. Maintains code quality and consistency. Enforces coding
standards. Documents decision-making process. Builds team trust and
collaboration. Worth the time investment for quality and team growth.

# Q: What to look for in review?
A: Correctness, style, tests, documentation
Theory: Reviewers check multiple aspects. Correctness: does code work,
handle edge cases, follow requirements. Style: follows conventions,
readable, maintainable. Tests: adequate coverage, test edge cases.
Documentation: comments, README updates, API docs. Also check
performance, security, and design patterns. Focus on what matters most.

# Q: What is CODEOWNERS?
A: File that defines code owners for automatic review requests
Theory: CODEOWNERS file specifies who owns which parts of codebase.
GitHub automatically requests reviews from code owners when PRs modify
their code. Enables automatic assignment of appropriate reviewers.
Ensures experts review changes to their areas. Supports large codebases
where knowing all owners is difficult.`,
        },
        {
          title: "Review Best Practices",
          description:
            "Effective code review requires both technical skills and interpersonal skills. These practices ensure reviews are productive and positive.",
          code: `# For reviewers:
- Be constructive
- Explain reasoning
- Approve when ready
- Review promptly
Theory: Constructive feedback focuses on improvement, not criticism.
Explain why changes are needed - helps author learn. Approve when code is
good, don't require perfection. Prompt reviews unblock authors and maintain
momentum. Balance thoroughness with speed. Remember authors are people -
be respectful and encouraging.

# For authors:
- Keep PRs small
- Write clear descriptions
- Respond to feedback
- Fix issues promptly
Theory: Small PRs are easier to review thoroughly. Clear descriptions
help reviewers understand context and intent. Responding to feedback shows
engagement and learning. Fixing issues promptly keeps review moving.
Small, focused PRs get better reviews and merge faster.`,
        },
      ],
    },
    {
      title: "Collaboration Scenarios",
      description:
        "Common collaboration scenarios in interviews.",
      examples: [
        {
          title: "Scenario 1: Team Conflict Resolution",
          description:
            "Conflicts are inevitable in collaborative development. This scenario tests your ability to resolve conflicts while maintaining team harmony.",
          code: `# When PRs conflict:
1. Communicate with team
2. Coordinate changes
3. Rebase or merge
4. Resolve conflicts
5. Test together
6. Merge when ready
Theory: Conflicts indicate overlapping work. Communication prevents
duplicate effort. Coordinate to understand each other's changes. Rebase
or merge to integrate - choose based on workflow. Resolve conflicts
carefully, preserving both changes when possible. Test together to ensure
integration works. Merge when both changes work together. Collaboration
and communication are key to conflict resolution.`,
        },
        {
          title: "Scenario 2: Code Review Disagreement",
          description:
            "Disagreements in code review are opportunities for learning. This scenario tests your conflict resolution and communication skills.",
          code: `# Handling disagreement:
1. Discuss respectfully
2. Provide evidence
3. Involve tech lead if needed
4. Find consensus
5. Document decision
Theory: Disagreements are normal and healthy - they improve code quality.
Discuss respectfully focusing on code, not people. Provide evidence:
examples, best practices, performance data. Involve tech lead for
architectural decisions or when stuck. Find consensus through discussion
- best solution wins, not person. Document decision for future reference.
Learning opportunity for both parties.`,
        },
      ],
    },
  ],
  5: [
    {
      title: "Security Features - Quick Reference",
      description:
        "Essential security concepts for interviews.",
      examples: [
        {
          title: "Security Tools",
          description:
            "GitHub provides multiple security tools to protect repositories. Understanding these tools demonstrates awareness of security best practices.",
          code: `# Dependabot:
# Automated dependency updates
# Security alerts
Theory: Dependabot monitors dependencies for vulnerabilities. Creates
alerts when vulnerabilities found. Can automatically create PRs to update
dependencies. Helps maintain secure dependency tree. Essential for
keeping dependencies current. Reduces manual security maintenance work.
Integrates with GitHub's security features.

# Secret scanning:
# Scans for exposed secrets
Theory: Secret scanning automatically searches code for exposed secrets
(API keys, passwords, tokens). Detects secrets in commits, PRs, and
issues. Alerts when secrets found. Can automatically revoke some types of
secrets. Prevents accidental credential exposure. Scans 200+ secret
patterns. Critical for preventing security breaches.

# Code scanning:
# CodeQL analysis
# Third-party tools
Theory: Code scanning analyzes code for security vulnerabilities and bugs.
CodeQL is GitHub's semantic analysis engine. Can integrate third-party
tools via SARIF. Runs automatically on push/PR. Blocks merge if critical
issues found. Catches security issues before production. Essential for
secure development practices.

# Branch protection:
# Require reviews
# Require status checks
Theory: Branch protection enforces quality gates. Requires reviews before
merge - prevents direct pushes. Requires status checks to pass - ensures
tests and scans succeed. Can require specific reviewers or code owners.
Prevents broken or insecure code from entering protected branches.
Essential security control for main/production branches.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Security questions test your understanding of GitHub's security features and best practices for protecting code and data.",
          code: `# Q: What is Dependabot?
A: Automated tool for dependency updates and security alerts
Theory: Dependabot is GitHub's automated dependency management tool. It
monitors your dependencies for known vulnerabilities. Creates security
alerts when vulnerabilities found. Can be configured to automatically
create PRs updating dependencies. Supports multiple package managers.
Reduces manual security maintenance. Essential for keeping dependencies
secure and up-to-date.

# Q: What is secret scanning?
A: Automatic scanning for exposed secrets in code
Theory: Secret scanning is automated detection of exposed credentials in
code. Scans commits, PRs, and issues for 200+ secret patterns. Alerts
when secrets detected. Can automatically revoke some types of exposed
secrets. Prevents accidental credential leaks. Critical security feature
that catches mistakes before they become breaches. Enabled by default for
public repos, available for private repos with GitHub Advanced Security.

# Q: What is CodeQL?
A: GitHub's semantic code analysis engine
Theory: CodeQL is GitHub's semantic code analysis tool. Understands code
structure and data flow, not just syntax. Can find complex security
vulnerabilities that static analysis might miss. Uses queries to detect
vulnerability patterns. Integrated with GitHub Actions. Can block merges
on critical findings. More powerful than simple linting - understands code
semantics.

# Q: How to secure repositories?
A: Use branch protection, require reviews, enable security features
Theory: Security is multi-layered. Branch protection prevents direct
pushes and requires reviews. Require reviews ensure code is examined.
Enable security features: Dependabot, secret scanning, code scanning.
Use GitHub Secrets for sensitive data. Enable 2FA for all users. Regular
dependency updates. Security policies (SECURITY.md). Defense in depth
approach - multiple layers of protection.`,
        },
        {
          title: "Security Best Practices",
          description:
            "Security best practices form a defense-in-depth strategy. Understanding these practices demonstrates security awareness.",
          code: `# Practices:
- Never commit secrets
- Use GitHub Secrets
- Enable 2FA
- Use SSH keys
- Sign commits
- Regular dependency updates
- Security scanning
- Branch protection
Theory: Never commit secrets - they're visible in history forever even if
removed. Use GitHub Secrets for sensitive data in workflows. Enable 2FA
adds second authentication factor preventing account compromise. SSH keys
are more secure than passwords for Git operations. Sign commits verifies
authenticity. Regular updates patch vulnerabilities. Security scanning
catches issues automatically. Branch protection enforces quality gates.
Multiple layers provide defense in depth.`,
        },
      ],
    },
    {
      title: "Authentication Methods - Quick Reference",
      description:
        "Essential authentication concepts for interviews.",
      examples: [
        {
          title: "Authentication Types",
          description:
            "Different authentication methods serve different purposes. Understanding when to use each demonstrates security awareness.",
          code: `# SSH keys:
# Public key authentication
# More secure
Theory: SSH uses public-key cryptography. Private key stays on your
machine, public key on GitHub. More secure than passwords - keys can't be
phished. No password transmission. Can use passphrase for additional
security. Recommended for Git operations. Keys don't expire like passwords.

# Personal Access Tokens:
# For API and Git operations
# Scoped permissions
Theory: PATs are alternatives to passwords for Git/API. Can be scoped to
specific permissions (repo, workflow, etc.). Fine-grained tokens provide
minimal required access. Tokens can expire. More secure than passwords.
Use for API access and HTTPS Git operations. Store securely, rotate
regularly.

# OAuth:
# Third-party app access
# User authorization
Theory: OAuth enables third-party applications to access GitHub on user's
behalf. User authorizes specific permissions. Tokens are scoped to
requested permissions. User can revoke access anytime. Standard protocol
for app authorization. Enables integrations while maintaining security.

# GitHub Apps:
# Granular permissions
# Better security model
Theory: GitHub Apps provide more granular permissions than OAuth. Can
be installed on specific repositories. Better security model - no user
impersonation. Per-installation tokens. More control over access. Preferred
for integrations. Can be published to marketplace.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Authentication questions test your understanding of different methods and when to use each for security and functionality.",
          code: `# Q: SSH vs HTTPS?
A: SSH uses keys, HTTPS uses tokens/password
Theory: SSH uses public-key authentication - more secure, no password
transmission. HTTPS uses tokens or passwords. SSH recommended for Git
operations. HTTPS works everywhere, easier firewall traversal. Choose
based on security requirements and network constraints. Both are secure
when configured properly.

# Q: What is PAT?
A: Personal Access Token for API/Git authentication
Theory: PAT is alternative to password for authentication. Can be scoped
to specific permissions. Fine-grained tokens provide minimal access.
Classic tokens have broad scopes, fine-grained tokens are more specific.
Tokens can expire. More secure than passwords. Use for API and HTTPS Git.
Store securely, never commit.

# Q: What is OAuth?
A: Authorization framework for third-party access
Theory: OAuth is standard protocol for authorizing third-party
applications. User grants specific permissions to app. App receives token
with those permissions. User can revoke access. Enables integrations while
maintaining security. OAuth apps request permissions during authorization
flow. Standard for app integrations.

# Q: What is GitHub App?
A: Application with granular permissions
Theory: GitHub App is application type with fine-grained permissions.
Better than OAuth apps - more granular control, per-repository
installation, no user impersonation. Uses JWT for app authentication,
installation tokens for API access. Preferred for integrations. Can be
published to marketplace. More secure architecture.`,
        },
        {
          title: "Authentication Best Practices",
          description:
            "Authentication security requires following best practices consistently. These practices protect against common attack vectors.",
          code: `# Practices:
- Use SSH for Git
- Use tokens for API
- Rotate tokens regularly
- Use minimum scopes
- Enable 2FA
- Store secrets securely
- Never commit credentials
Theory: SSH for Git provides better security than HTTPS passwords. Tokens
for API enable scoped access. Regular rotation limits exposure window if
compromised. Minimum scopes follow principle of least privilege. 2FA adds
second factor preventing account takeover. Secure storage prevents
accidental exposure. Never committing credentials prevents history
exposure. These practices form defense in depth for authentication.`,
        },
      ],
    },
    {
      title: "Best Practices - Quick Reference",
      description:
        "Essential best practices for interviews.",
      examples: [
        {
          title: "Git Best Practices",
          description:
            "Git best practices improve code quality, collaboration, and maintainability. These practices demonstrate professional development habits.",
          code: `# Practices:
- Write clear commit messages
- Make atomic commits
- Commit frequently
- Use meaningful branch names
- Keep branches updated
- Review before merging
- Sign commits
Theory: Clear messages help understand history and changes. Atomic commits
represent single logical change - easier to understand, review, and
revert. Frequent commits create detailed history and enable easier
rollback. Meaningful names help identify branch purpose. Updated branches
reduce conflicts and integration issues. Review ensures quality before
integration. Signed commits verify authenticity and integrity. These
practices improve code quality and collaboration.`,
        },
        {
          title: "GitHub Best Practices",
          description:
            "GitHub best practices enable effective collaboration and maintainable projects. These practices demonstrate team-oriented development.",
          code: `# Practices:
- Use pull requests
- Require reviews
- Use branch protection
- Write good PR descriptions
- Keep PRs small
- Use labels and milestones
- Document code
- Follow conventions
Theory: Pull requests enable code review and discussion. Required reviews
ensure quality gates. Branch protection enforces policies automatically.
Good descriptions help reviewers understand changes. Small PRs get better
reviews and merge faster. Labels and milestones organize work. Documentation
helps future maintainers. Conventions ensure consistency. These practices
improve collaboration and code quality.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Best practices questions test your understanding of professional development habits and quality processes.",
          code: `# Q: What are atomic commits?
A: Commits that represent single logical change
Theory: Atomic commits contain one complete, logical change. Easier to
understand, review, and revert. If one part needs rollback, entire
commit can be reverted. Makes history more meaningful. Enables better
bisecting when finding bugs. Represents best practice for commit
granularity. Balance between too small (noise) and too large (hard to
review).

# Q: Why small PRs?
A: Easier to review, less risk, faster feedback
Theory: Small PRs are easier to review thoroughly - reviewers can
understand entire change. Less risk - smaller surface area for bugs.
Faster feedback - quicker to review and merge. Easier to test and verify.
Reduces cognitive load on reviewers. Enables faster iteration. Large PRs
often get superficial reviews due to size. Aim for PRs that can be
reviewed in one sitting.

# Q: What is conventional commits?
A: Commit message format: type(scope): description
Theory: Conventional Commits is specification for commit messages.
Format: type(scope): description. Types: feat, fix, docs, style, refactor,
test, chore. Enables automated tooling (changelog generation, versioning).
Makes history more readable. Standardizes commit messages across team.
Widely adopted standard that improves project maintainability.

# Q: Why branch protection?
A: Prevent direct pushes, require reviews, ensure quality
Theory: Branch protection enforces quality gates automatically. Prevents
direct pushes bypassing review process. Requires reviews ensuring code is
examined. Requires status checks ensuring tests pass. Prevents force push
protecting history. Enforces policies consistently. Essential for
maintaining code quality at scale. Can't be bypassed accidentally.`,
        },
      ],
    },
  ],
  6: [
    {
      title: "Git Internals - Quick Reference",
      description:
        "Essential Git internals for advanced interviews.",
      examples: [
        {
          title: "Git Objects",
          description:
            "Understanding Git's object model is advanced knowledge that demonstrates deep understanding of how Git works internally.",
          code: `# Object types:
- blob: File content
- tree: Directory structure
- commit: Commit object
- tag: Tag object
Theory: Git stores everything as objects in .git/objects. Blob stores
file content (one blob per file version). Tree stores directory structure
and file names, points to blobs. Commit stores metadata (author, message,
parent, tree). Tag stores tag information pointing to commit. All objects
identified by SHA-1 hash. Objects are immutable - changes create new
objects. This design enables efficient storage and history tracking.

# View objects:
git cat-file -t <hash>  # Type
git cat-file -p <hash>  # Content
Theory: cat-file is plumbing command to examine objects. -t shows object
type (blob, tree, commit, tag). -p pretty-prints object content. Useful
for understanding Git internals and debugging. Can view any object by hash.
Helps understand how Git stores and references data.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Git internals questions test deep understanding of how Git works. These demonstrate advanced knowledge valuable for troubleshooting and optimization.",
          code: `# Q: How does Git store data?
A: As objects (blobs, trees, commits) in .git/objects
Theory: Git uses content-addressable storage. Each object (blob, tree,
commit) is stored by its SHA-1 hash. Objects stored in .git/objects with
hash-based directory structure (first 2 chars as directory). Objects are
immutable - changes create new objects. This design enables efficient
storage (same content = same hash = stored once) and fast lookups. Pack
files compress objects for efficiency.

# Q: What is SHA-1?
A: Hash function used to identify Git objects
Theory: SHA-1 generates 40-character hexadecimal hash from object content.
Same content always produces same hash. Hash serves as unique identifier
and integrity check. Changing content changes hash. Enables content-based
addressing. Git is moving to SHA-256 for future-proofing. Hash collision
is theoretically possible but practically impossible.

# Q: What is reflog?
A: Reference log that tracks HEAD movements
Theory: Reflog records every movement of HEAD and branch references.
Shows history of checkouts, commits, merges, resets. Enables recovery of
"lost" commits and branches. Reflog entries expire after 90 days (default).
Stored in .git/logs. Essential safety mechanism - Git rarely loses data
because of reflog. Can recover from mistakes using reflog.

# Q: What is index?
A: Staging area, file that tracks what will be committed
Theory: Index (staging area) is binary file (.git/index) tracking files
to be committed. Contains file paths, object hashes, timestamps, file
modes. When you git add, you update index. When you commit, Git creates
tree from index. Index enables selective staging - choose exactly what
goes into commit. Separates working directory from repository.`,
        },
        {
          title: "Git Commands",
          description:
            "Plumbing commands are low-level Git operations. Understanding these demonstrates advanced Git knowledge useful for troubleshooting and tooling.",
          code: `# Plumbing commands:
git hash-object
git cat-file
git update-ref
git update-index
Theory: Plumbing commands are low-level Git operations. hash-object creates
blob from file content. cat-file reads and displays objects. update-ref
manipulates references directly. update-index modifies staging area.
These are building blocks that porcelain commands use. Useful for
advanced operations and understanding Git internals. More powerful but
less user-friendly than porcelain commands.

# Reflog:
git reflog
git reflog show <branch>
Theory: reflog shows reference log - history of HEAD and branch movements.
Shows what happened and when. Useful for finding "lost" commits. Can show
reflog for specific branch. Entries include action, commit hash, and
description. Reflog is safety net - enables recovery from mistakes.

# Recover:
git checkout -b <branch> <reflog-hash>
Theory: Recover deleted branch or lost commit using reflog. Find commit
hash in reflog. Create new branch pointing to that commit. Since commits
aren't deleted when branches are deleted (only pointer is removed), you
can recreate branch from any commit hash. Demonstrates Git's data
retention and recovery capabilities.`,
        },
      ],
    },
    {
      title: "GitHub API - Quick Reference",
      description:
        "Essential GitHub API concepts for interviews.",
      examples: [
        {
          title: "API Basics",
          description:
            "GitHub provides both REST and GraphQL APIs for programmatic access. Understanding API usage demonstrates integration capabilities.",
          code: `# REST API:
GET https://api.github.com/user
POST https://api.github.com/repos/owner/repo/issues
Theory: REST API uses standard HTTP methods. GET retrieves data, POST
creates resources. Multiple endpoints for different resources. Easy to
understand and use. Well-documented. Rate limited per hour. Returns JSON.
Widely used for integrations and automation.

# GraphQL API:
POST https://api.github.com/graphql
Theory: GraphQL uses single endpoint with queries. Request exactly the
data needed - no over-fetching or under-fetching. More efficient for
complex queries. Single request can get data from multiple resources.
More flexible but requires learning GraphQL syntax. Better for complex
data requirements.

# Authentication:
Authorization: token <token>
Authorization: Bearer <token>
Theory: Both token formats work for authentication. Include in Authorization
header. Token provides access based on its scopes. Authenticated requests
have higher rate limits (5000/hour vs 60/hour). Required for most API
operations. Tokens should be stored securely and rotated regularly.`,
        },
        {
          title: "Common Interview Questions",
          description:
            "API questions test your understanding of programmatic access to GitHub and integration patterns.",
          code: `# Q: REST vs GraphQL?
A: REST multiple endpoints, GraphQL single endpoint with queries
Theory: REST has separate endpoints for each resource. Simple and
familiar. GraphQL has single endpoint, request specific fields. REST may
require multiple requests, GraphQL can get everything in one. REST easier
to cache, GraphQL more flexible. Choose based on use case - REST for
simple operations, GraphQL for complex queries.

# Q: What is rate limiting?
A: Limits on API requests per hour
Theory: Rate limiting prevents API abuse and ensures fair usage. Limits
vary: authenticated (5000/hour), unauthenticated (60/hour), search API
(30 requests/10 seconds). Headers show limit, remaining, and reset time.
Exceeding limit returns 403. Essential for API stability and preventing
abuse. Design applications to respect limits.

# Q: How to handle rate limits?
A: Check headers, wait until reset, use authentication
Theory: Check X-RateLimit-Remaining header before requests. If low, wait
until X-RateLimit-Reset time. Use authentication to get higher limits.
Implement exponential backoff for retries. Cache responses when possible.
Design to minimize API calls. Handle 403 errors gracefully. Rate limit
handling is essential for production applications.

# Q: What are webhooks?
A: HTTP callbacks for repository events
Theory: Webhooks are HTTP POST requests sent to your server when events
occur (push, PR, issue, etc.). Enable real-time integration. Your server
must be publicly accessible. Verify webhook signatures for security.
Handle retries and idempotency. Webhooks enable event-driven integrations.
More efficient than polling API.`,
        },
        {
          title: "API Usage",
          description:
            "Common API endpoints cover most integration needs. Understanding these endpoints enables building GitHub integrations.",
          code: `# Common endpoints:
GET /user
GET /repos/{owner}/{repo}
GET /repos/{owner}/{repo}/issues
POST /repos/{owner}/{repo}/issues
GET /repos/{owner}/{repo}/pulls
Theory: /user gets authenticated user info. /repos gets repository
details. /issues endpoints manage issues (list, get, create). /pulls
manages pull requests. Endpoints follow RESTful conventions. Use GET for
retrieval, POST for creation, PATCH for updates, DELETE for removal.
Endpoints return JSON. Most operations require appropriate permissions.

# Rate limits:
# Authenticated: 5000/hour
# Unauthenticated: 60/hour
Theory: Rate limits prevent abuse and ensure API stability. Authenticated
requests get much higher limits. Limits are per-user, not per-IP. Search
API has separate limits (30 requests/10 seconds). Check rate limit
headers to monitor usage. Design applications to work within limits.
Implement caching and request optimization to minimize API calls.`,
        },
      ],
    },
    {
      title: "Troubleshooting Scenarios - Quick Reference",
      description:
        "Common troubleshooting scenarios for interviews.",
      examples: [
        {
          title: "Scenario 1: Large Repository",
          description:
            "Large repositories cause performance issues. This scenario tests your knowledge of optimization techniques and tools.",
          code: `# Problem: Repository too large
# Solutions:
- Use Git LFS for large files
- Remove large files from history
- Use shallow clones
- Use partial clones
Theory: Large repositories slow down operations (clone, fetch, checkout).
Git LFS stores large files outside Git, keeping repository small. Removing
large files from history requires rewriting history. Shallow clones limit
history depth, reducing size. Partial clones fetch only needed objects.
Each solution addresses different aspects of repository size. Combine
approaches for best results.

# Tools:
- BFG Repo-Cleaner
- git-filter-repo
Theory: BFG Repo-Cleaner is fast tool for cleaning repository history.
Removes files, rewrites history. Simpler than git-filter-repo but less
flexible. git-filter-repo is more powerful, can do complex history
rewriting. Both require force push after cleaning. Coordinate with team
before rewriting shared history. History rewriting is destructive operation.`,
        },
        {
          title: "Scenario 2: Lost Commit",
          description:
            "Git rarely loses data. This scenario demonstrates Git's safety mechanisms and recovery techniques.",
          code: `# Problem: Lost commit
# Solution:
1. Check reflog: git reflog
2. Find commit hash
3. Recover: git checkout -b <branch> <hash>
Theory: Commits aren't deleted when branches are deleted - only the
pointer (branch) is removed. Reflog keeps history of all HEAD movements.
Find commit in reflog by looking for action that "lost" it (reset, branch
delete, etc.). Recreate branch pointing to that commit. Git's design
retains commits even when references are removed, enabling recovery.
Reflog expires after 90 days, so recover promptly.`,
        },
        {
          title: "Scenario 3: Accidental Commit to Wrong Branch",
          description:
            "Mistakes happen. This scenario tests your ability to fix errors while preserving work.",
          code: `# Problem: Committed to wrong branch
# Solution:
1. Note commit hash
2. Switch to correct branch
3. Cherry-pick: git cherry-pick <hash>
4. Switch back
5. Reset: git reset --hard HEAD~1
Theory: Cherry-pick applies commit to current branch. This moves commit
to correct branch. Then reset removes commit from wrong branch. Commit
hash identifies the commit uniquely. Cherry-pick creates new commit
with same changes but different hash. This preserves work while fixing
branch assignment. Works even if commit was already pushed (though
requires force push after reset).`,
        },
        {
          title: "Common Interview Questions",
          description:
            "Troubleshooting questions test your practical Git knowledge and ability to recover from mistakes.",
          code: `# Q: How to remove file from history?
A: Use git-filter-repo or BFG, force push
Theory: Removing file from history requires rewriting all commits that
contained it. git-filter-repo or BFG Repo-Cleaner can do this. Creates
new commit history without the file. Requires force push to update remote.
Coordinate with team - everyone must re-clone. File still exists in old
commits until garbage collected. Useful for removing secrets or large
files. Destructive operation requiring coordination.

# Q: How to recover deleted branch?
A: Use reflog to find commit, recreate branch
Theory: Branch deletion only removes pointer, not commits. Reflog keeps
history of branch references. Find branch deletion in reflog, note the
commit hash it pointed to. Recreate branch with git checkout -b <name>
<hash>. Commits are retained even when branches are deleted. Reflog
enables recovery within expiration period (90 days default).

# Q: How to undo last commit?
A: git reset --soft HEAD~1 (keep changes) or --hard (discard)
Theory: --soft moves HEAD back but keeps changes staged. Useful when you
want to modify commit or add more changes. --hard moves HEAD back and
discards all changes. Use when you want to completely undo commit. Can
also use --mixed (default) which unstages but keeps changes in working
directory. Choose based on whether you want to keep the changes.

# Q: How to change commit message?
A: git commit --amend -m "new message"
Theory: --amend modifies the most recent commit. Can change message or
add forgotten files. Creates new commit with different hash. Safe for
local commits. If already pushed, requires force push. Only works for
most recent commit. For older commits, use interactive rebase. Amending
shared commits requires team coordination.`,
        },
      ],
    },
    {
      title: "Advanced Interview Questions",
      description:
        "Advanced questions for senior positions.",
      examples: [
        {
          title: "Advanced Git Questions",
          description:
            "Advanced questions test deep Git knowledge valuable for senior positions and complex scenarios.",
          code: `# Q: Explain Git's three-tree architecture
A: Working directory, staging area, repository
Theory: Git uses three-tree model. Working directory is your files where
you edit. Staging area (index) is intermediate buffer for preparing
commits. Repository is permanent storage of committed snapshots. Files
flow: working → staging → repository. This separation enables selective
staging and atomic commits. Understanding this architecture is fundamental
to using Git effectively.

# Q: What is git bisect?
A: Binary search to find commit that introduced bug
Theory: git bisect uses binary search algorithm to find commit that
introduced a bug. Mark current commit as bad, find known good commit.
Git checks out middle commit. You test and mark good or bad. Git
narrows down to problematic commit. Efficient way to find bugs in long
history. Can automate with test script. Essential debugging tool for
large codebases.

# Q: What is git worktree?
A: Multiple working directories for same repository
Theory: git worktree allows multiple working directories for single
repository. Each worktree has its own working directory but shares .git
folder. Enables working on multiple branches simultaneously without
switching. Useful for testing, comparing branches, or working on multiple
features. Each worktree is independent but shares repository data.

# Q: What is git submodule?
A: Repository inside another repository
Theory: Submodule is Git repository nested inside another repository.
Points to specific commit in submodule repository. Enables including
external projects as dependencies. Submodule reference is stored as commit
hash. Requires separate clone/update operations. Can be complex to manage.
Use when you need to include external project at specific version.`,
        },
        {
          title: "Advanced GitHub Questions",
          description:
            "Advanced GitHub questions test your understanding of modern DevOps practices and enterprise-scale operations.",
          code: `# Q: How to implement GitOps?
A: Use GitHub Actions, store config in Git, automate deployments
Theory: GitOps uses Git as single source of truth. Infrastructure and
application config stored in Git. GitHub Actions automates deployment
based on Git changes. Git history provides audit trail. Changes go through
PR process. Enables infrastructure as code, version control for config,
and automated deployments. Git becomes control plane for operations.

# Q: How to scale GitHub Actions?
A: Use matrix builds, caching, self-hosted runners
Theory: Matrix builds run jobs in parallel across configurations. Caching
reduces build time by reusing dependencies. Self-hosted runners provide
dedicated resources and can be customized. Optimize workflow structure to
minimize redundant work. Use job dependencies efficiently. Parallel
execution maximizes throughput. Scaling requires optimization at multiple
levels: workflow design, caching strategy, and infrastructure.

# Q: How to secure CI/CD pipeline?
A: Use secrets, least privilege, scan dependencies, sign artifacts
Theory: Security is multi-layered. Use GitHub Secrets for sensitive data,
never hardcode. Apply least privilege - minimal permissions needed. Scan
dependencies for vulnerabilities (Dependabot, Snyk). Sign artifacts to
verify integrity. Use environment protection for production. Audit workflow
permissions. Secure pipeline is as important as secure code. Defense in
depth approach.

# Q: How to handle secrets in workflows?
A: Use GitHub Secrets, never hardcode, rotate regularly
Theory: GitHub Secrets are encrypted and never exposed in logs. Store
secrets in repository, organization, or environment settings. Reference
using secrets context. Never commit secrets to code - they're visible in
history forever. Rotate secrets regularly. Use different secrets for
different environments. Secrets are automatically masked in logs. Follow
principle of least privilege for secret scopes.`,
        },
      ],
    },
  ],
};

