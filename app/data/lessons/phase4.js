export const phase4Content = {
  1: [
    {
      title: "Workflow Concepts",
      description:
        "GitHub Actions workflows are automated processes that run in your repository. They are defined in YAML files and can be triggered by various events.",
      examples: [
        {
          title: "What is a Workflow?",
          code: `# A workflow is:
- Automated process
- Defined in YAML
- Runs on GitHub-hosted or self-hosted runners
- Can be triggered by events
- Consists of jobs and steps`,
        },
        {
          title: "Workflow Components",
          code: `# Components:
- Events: What triggers the workflow
- Jobs: Units of work that run in parallel
- Steps: Individual tasks within a job
- Actions: Reusable units of code
- Runners: Machines that execute workflows`,
        },
      ],
    },
    {
      title: "YAML Syntax",
      description:
        "Workflows are written in YAML (YAML Ain't Markup Language). Understanding YAML syntax is essential for creating workflows.",
      examples: [
        {
          title: "Basic YAML Structure",
          code: `# YAML uses indentation (spaces, not tabs)
key: value
nested:
  key: value
  list:
    - item1
    - item2

# Strings can be quoted or unquoted
name: "My Workflow"
name: My Workflow

# Multi-line strings
description: |
  This is a
  multi-line
  description`,
        },
        {
          title: "YAML Best Practices",
          code: `# Use consistent indentation (2 spaces)
# Use quotes for strings with special characters
# Use | for multi-line strings
# Use > for folded strings (single line)
# Use - for lists
# Use : for key-value pairs`,
        },
      ],
    },
    {
      title: "Workflow Files",
      description:
        "Workflow files are stored in the .github/workflows directory and must have a .yml or .yaml extension.",
      examples: [
        {
          title: "Workflow File Location",
          code: `# Workflow files location:
.github/workflows/

# Examples:
.github/workflows/ci.yml
.github/workflows/deploy.yml
.github/workflows/test.yml

# File naming:
- Use descriptive names
- Use .yml or .yaml extension
- Use kebab-case (recommended)`,
        },
        {
          title: "Create Workflow File",
          code: `# Steps:
1. Create .github directory (if not exists)
2. Create workflows directory inside .github
3. Create .yml file with workflow definition
4. Commit and push to repository

# Example structure:
.github/
  workflows/
    ci.yml
    deploy.yml`,
        },
      ],
    },
    {
      title: "Events",
      description:
        "Events trigger workflows. GitHub Actions supports many event types including push, pull_request, schedule, and more.",
      examples: [
        {
          title: "Push Event",
          code: `# Trigger on push to any branch
on: push

# Trigger on push to specific branch
on:
  push:
    branches:
      - main
      - develop

# Trigger on push to specific paths
on:
  push:
    paths:
      - 'src/**'
      - 'tests/**'`,
        },
        {
          title: "Pull Request Event",
          code: `# Trigger on PR events
on:
  pull_request:
    types: [opened, synchronize, reopened]

# Trigger on PR to specific branch
on:
  pull_request:
    branches:
      - main

# Trigger on PR with specific paths
on:
  pull_request:
    paths:
      - 'docs/**'`,
        },
        {
          title: "Schedule Event",
          code: `# Trigger on schedule (cron)
on:
  schedule:
    - cron: '0 0 * * *'  # Daily at midnight UTC

# Cron syntax:
# minute hour day month day-of-week
# * * * * * = every minute
# 0 0 * * * = daily at midnight
# 0 0 * * 0 = weekly on Sunday`,
        },
        {
          title: "Workflow Dispatch",
          code: `# Manual trigger
on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to deploy to'
        required: true
        type: choice
        options:
          - staging
          - production`,
        },
        {
          title: "Other Common Events",
          code: `# Issue events
on:
  issues:
    types: [opened, closed]

# Release events
on:
  release:
    types: [published]

# Repository dispatch
on:
  repository_dispatch:
    types: [deploy]`,
        },
      ],
    },
    {
      title: "Jobs and Steps",
      description:
        "Jobs are collections of steps that run on the same runner. Steps are individual tasks that execute sequentially.",
      examples: [
        {
          title: "Basic Job Structure",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      - name: Run tests
        run: npm test`,
        },
        {
          title: "Multiple Jobs",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Building..."
  
  test:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Testing..."
  
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Deploying..."`,
        },
        {
          title: "Steps Types",
          code: `# Steps can be:
- run: Execute shell command
- uses: Use an action
- name: Step name (optional but recommended)

# Example:
steps:
  - name: Install dependencies
    run: npm install
  
  - name: Run tests
    uses: actions/setup-node@v3
    with:
      node-version: '18'
  
  - name: Build
    run: npm run build`,
        },
      ],
    },
    {
      title: "Runners",
      description:
        "Runners are the machines that execute workflows. GitHub provides hosted runners, or you can use self-hosted runners.",
      examples: [
        {
          title: "GitHub-Hosted Runners",
          code: `# Available runners:
- ubuntu-latest (Ubuntu 22.04)
- ubuntu-22.04
- ubuntu-20.04
- windows-latest (Windows Server 2022)
- windows-2022
- windows-2019
- macos-latest (macOS 13)
- macos-13
- macos-12

# Usage:
jobs:
  build:
    runs-on: ubuntu-latest`,
        },
        {
          title: "Self-Hosted Runners",
          code: `# Use your own machines
jobs:
  build:
    runs-on: self-hosted

# Or use labels
jobs:
  build:
    runs-on: [self-hosted, linux, x64]`,
        },
        {
          title: "Runner Specifications",
          code: `# GitHub-hosted runner specs:
- 2-core CPU
- 7 GB RAM
- 14 GB SSD
- Ubuntu: 84 GB
- Windows: 256 GB
- macOS: 14 GB

# Free tier limits:
- 2,000 minutes/month for private repos
- Unlimited for public repos`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Workflow Syntax - name, on, jobs, steps",
      description:
        "Every workflow file must have these key elements: a name, trigger events (on), and jobs with steps.",
      examples: [
        {
          title: "Basic Workflow Structure",
          code: `name: CI Workflow

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build
        run: npm run build`,
        },
        {
          title: "Workflow Name",
          code: `# Optional but recommended
name: My Workflow

# Appears in Actions tab
# Helps identify workflow
# Can use expressions:
name: Deploy to $\{{ github.ref }}`,
        },
      ],
    },
    {
      title: "runs-on with Matrix",
      description:
        "Matrix strategy allows you to run jobs across multiple configurations.",
      examples: [
        {
          title: "Matrix Strategy",
          code: `jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [14, 16, 18]
        os: [ubuntu-latest, windows-latest]
    steps:
      - uses: actions/setup-node@v3
        with:
          node-version: $\{{ matrix.node-version }}`,
        },
        {
          title: "Matrix Include",
          code: `strategy:
  matrix:
    node-version: [14, 16, 18]
    include:
      - node-version: 20
        experimental: true`,
        },
        {
          title: "Matrix Exclude",
          code: `strategy:
  matrix:
    node-version: [14, 16, 18]
    os: [ubuntu-latest, windows-latest]
    exclude:
      - node-version: 14
        os: windows-latest`,
        },
      ],
    },
    {
      title: "Environment Variables",
      description:
        "Environment variables can be set at workflow, job, or step level.",
      examples: [
        {
          title: "Workflow-Level Env",
          code: `env:
  NODE_ENV: production
  API_URL: https://api.example.com

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo $NODE_ENV`,
        },
        {
          title: "Job-Level Env",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    env:
      NODE_ENV: production
    steps:
      - run: echo $NODE_ENV`,
        },
        {
          title: "Step-Level Env",
          code: `steps:
  - name: Build
    env:
      NODE_ENV: production
      BUILD_TYPE: release
    run: npm run build`,
        },
      ],
    },
    {
      title: "If Conditions",
      description:
        "Conditional execution allows steps and jobs to run only when certain conditions are met.",
      examples: [
        {
          title: "Step-Level If",
          code: `steps:
  - name: Deploy
    if: github.ref == 'refs/heads/main'
    run: ./deploy.sh

  - name: Notify
    if: failure()
    run: echo "Build failed"`,
        },
        {
          title: "Job-Level If",
          code: `jobs:
  deploy:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh`,
        },
        {
          title: "Common Conditions",
          code: `# Branch checks
if: github.ref == 'refs/heads/main'
if: startsWith(github.ref, 'refs/heads/feature/')

# Status checks
if: success()
if: failure()
if: cancelled()
if: always()

# Environment checks
if: env.DEPLOY == 'true'`,
        },
      ],
    },
    {
      title: "Timeout Minutes",
      description:
        "Set maximum execution time for jobs to prevent them from running indefinitely.",
      examples: [
        {
          title: "Job Timeout",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - run: npm run build`,
        },
      ],
    },
    {
      title: "Strategy Options",
      description:
        "Control how matrix jobs execute with fail-fast and max-parallel options.",
      examples: [
        {
          title: "Fail-Fast",
          code: `strategy:
  matrix:
    node-version: [14, 16, 18]
  fail-fast: true  # Stop all if one fails
  fail-fast: false  # Continue even if one fails`,
        },
        {
          title: "Max-Parallel",
          code: `strategy:
  matrix:
    node-version: [14, 16, 18, 20]
  max-parallel: 2  # Run max 2 jobs at once`,
        },
      ],
    },
    {
      title: "Job Dependencies (needs)",
      description:
        "Control job execution order by specifying dependencies between jobs.",
      examples: [
        {
          title: "Sequential Jobs",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: npm run build
  
  test:
    needs: build  # Waits for build to complete
    runs-on: ubuntu-latest
    steps:
      - run: npm test
  
  deploy:
    needs: [build, test]  # Waits for both
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh`,
        },
      ],
    },
    {
      title: "Outputs",
      description:
        "Jobs and steps can produce outputs that can be used by other jobs or steps.",
      examples: [
        {
          title: "Step Outputs",
          code: `steps:
  - id: get-version
    run: echo "version=1.0.0" >> $GITHUB_OUTPUT
  
  - name: Use version
    run: echo "Version is $\{{ steps.get-version.outputs.version }}"`,
        },
        {
          title: "Job Outputs",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    outputs:
      version: $\{{ steps.get-version.outputs.version }}
    steps:
      - id: get-version
        run: echo "version=1.0.0" >> $GITHUB_OUTPUT
  
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - run: echo "$\{{ needs.build.outputs.version }}"`,
        },
      ],
    },
    {
      title: "Secrets and Variables",
      description:
        "Store sensitive data in secrets and non-sensitive configuration in variables.",
      examples: [
        {
          title: "Using Secrets",
          code: `steps:
  - name: Deploy
    env:
      API_KEY: $\{{ secrets.API_KEY }}
    run: ./deploy.sh

# Secrets are:
# - Encrypted at rest
# - Not visible in logs
# - Scoped to repository or organization`,
        },
        {
          title: "Using Variables",
          code: `steps:
  - name: Build
    env:
      NODE_ENV: $\{{ vars.NODE_ENV }}
    run: npm run build

# Variables are:
# - Visible in logs
# - For non-sensitive config
# - Can be set at org or repo level`,
        },
        {
          title: "Setting Secrets",
          code: `# Repository secrets:
Settings > Secrets and variables > Actions > Secrets
Click "New repository secret"

# Organization secrets:
Settings > Secrets and variables > Actions > Secrets
Click "New organization secret"`,
        },
      ],
    },
    {
      title: "Permissions",
      description:
        "Control what permissions the workflow has to access repository resources.",
      examples: [
        {
          title: "Workflow Permissions",
          code: `permissions:
  contents: read
  issues: write
  pull-requests: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Building..."`,
        },
        {
          title: "Job-Level Permissions",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - run: echo "Building..."`,
        },
        {
          title: "Permission Levels",
          code: `# Available permissions:
- contents: read, write
- issues: read, write
- pull-requests: read, write
- packages: read, write
- deployments: read, write
- actions: read, write
- checks: read, write

# Or use:
permissions: write-all  # All permissions
permissions: read-all   # Read-only all`,
        },
      ],
    },
    {
      title: "Concurrency",
      description: "Control how many workflow runs can execute simultaneously.",
      examples: [
        {
          title: "Concurrency Group",
          code: `on:
  push:
    branches: [main]

concurrency:
  group: deploy-$\{{ github.ref }}
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh`,
        },
        {
          title: "Cancel In Progress",
          code: `concurrency:
  group: build
  cancel-in-progress: true  # Cancel previous runs
  cancel-in-progress: false  # Queue new runs`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Using Actions",
      description:
        "Actions are reusable units of code that can be used in workflows. GitHub provides many official actions.",
      examples: [
        {
          title: "Checkout Action",
          code: `steps:
  - uses: actions/checkout@v3
    with:
      fetch-depth: 1  # Shallow clone`,
        },
        {
          title: "Setup Node",
          code: `steps:
  - uses: actions/setup-node@v3
    with:
      node-version: '18'
      cache: 'npm'`,
        },
        {
          title: "Common Actions",
          code: `# Version control
- actions/checkout@v3

# Language setup
- actions/setup-node@v3
- actions/setup-python@v4
- actions/setup-java@v3

# Docker
- docker/login-action@v2
- docker/build-push-action@v4

# Deployment
- actions/deploy-pages@v1
- azure/webapps-deploy@v2`,
        },
      ],
    },
    {
      title: "Action Versions",
      description:
        "Actions can be referenced by tag, branch, or specific commit SHA.",
      examples: [
        {
          title: "Using Tags",
          code: `# Use specific version
- uses: actions/checkout@v3

# Use major version (gets latest)
- uses: actions/checkout@v3.1.0

# Use latest
- uses: actions/checkout@latest`,
        },
        {
          title: "Using Branches",
          code: `# Use branch (not recommended for production)
- uses: actions/checkout@main

# Use specific branch
- uses: actions/checkout@feature-branch`,
        },
        {
          title: "Using SHAs",
          code: `# Use specific commit (most secure)
- uses: actions/checkout@8f4b7f84864484a7bf31766abe9204da3cbe65b3

# Find SHA:
# Go to action repository
# Click on commit
# Copy full SHA`,
        },
      ],
    },
    {
      title: "Composite Actions",
      description:
        "Composite actions combine multiple steps into a single reusable action.",
      examples: [
        {
          title: "Create Composite Action",
          code: `# action.yml
name: 'My Composite Action'
description: 'Does something useful'
inputs:
  message:
    description: 'Message to display'
    required: true
runs:
  using: 'composite'
  steps:
    - run: echo "$\{{ inputs.message }}"
      shell: bash`,
        },
        {
          title: "Use Composite Action",
          code: `steps:
  - uses: ./.github/actions/my-action
    with:
      message: 'Hello World'`,
        },
      ],
    },
    {
      title: "JavaScript Actions",
      description:
        "JavaScript actions are Node.js applications that run in the workflow.",
      examples: [
        {
          title: "Create JavaScript Action",
          code: `# action.yml
name: 'My JS Action'
inputs:
  who-to-greet:
    description: 'Who to greet'
    required: true
outputs:
  time:
    description: 'The time we greeted you'
runs:
  using: 'node16'
  main: 'index.js'`,
        },
        {
          title: "Action Code",
          code: `// index.js
const core = require('@actions/core');
const github = require('@actions/github');

const name = core.getInput('who-to-greet');
console.log(\`Hello \${name}!\`);

const time = new Date().toTimeString();
core.setOutput('time', time);`,
        },
      ],
    },
    {
      title: "Docker Actions",
      description:
        "Docker actions run in a Docker container, allowing you to use any tools or dependencies.",
      examples: [
        {
          title: "Create Docker Action",
          code: `# action.yml
name: 'My Docker Action'
inputs:
  image:
    description: 'Docker image to use'
runs:
  using: 'docker'
  image: 'Dockerfile'`,
        },
        {
          title: "Dockerfile",
          code: `FROM ubuntu:20.04

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]`,
        },
      ],
    },
    {
      title: "Action Metadata",
      description:
        "Action metadata defines inputs, outputs, and how the action runs.",
      examples: [
        {
          title: "Inputs",
          code: `inputs:
  name:
    description: 'Name to use'
    required: true
    default: 'World'
  
  age:
    description: 'Age'
    required: false`,
        },
        {
          title: "Outputs",
          code: `outputs:
  result:
    description: 'The result of the action'
  timestamp:
    description: 'When action completed'`,
        },
        {
          title: "Runs Configuration",
          code: `runs:
  using: 'composite'  # or 'node16', 'docker'
  steps:
    - run: echo "Hello"
      shell: bash`,
        },
      ],
    },
  ],
  4: [
    {
      title: "GitHub Context",
      description:
        "The github context contains information about the workflow run and event that triggered it.",
      examples: [
        {
          title: "Event Information",
          code: `# Access event data
$\{{ github.event.action }}
$\{{ github.event.pull_request.title }}
$\{{ github.event.issue.number }}

# Common event properties
$\{{ github.event.repository.name }}
$\{{ github.event.sender.login }}`,
        },
        {
          title: "Repository Information",
          code: `# Repository details
$\{{ github.repository }}  # owner/repo
$\{{ github.repository_owner }}
$\{{ github.repositoryUrl }}

# Ref information
$\{{ github.ref }}  # refs/heads/main
$\{{ github.ref_name }}  # main
$\{{ github.ref_type }}  # branch`,
        },
        {
          title: "Actor Information",
          code: `# Who triggered the workflow
$\{{ github.actor }}  # username
$\{{ github.actor_id }}
$\{{ github.triggering_actor }}`,
        },
        {
          title: "Workflow Information",
          code: `# Workflow details
$\{{ github.workflow }}
$\{{ github.run_id }}
$\{{ github.run_number }}
$\{{ github.run_attempt }}`,
        },
      ],
    },
    {
      title: "Context Objects",
      description:
        "Various context objects provide access to different aspects of the workflow environment.",
      examples: [
        {
          title: "Env Context",
          code: `# Environment variables
$\{{ env.NODE_ENV }}
$\{{ env.PATH }}

# Set in workflow
env:
  MY_VAR: value`,
        },
        {
          title: "Job Context",
          code: `# Job information
$\{{ job.status }}
$\{{ job.container.id }}

# Job outputs
$\{{ job.outputs.result }}`,
        },
        {
          title: "Steps Context",
          code: `# Step information
$\{{ steps.step-id.outcome }}
$\{{ steps.step-id.conclusion }}
$\{{ steps.step-id.outputs.result }}`,
        },
        {
          title: "Runner Context",
          code: `# Runner information
$\{{ runner.os }}  # Linux, Windows, macOS
$\{{ runner.arch }}  # X86, X64, ARM, ARM64
$\{{ runner.temp }}
$\{{ runner.tool_cache }}`,
        },
        {
          title: "Secrets Context",
          code: `# Access secrets
$\{{ secrets.MY_SECRET }}

# Secrets are:
# - Automatically masked in logs
# - Only available to jobs that reference them`,
        },
        {
          title: "Vars Context",
          code: `# Access variables
$\{{ vars.MY_VAR }}

# Variables are:
# - Visible in logs
# - Set at org or repo level`,
        },
      ],
    },
    {
      title: "Expression Syntax",
      description:
        "GitHub Actions supports expressions for conditional logic and data manipulation.",
      examples: [
        {
          title: "Basic Expressions",
          code: `# String operations
$\{{ github.ref == 'refs/heads/main' }}
$\{{ github.event.action == 'opened' }}

# Number operations
$\{{ github.run_number > 10 }}

# Boolean operations
$\{{ github.event.pull_request.draft == false }}`,
        },
        {
          title: "Operators",
          code: `# Comparison
==, !=, <, <=, >, >=

# Logical
&&, ||, !

# String
contains(), startsWith(), endsWith()`,
        },
      ],
    },
    {
      title: "Built-in Functions",
      description:
        "GitHub Actions provides many built-in functions for common operations.",
      examples: [
        {
          title: "String Functions",
          code: `# Contains
$\{{ contains(github.ref, 'main') }}

# Starts with
$\{{ startsWith(github.ref, 'refs/heads/') }}

# Ends with
$\{{ endsWith(github.ref, 'main') }}

# Join
$\{{ join(matrix.os, '-') }}`,
        },
        {
          title: "JSON Functions",
          code: `# To JSON
$\{{ toJSON(github.event) }}

# From JSON
$\{{ fromJSON('{"key":"value"}') }}`,
        },
        {
          title: "Format Functions",
          code: `# Format string
$\{{ format('Hello {0}', github.actor) }}

# Hash files
$\{{ hashFiles('package-lock.json') }}`,
        },
      ],
    },
  ],
  5: [
    {
      title: "Reusable Workflows",
      description:
        "Reusable workflows allow you to define a workflow once and call it from other workflows.",
      examples: [
        {
          title: "Create Reusable Workflow",
          code: `# .github/workflows/reusable.yml
name: Reusable Workflow

on:
  workflow_call:
    inputs:
      environment:
        required: true
        type: string
    secrets:
      api_key:
        required: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Deploying to $\{{ inputs.environment }}"`,
        },
        {
          title: "Call Reusable Workflow",
          code: `# .github/workflows/main.yml
name: Main Workflow

on:
  push:
    branches: [main]

jobs:
  call-workflow:
    uses: ./.github/workflows/reusable.yml
    with:
      environment: production
    secrets:
      api_key: $\{{ secrets.API_KEY }}`,
        },
      ],
    },
    {
      title: "Workflow Triggers",
      description:
        "Workflows can be triggered by other workflows or external events.",
      examples: [
        {
          title: "Workflow Run Trigger",
          code: `on:
  workflow_run:
    workflows: ["CI"]
    types:
      - completed
    branches:
      - main

jobs:
  deploy:
    if: $\{{ github.event.workflow_run.conclusion == 'success' }}
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh`,
        },
        {
          title: "Repository Dispatch",
          code: `# Trigger workflow via API
curl -X POST \\
  -H "Authorization: token YOUR_TOKEN" \\
  -H "Accept: application/vnd.github.v3+json" \\
  https://api.github.com/repos/owner/repo/dispatches \\
  -d '{"event_type":"deploy"}'`,
        },
      ],
    },
    {
      title: "Artifacts",
      description:
        "Artifacts allow you to persist data between jobs in a workflow.",
      examples: [
        {
          title: "Upload Artifact",
          code: `steps:
  - name: Build
    run: npm run build
  
  - name: Upload artifact
    uses: actions/upload-artifact@v3
    with:
      name: build-files
      path: dist/
      retention-days: 7`,
        },
        {
          title: "Download Artifact",
          code: `steps:
  - name: Download artifact
    uses: actions/download-artifact@v3
    with:
      name: build-files
      path: dist/`,
        },
      ],
    },
    {
      title: "Caching",
      description:
        "Caching speeds up workflows by storing dependencies and build outputs.",
      examples: [
        {
          title: "Cache Dependencies",
          code: `steps:
  - uses: actions/cache@v3
    with:
      path: ~/.npm
      key: $\{{ runner.os }}-node-$\{{ hashFiles('**/package-lock.json') }}
      restore-keys: |
        $\{{ runner.os }}-node-`,
        },
        {
          title: "Cache Scopes",
          code: `# Cache scopes:
- ref: Branch-specific cache
- refs/heads/: Shared across branch
- refs/tags/: Tag-specific cache`,
        },
      ],
    },
    {
      title: "Environments",
      description:
        "Environments provide deployment protection rules and secrets.",
      examples: [
        {
          title: "Use Environment",
          code: `jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: ./deploy.sh`,
        },
        {
          title: "Environment Protection",
          code: `# Environment settings:
- Required reviewers
- Wait timer
- Deployment branches
- Environment secrets`,
        },
      ],
    },
  ],
  6: [
    {
      title: "Testing Workflows",
      description:
        "Create workflows for different types of testing: unit, integration, and end-to-end.",
      examples: [
        {
          title: "Unit Tests",
          code: `jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run test:unit`,
        },
        {
          title: "Integration Tests",
          code: `jobs:
  integration-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: postgres
    steps:
      - run: npm run test:integration`,
        },
        {
          title: "E2E Tests",
          code: `jobs:
  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run test:e2e`,
        },
      ],
    },
    {
      title: "Build and Deploy",
      description:
        "Automate building and deploying your applications with workflows.",
      examples: [
        {
          title: "Build Workflow",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - uses: actions/upload-artifact@v3
        with:
          name: dist
          path: dist/`,
        },
        {
          title: "Deploy Workflow",
          code: `jobs:
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/download-artifact@v3
        with:
          name: dist
      - uses: azure/webapps-deploy@v2
        with:
          app-name: my-app
          publish-profile: $\{{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}`,
        },
      ],
    },
    {
      title: "Multi-Environment Deployments",
      description:
        "Deploy to multiple environments (staging, production) with different configurations.",
      examples: [
        {
          title: "Environment Matrix",
          code: `jobs:
  deploy:
    strategy:
      matrix:
        environment: [staging, production]
    runs-on: ubuntu-latest
    environment: $\{{ matrix.environment }}
    steps:
      - run: ./deploy.sh $\{{ matrix.environment }}`,
        },
      ],
    },
    {
      title: "Release Automation",
      description:
        "Automate the release process including versioning, changelog, and publishing.",
      examples: [
        {
          title: "Release Workflow",
          code: `on:
  release:
    types: [published]

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Create release
        uses: softprops/action-gh-release@v1
        with:
          files: dist/*.zip`,
        },
      ],
    },
    {
      title: "Security Scanning",
      description:
        "Integrate security scanning tools into your CI/CD pipeline.",
      examples: [
        {
          title: "CodeQL Analysis",
          code: `jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: github/codeql-action/init@v2
      - uses: github/codeql-action/analyze@v2`,
        },
      ],
    },
  ],
  7: [
    {
      title: "Runner Setup",
      description:
        "Set up self-hosted runners on your own infrastructure for more control and cost savings.",
      examples: [
        {
          title: "Linux Setup",
          code: `# Download runner
mkdir actions-runner && cd actions-runner
curl -o actions-runner-linux-x64-2.311.0.tar.gz \\
  -L https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz
tar xzf ./actions-runner-linux-x64-2.311.0.tar.gz

# Configure
./config.sh --url https://github.com/owner/repo --token YOUR_TOKEN

# Install service
sudo ./svc.sh install
sudo ./svc.sh start`,
        },
        {
          title: "Windows Setup",
          code: `# Download runner
Invoke-WebRequest -Uri https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-win-x64-2.311.0.zip \\
  -OutFile actions-runner-win-x64-2.311.0.zip
Expand-Archive -Path actions-runner-win-x64-2.311.0.zip -DestinationPath .

# Configure
./config.cmd --url https://github.com/owner/repo --token YOUR_TOKEN

# Install service
./svc.cmd install
./svc.cmd start`,
        },
        {
          title: "macOS Setup",
          code: `# Download runner
mkdir actions-runner && cd actions-runner
curl -o actions-runner-osx-x64-2.311.0.tar.gz \\
  -L https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-osx-x64-2.311.0.tar.gz
tar xzf ./actions-runner-osx-x64-2.311.0.tar.gz

# Configure
./config.sh --url https://github.com/owner/repo --token YOUR_TOKEN

# Install service
./svc.sh install
./svc.sh start`,
        },
      ],
    },
    {
      title: "Runner Groups",
      description:
        "Organize runners into groups for better management and access control.",
      examples: [
        {
          title: "Create Runner Group",
          code: `# Organization settings:
Settings > Actions > Runner groups
Click "New runner group"
Configure:
- Name
- Visibility (selected repositories or all)
- Access policy`,
        },
      ],
    },
    {
      title: "Runner Labels",
      description:
        "Use labels to target specific runners or runner types in workflows.",
      examples: [
        {
          title: "Use Labels",
          code: `jobs:
  build:
    runs-on: [self-hosted, linux, x64]
    steps:
      - run: echo "Building..."`,
        },
        {
          title: "Custom Labels",
          code: `# Add custom labels when configuring runner
./config.sh --url https://github.com/owner/repo \\
  --token YOUR_TOKEN \\
  --labels my-custom-label`,
        },
      ],
    },
    {
      title: "Runner Security",
      description:
        "Secure your self-hosted runners to protect your infrastructure and secrets.",
      examples: [
        {
          title: "Security Best Practices",
          code: `# Recommendations:
- Use dedicated machines
- Keep runners updated
- Use network isolation
- Limit repository access
- Monitor runner activity
- Use runner groups for access control
- Rotate tokens regularly`,
        },
      ],
    },
    {
      title: "Runner Scaling",
      description:
        "Scale your runner infrastructure to handle varying workloads.",
      examples: [
        {
          title: "Auto-Scaling",
          code: `# Use tools like:
- GitHub Actions Runner Controller (ARC)
- Terraform for infrastructure
- Kubernetes for containerized runners
- AWS/Azure auto-scaling groups`,
        },
      ],
    },
  ],
  8: [
    {
      title: "Finding Actions",
      description:
        "Discover actions in the GitHub Marketplace and evaluate their quality.",
      examples: [
        {
          title: "GitHub Marketplace",
          code: `# Browse actions:
https://github.com/marketplace?type=actions

# Search by:
- Category
- Language
- Popularity
- Rating`,
        },
        {
          title: "Evaluate Actions",
          code: `# Check before using:
- Number of stars
- Recent updates
- Open issues
- Documentation quality
- Security advisories
- License compatibility`,
        },
      ],
    },
    {
      title: "Popular Action Categories",
      description: "Common categories of actions available in the marketplace.",
      examples: [
        {
          title: "Common Categories",
          code: `# Popular categories:
- CI/CD
- Deployment
- Testing
- Code Quality
- Security
- Notifications
- Docker
- Cloud Providers (AWS, Azure, GCP)`,
        },
      ],
    },
    {
      title: "Action Security Best Practices",
      description:
        "Follow security best practices when using third-party actions.",
      examples: [
        {
          title: "Security Guidelines",
          code: `# Best practices:
- Pin to specific versions (SHA)
- Review action source code
- Check for security advisories
- Use official actions when possible
- Limit action permissions
- Audit actions regularly
- Use Dependabot for updates`,
        },
        {
          title: "Pin to SHA",
          code: `# Instead of:
- uses: actions/checkout@v3

# Use:
- uses: actions/checkout@8f4b7f84864484a7bf31766abe9204da3cbe65b3`,
        },
      ],
    },
  ],
};
