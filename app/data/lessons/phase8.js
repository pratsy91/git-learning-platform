export const phase8Content = {
  1: [
    {
      title: "REST API Authentication",
      description:
        "Authenticate to the GitHub REST API using Personal Access Tokens, OAuth, or GitHub Apps.",
      examples: [
        {
          title: "Personal Access Token (PAT)",
          code: `# Using curl
curl -H "Authorization: token YOUR_TOKEN" \\
     https://api.github.com/user

# Or with username
curl -u username:token \\
     https://api.github.com/user

# Using header
curl -H "Authorization: Bearer YOUR_TOKEN" \\
     https://api.github.com/user`,
        },
        {
          title: "OAuth Token",
          code: `# OAuth token format
curl -H "Authorization: token ghp_xxxxxxxxxxxx" \\
     https://api.github.com/user

# OAuth scopes determine access
# Requested during OAuth flow`,
        },
        {
          title: "GitHub App Token",
          code: `# Generate JWT for app
# Then get installation token
curl -X POST \\
  -H "Authorization: Bearer JWT_TOKEN" \\
  -H "Accept: application/vnd.github.v3+json" \\
  https://api.github.com/app/installations/INSTALLATION_ID/access_tokens`,
        },
      ],
    },
    {
      title: "Rate Limiting",
      description:
        "GitHub API has rate limits to ensure fair usage. Understand and handle rate limits properly.",
      examples: [
        {
          title: "Rate Limit Headers",
          code: `# Check rate limit
curl -I https://api.github.com/user

# Response headers:
X-RateLimit-Limit: 5000
X-RateLimit-Remaining: 4999
X-RateLimit-Reset: 1609459200
X-RateLimit-Used: 1`,
        },
        {
          title: "Rate Limit Endpoint",
          code: `# Check current rate limit
curl https://api.github.com/rate_limit

# Response:
{
  "resources": {
    "core": {
      "limit": 5000,
      "remaining": 4999,
      "reset": 1609459200
    },
    "search": {
      "limit": 30,
      "remaining": 30,
      "reset": 1609459200
    }
  }
}`,
        },
        {
          title: "Handle Rate Limits",
          code: `# Check remaining requests
# If remaining < threshold, wait

# Wait until reset time
reset_time = response.headers['X-RateLimit-Reset']
wait_time = reset_time - current_time
sleep(wait_time)`,
        },
      ],
    },
    {
      title: "Pagination",
      description: "Handle paginated API responses to retrieve all results.",
      examples: [
        {
          title: "Link Header Pagination",
          code: `# Response includes Link header
Link: <https://api.github.com/repos/owner/repo/issues?page=2>; rel="next",
      <https://api.github.com/repos/owner/repo/issues?page=5>; rel="last"

# Parse Link header
# Follow "next" link until no more pages`,
        },
        {
          title: "Page Parameter",
          code: `# Request specific page
curl "https://api.github.com/repos/owner/repo/issues?page=2&per_page=100"

# Parameters:
# page: Page number (default: 1)
# per_page: Items per page (max: 100, default: 30)`,
        },
        {
          title: "Pagination Best Practices",
          code: `# Loop through pages
page = 1
while True:
    response = get(f"https://api.github.com/repos/owner/repo/issues?page={page}")
    items = response.json()
    if not items:
        break
    process_items(items)
    page += 1`,
        },
      ],
    },
    {
      title: "Repository Endpoints",
      description: "Manage repositories via the REST API.",
      examples: [
        {
          title: "Get Repository",
          code: `# Get repository info
GET /repos/{owner}/{repo}

# Example:
curl https://api.github.com/repos/octocat/Hello-World`,
        },
        {
          title: "List Repositories",
          code: `# List user repos
GET /users/{username}/repos

# List org repos
GET /orgs/{org}/repos

# List authenticated user repos
GET /user/repos`,
        },
        {
          title: "Create Repository",
          code: `# Create repository
POST /user/repos

# Body:
{
  "name": "my-repo",
  "description": "My repository",
  "private": false
}

# Example:
curl -X POST \\
  -H "Authorization: token YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"my-repo","private":false}' \\
  https://api.github.com/user/repos`,
        },
        {
          title: "Update Repository",
          code: `# Update repository
PATCH /repos/{owner}/{repo}

# Body:
{
  "name": "new-name",
  "description": "New description",
  "private": true
}`,
        },
        {
          title: "Delete Repository",
          code: `# Delete repository
DELETE /repos/{owner}/{repo}

# ⚠️ Requires admin access
# ⚠️ Cannot be undone`,
        },
      ],
    },
    {
      title: "Issue Endpoints",
      description: "Manage issues via the REST API.",
      examples: [
        {
          title: "List Issues",
          code: `# List repository issues
GET /repos/{owner}/{repo}/issues

# With filters:
GET /repos/{owner}/{repo}/issues?state=open
GET /repos/{owner}/{repo}/issues?labels=bug
GET /repos/{owner}/{repo}/issues?assignee=username`,
        },
        {
          title: "Get Issue",
          code: `# Get specific issue
GET /repos/{owner}/{repo}/issues/{issue_number}

# Example:
curl https://api.github.com/repos/octocat/Hello-World/issues/1`,
        },
        {
          title: "Create Issue",
          code: `# Create issue
POST /repos/{owner}/{repo}/issues

# Body:
{
  "title": "Bug: Login not working",
  "body": "Description of the issue",
  "labels": ["bug", "urgent"],
  "assignees": ["username"]
}`,
        },
        {
          title: "Update Issue",
          code: `# Update issue
PATCH /repos/{owner}/{repo}/issues/{issue_number}

# Body:
{
  "title": "Updated title",
  "body": "Updated description",
  "state": "closed"
}`,
        },
      ],
    },
    {
      title: "Pull Request Endpoints",
      description: "Manage pull requests via the REST API.",
      examples: [
        {
          title: "List Pull Requests",
          code: `# List PRs
GET /repos/{owner}/{repo}/pulls

# With filters:
GET /repos/{owner}/{repo}/pulls?state=open
GET /repos/{owner}/{repo}/pulls?head=owner:branch`,
        },
        {
          title: "Get Pull Request",
          code: `# Get PR
GET /repos/{owner}/{repo}/pulls/{pull_number}

# Get PR files
GET /repos/{owner}/{repo}/pulls/{pull_number}/files`,
        },
        {
          title: "Create Pull Request",
          code: `# Create PR
POST /repos/{owner}/{repo}/pulls

# Body:
{
  "title": "Add feature",
  "body": "Description",
  "head": "owner:feature-branch",
  "base": "main"
}`,
        },
        {
          title: "Merge Pull Request",
          code: `# Merge PR
PUT /repos/{owner}/{repo}/pulls/{pull_number}/merge

# Body:
{
  "commit_message": "Merge PR",
  "merge_method": "merge"  # or "squash", "rebase"
}`,
        },
      ],
    },
    {
      title: "Commit Endpoints",
      description: "Access commit information via the REST API.",
      examples: [
        {
          title: "List Commits",
          code: `# List commits
GET /repos/{owner}/{repo}/commits

# With filters:
GET /repos/{owner}/{repo}/commits?sha=branch-name
GET /repos/{owner}/{repo}/commits?author=username
GET /repos/{owner}/{repo}/commits?since=2024-01-01T00:00:00Z`,
        },
        {
          title: "Get Commit",
          code: `# Get commit
GET /repos/{owner}/{repo}/commits/{sha}

# Get commit diff
GET /repos/{owner}/{repo}/commits/{sha}?diff`,
        },
        {
          title: "Compare Commits",
          code: `# Compare two commits
GET /repos/{owner}/{repo}/compare/{base}...{head}

# Example:
GET /repos/owner/repo/compare/main...feature`,
        },
      ],
    },
    {
      title: "Branch and Tag Endpoints",
      description: "Manage branches and tags via the REST API.",
      examples: [
        {
          title: "List Branches",
          code: `# List branches
GET /repos/{owner}/{repo}/branches

# Get specific branch
GET /repos/{owner}/{repo}/branches/{branch}`,
        },
        {
          title: "Create Branch",
          code: `# Create branch via API
# Get latest commit SHA first
GET /repos/{owner}/{repo}/git/refs/heads/main

# Create new branch
POST /repos/{owner}/{repo}/git/refs

# Body:
{
  "ref": "refs/heads/new-branch",
  "sha": "commit-sha"
}`,
        },
        {
          title: "List Tags",
          code: `# List tags
GET /repos/{owner}/{repo}/tags

# Get specific tag
GET /repos/{owner}/{repo}/git/tags/{tag_sha}`,
        },
        {
          title: "Create Tag",
          code: `# Create tag object
POST /repos/{owner}/{repo}/git/tags

# Create tag reference
POST /repos/{owner}/{repo}/git/refs

# Body:
{
  "ref": "refs/tags/v1.0.0",
  "sha": "tag-object-sha"
}`,
        },
      ],
    },
    {
      title: "Release Endpoints",
      description: "Manage releases via the REST API.",
      examples: [
        {
          title: "List Releases",
          code: `# List releases
GET /repos/{owner}/{repo}/releases

# Get latest release
GET /repos/{owner}/{repo}/releases/latest`,
        },
        {
          title: "Create Release",
          code: `# Create release
POST /repos/{owner}/{repo}/releases

# Body:
{
  "tag_name": "v1.0.0",
  "name": "Version 1.0.0",
  "body": "Release notes",
  "draft": false,
  "prerelease": false
}`,
        },
        {
          title: "Upload Release Asset",
          code: `# Upload asset
POST /repos/{owner}/{repo}/releases/{release_id}/assets?name=file.zip

# Content-Type: application/zip
# Body: binary file data`,
        },
      ],
    },
    {
      title: "User and Organization Endpoints",
      description: "Access user and organization information via the REST API.",
      examples: [
        {
          title: "Get User",
          code: `# Get authenticated user
GET /user

# Get specific user
GET /users/{username}`,
        },
        {
          title: "List User Repositories",
          code: `# List user repos
GET /users/{username}/repos

# List authenticated user repos
GET /user/repos`,
        },
        {
          title: "Get Organization",
          code: `# Get organization
GET /orgs/{org}

# List org repos
GET /orgs/{org}/repos`,
        },
        {
          title: "List Organization Members",
          code: `# List members
GET /orgs/{org}/members

# List public members
GET /orgs/{org}/public_members`,
        },
      ],
    },
    {
      title: "Team Endpoints",
      description: "Manage teams via the REST API.",
      examples: [
        {
          title: "List Teams",
          code: `# List organization teams
GET /orgs/{org}/teams

# Get team
GET /orgs/{org}/teams/{team_slug}`,
        },
        {
          title: "Team Members",
          code: `# List team members
GET /orgs/{org}/teams/{team_slug}/members

# Add team member
PUT /orgs/{org}/teams/{team_slug}/memberships/{username}`,
        },
        {
          title: "Team Repositories",
          code: `# List team repos
GET /orgs/{org}/teams/{team_slug}/repos

# Add repo to team
PUT /orgs/{org}/teams/{team_slug}/repos/{owner}/{repo}

# Body:
{
  "permission": "push"  # or "pull", "admin"
}`,
        },
      ],
    },
    {
      title: "Webhook Endpoints",
      description: "Manage webhooks via the REST API.",
      examples: [
        {
          title: "List Webhooks",
          code: `# List repository webhooks
GET /repos/{owner}/{repo}/hooks

# List organization webhooks
GET /orgs/{org}/hooks`,
        },
        {
          title: "Create Webhook",
          code: `# Create webhook
POST /repos/{owner}/{repo}/hooks

# Body:
{
  "name": "web",
  "active": true,
  "events": ["push", "pull_request"],
  "config": {
    "url": "https://example.com/webhook",
    "content_type": "json",
    "secret": "webhook-secret"
  }
}`,
        },
        {
          title: "Update Webhook",
          code: `# Update webhook
PATCH /repos/{owner}/{repo}/hooks/{hook_id}

# Body:
{
  "active": false,
  "events": ["push"]
}`,
        },
        {
          title: "Delete Webhook",
          code: `# Delete webhook
DELETE /repos/{owner}/{repo}/hooks/{hook_id}`,
        },
      ],
    },
    {
      title: "Gist Endpoints",
      description: "Manage gists via the REST API.",
      examples: [
        {
          title: "List Gists",
          code: `# List user gists
GET /users/{username}/gists

# List authenticated user gists
GET /gists

# List public gists
GET /gists/public`,
        },
        {
          title: "Get Gist",
          code: `# Get gist
GET /gists/{gist_id}

# Get specific revision
GET /gists/{gist_id}/{sha}`,
        },
        {
          title: "Create Gist",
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
          title: "Update Gist",
          code: `# Update gist
PATCH /gists/{gist_id}

# Body:
{
  "description": "Updated description",
  "files": {
    "file1.txt": {
      "content": "Updated content"
    }
  }
}`,
        },
      ],
    },
    {
      title: "Search Endpoints",
      description: "Search GitHub using the REST API.",
      examples: [
        {
          title: "Search Code",
          code: `# Search code
GET /search/code?q=query

# Example:
GET /search/code?q=function+language:javascript

# Qualifiers:
# language:javascript
# repo:owner/repo
# path:src/
# extension:.js`,
        },
        {
          title: "Search Repositories",
          code: `# Search repos
GET /search/repositories?q=query

# Example:
GET /search/repositories?q=stars:>1000+language:python`,
        },
        {
          title: "Search Issues",
          code: `# Search issues
GET /search/issues?q=query

# Example:
GET /search/issues?q=is:issue+is:open+label:bug`,
        },
        {
          title: "Search Users",
          code: `# Search users
GET /search/users?q=query

# Example:
GET /search/users?q=location:San+Francisco`,
        },
      ],
    },
    {
      title: "Actions Endpoints",
      description: "Manage GitHub Actions via the REST API.",
      examples: [
        {
          title: "List Workflows",
          code: `# List workflows
GET /repos/{owner}/{repo}/actions/workflows

# Get workflow
GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}`,
        },
        {
          title: "List Workflow Runs",
          code: `# List runs
GET /repos/{owner}/{repo}/actions/runs

# Get run
GET /repos/{owner}/{repo}/actions/runs/{run_id}`,
        },
        {
          title: "Cancel Workflow Run",
          code: `# Cancel run
POST /repos/{owner}/{repo}/actions/runs/{run_id}/cancel`,
        },
      ],
    },
    {
      title: "Packages Endpoints",
      description: "Manage GitHub Packages via the REST API.",
      examples: [
        {
          title: "List Packages",
          code: `# List packages
GET /user/packages?package_type=npm

# Package types:
# npm, maven, nuget, rubygems, docker, container`,
        },
        {
          title: "Get Package",
          code: `# Get package
GET /user/packages/{package_type}/{package_name}`,
        },
        {
          title: "Delete Package Version",
          code: `# Delete version
DELETE /user/packages/{package_type}/{package_name}/versions/{version_id}`,
        },
      ],
    },
    {
      title: "Projects Endpoints",
      description: "Manage projects via the REST API.",
      examples: [
        {
          title: "List Projects",
          code: `# List repository projects
GET /repos/{owner}/{repo}/projects

# List organization projects
GET /orgs/{org}/projects`,
        },
        {
          title: "Create Project",
          code: `# Create project
POST /repos/{owner}/{repo}/projects

# Body:
{
  "name": "My Project",
  "body": "Project description"
}`,
        },
      ],
    },
    {
      title: "Discussions Endpoints",
      description: "Manage repository discussions via the REST API.",
      examples: [
        {
          title: "List Discussions",
          code: `# List discussions
GET /repos/{owner}/{repo}/discussions

# With filters:
GET /repos/{owner}/{repo}/discussions?category=general`,
        },
        {
          title: "Create Discussion",
          code: `# Create discussion
POST /repos/{owner}/{repo}/discussions

# Body:
{
  "title": "Discussion title",
  "body": "Discussion content",
  "category": "general"
}`,
        },
      ],
    },
  ],
  2: [
    {
      title: "GraphQL Basics",
      description:
        "GraphQL is a query language for APIs that allows you to request exactly the data you need.",
      examples: [
        {
          title: "GraphQL vs REST",
          code: `# REST: Multiple requests
GET /repos/owner/repo
GET /repos/owner/repo/issues
GET /repos/owner/repo/pulls

# GraphQL: Single request
query {
  repository(owner: "owner", name: "repo") {
    name
    issues(first: 10) {
      nodes {
        title
      }
    }
    pullRequests(first: 10) {
      nodes {
        title
      }
    }
  }
}`,
        },
        {
          title: "GraphQL Endpoint",
          code: `# GraphQL endpoint
POST https://api.github.com/graphql

# Always POST
# Content-Type: application/json`,
        },
        {
          title: "Basic Query",
          code: `# Query structure
{
  "query": "query { viewer { login } }"
}

# Response:
{
  "data": {
    "viewer": {
      "login": "username"
    }
  }
}`,
        },
      ],
    },
    {
      title: "Queries and Mutations",
      description: "Use queries to fetch data and mutations to modify data.",
      examples: [
        {
          title: "Query Example",
          code: `# Query repository
query {
  repository(owner: "octocat", name: "Hello-World") {
    name
    description
    stargazerCount
    issues(first: 10) {
      nodes {
        title
        state
      }
    }
  }
}`,
        },
        {
          title: "Mutation Example",
          code: `# Create issue
mutation {
  createIssue(input: {
    repositoryId: "R_kgDOGexample"
    title: "New issue"
    body: "Issue description"
  }) {
    issue {
      id
      url
    }
  }
}`,
        },
        {
          title: "Query Variables",
          code: `# Use variables
query($owner: String!, $name: String!) {
  repository(owner: $owner, name: $name) {
    name
  }
}

# Variables:
{
  "owner": "octocat",
  "name": "Hello-World"
}`,
        },
      ],
    },
    {
      title: "Schema Exploration",
      description:
        "Explore the GraphQL schema to understand available types and fields.",
      examples: [
        {
          title: "Introspection Query",
          code: `# Get schema
query {
  __schema {
    types {
      name
      description
    }
  }
}`,
        },
        {
          title: "Type Information",
          code: `# Get type details
query {
  __type(name: "Repository") {
    name
    description
    fields {
      name
      description
      type {
        name
      }
    }
  }
}`,
        },
        {
          title: "GraphQL Explorer",
          code: `# Use GitHub's GraphQL Explorer:
https://docs.github.com/en/graphql/overview/explorer

# Features:
- Interactive schema browser
- Query builder
- Auto-completion
- Documentation`,
        },
      ],
    },
    {
      title: "Variables and Fragments",
      description:
        "Use variables for dynamic queries and fragments for reusable query parts.",
      examples: [
        {
          title: "Variables",
          code: `# Query with variables
query($owner: String!, $repo: String!, $first: Int!) {
  repository(owner: $owner, name: $repo) {
    issues(first: $first) {
      nodes {
        title
      }
    }
  }
}

# Variables JSON:
{
  "owner": "octocat",
  "repo": "Hello-World",
  "first": 10
}`,
        },
        {
          title: "Fragments",
          code: `# Define fragment
fragment issueFields on Issue {
  title
  body
  state
  author {
    login
  }
}

# Use fragment
query {
  repository(owner: "octocat", name: "Hello-World") {
    issues(first: 10) {
      nodes {
        ...issueFields
      }
    }
  }
}`,
        },
      ],
    },
    {
      title: "GraphQL Rate Limiting",
      description: "GraphQL API has different rate limits than REST API.",
      examples: [
        {
          title: "Rate Limit Check",
          code: `# Check rate limit
query {
  rateLimit {
    limit
    remaining
    resetAt
    cost
  }
}`,
        },
        {
          title: "Rate Limit Points",
          code: `# GraphQL uses points:
- Simple queries: 1 point
- Complex queries: More points
- Limit: 5000 points/hour

# Check query cost:
query {
  rateLimit {
    cost
    remaining
  }
}`,
        },
      ],
    },
    {
      title: "GraphQL Authentication",
      description:
        "Authenticate to GraphQL API using the same methods as REST API.",
      examples: [
        {
          title: "Authenticate with Token",
          code: `# Using curl
curl -X POST \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"query":"{ viewer { login } }"}' \\
  https://api.github.com/graphql`,
        },
        {
          title: "OAuth Token",
          code: `# OAuth token works the same
# Request scopes during OAuth flow
# Token includes necessary permissions`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Webhook Setup",
      description:
        "Set up webhooks to receive notifications about repository events.",
      examples: [
        {
          title: "Create Webhook via UI",
          code: `# Steps:
1. Repository > Settings > Webhooks
2. Click "Add webhook"
3. Configure:
   - Payload URL
   - Content type (JSON or form)
   - Secret (optional but recommended)
   - Events to subscribe
4. Add webhook`,
        },
        {
          title: "Create Webhook via API",
          code: `# Create webhook
POST /repos/{owner}/{repo}/hooks

# Body:
{
  "name": "web",
  "active": true,
  "events": ["push", "pull_request"],
  "config": {
    "url": "https://example.com/webhook",
    "content_type": "json",
    "secret": "my-secret"
  }
}`,
        },
        {
          title: "Webhook URL Requirements",
          code: `# URL must:
- Be publicly accessible
- Use HTTPS (HTTP only for localhost)
- Accept POST requests
- Respond within 10 seconds
- Return 200 status code`,
        },
      ],
    },
    {
      title: "Event Types",
      description:
        "Subscribe to specific events to receive relevant webhook payloads.",
      examples: [
        {
          title: "Repository Events",
          code: `# Repository events:
- push: Code pushed
- create: Branch/tag created
- delete: Branch/tag deleted
- fork: Repository forked
- public: Repository made public`,
        },
        {
          title: "Issue Events",
          code: `# Issue events:
- issues: Issue opened/closed
- issue_comment: Comment added`,
        },
        {
          title: "Pull Request Events",
          code: `# PR events:
- pull_request: PR opened/closed/merged
- pull_request_review: Review submitted
- pull_request_review_comment: Review comment`,
        },
        {
          title: "Workflow Events",
          code: `# Workflow events:
- workflow_run: Workflow run completed
- workflow_job: Job completed`,
        },
        {
          title: "Subscribe to All Events",
          code: `# Subscribe to all events:
"events": ["*"]

# Or specific events:
"events": ["push", "pull_request", "issues"]`,
        },
      ],
    },
    {
      title: "Payload Structure",
      description: "Understand the structure of webhook payloads.",
      examples: [
        {
          title: "Push Event Payload",
          code: `{
  "ref": "refs/heads/main",
  "before": "abc123",
  "after": "def456",
  "repository": {
    "name": "repo",
    "full_name": "owner/repo"
  },
  "pusher": {
    "name": "username"
  },
  "commits": [
    {
      "id": "def456",
      "message": "Commit message",
      "author": {
        "name": "Author",
        "email": "author@example.com"
      }
    }
  ]
}`,
        },
        {
          title: "Pull Request Payload",
          code: `{
  "action": "opened",
  "number": 123,
  "pull_request": {
    "title": "PR title",
    "body": "PR description",
    "state": "open",
    "head": {
      "ref": "feature-branch"
    },
    "base": {
      "ref": "main"
    }
  },
  "repository": {
    "name": "repo"
  }
}`,
        },
        {
          title: "Issue Payload",
          code: `{
  "action": "opened",
  "issue": {
    "number": 456,
    "title": "Issue title",
    "body": "Issue description",
    "state": "open",
    "user": {
      "login": "username"
    }
  },
  "repository": {
    "name": "repo"
  }
}`,
        },
      ],
    },
    {
      title: "Security - Secret Verification",
      description:
        "Verify webhook payloads using secrets to ensure they come from GitHub.",
      examples: [
        {
          title: "Secret Verification",
          code: `# GitHub sends X-Hub-Signature-256 header
# Format: sha256=hash

# Verify in your code:
import hmac
import hashlib

secret = "your-webhook-secret"
payload = request.body
signature = request.headers['X-Hub-Signature-256']

# Calculate hash
expected = hmac.new(
  secret.encode(),
  payload,
  hashlib.sha256
).hexdigest()

# Compare
if hmac.compare_digest(f"sha256={expected}", signature):
    # Valid webhook
    pass`,
        },
        {
          title: "Node.js Verification",
          code: `const crypto = require('crypto');

const secret = 'your-webhook-secret';
const payload = JSON.stringify(req.body);
const signature = req.headers['x-hub-signature-256'];

const hash = crypto
  .createHmac('sha256', secret)
  .update(payload)
  .digest('hex');

if (crypto.timingSafeEqual(
  Buffer.from(\`sha256=$\{hash}\`),
  Buffer.from(signature)
)) {
  // Valid webhook
}`,
        },
        {
          title: "Best Practices",
          bulletPoints: [
            "Always use secrets",
            "Verify signature before processing",
            "Use constant-time comparison",
            "Store secrets securely",
            "Rotate secrets regularly",
          ],
        },
      ],
    },
    {
      title: "Delivery Retries",
      description:
        "GitHub retries webhook deliveries if your server doesn't respond correctly.",
      examples: [
        {
          title: "Retry Behavior",
          code: `# GitHub retries if:
- No response within 10 seconds
- Non-200 status code
- Connection timeout
- Server error (5xx)

# Retry schedule:
# - Immediate retry
# - 5 minutes later
# - 20 minutes later
# - 1 hour later
# - 6 hours later
# - 12 hours later`,
        },
        {
          title: "Webhook Delivery Logs",
          code: `# View delivery attempts:
1. Repository > Settings > Webhooks
2. Click webhook
3. View "Recent Deliveries"
4. See delivery status:
   - ✅ Delivered
   - ❌ Failed
   - ⏳ Pending`,
        },
        {
          title: "Redeliver Webhook",
          code: `# Redeliver via UI:
1. Go to webhook delivery
2. Click "Redeliver"
3. Webhook is sent again

# Redeliver via API:
POST /repos/{owner}/{repo}/hooks/{hook_id}/deliveries/{delivery_id}/attempts`,
        },
      ],
    },
    {
      title: "Webhook Management API",
      description: "Manage webhooks programmatically using the REST API.",
      examples: [
        {
          title: "List Deliveries",
          code: `# List webhook deliveries
GET /repos/{owner}/{repo}/hooks/{hook_id}/deliveries

# Get delivery
GET /repos/{owner}/{repo}/hooks/{hook_id}/deliveries/{delivery_id}`,
        },
        {
          title: "Ping Webhook",
          code: `# Test webhook
POST /repos/{owner}/{repo}/hooks/{hook_id}/pings

# Sends ping event
# Useful for testing webhook endpoint`,
        },
      ],
    },
  ],
  4: [
    {
      title: "GitHub App Creation",
      description:
        "Create a GitHub App to extend GitHub's functionality with custom integrations.",
      examples: [
        {
          title: "Create GitHub App",
          code: `# Steps:
1. Organization/User > Settings > Developer settings
2. GitHub Apps > New GitHub App
3. Configure:
   - App name
   - Homepage URL
   - Webhook URL (optional)
   - Webhook secret
   - Permissions
   - Events to subscribe
4. Create GitHub App`,
        },
        {
          title: "App Configuration",
          code: `# Required settings:
- App name: Unique identifier
- Homepage URL: App website
- Webhook URL: Receive events
- Webhook secret: Verify payloads

# Optional:
- Description
- Logo
- Callback URL
- Setup URL`,
        },
        {
          title: "App Identification",
          code: `# App has:
- App ID: Unique identifier
- Client ID: OAuth client ID
- Client Secret: OAuth secret
- Private Key: For JWT generation

# Save these securely!`,
        },
      ],
    },
    {
      title: "Permissions and Events",
      description:
        "Configure what your GitHub App can access and what events it receives.",
      examples: [
        {
          title: "Repository Permissions",
          code: `# Available permissions:
- Contents: Read/Write repository contents
- Issues: Read/Write issues
- Pull requests: Read/Write PRs
- Metadata: Read repository metadata
- Administration: Full repository access

# Set permission level:
- No access
- Read-only
- Read & write`,
        },
        {
          title: "Organization Permissions",
          code: `# Organization permissions:
- Members: Read org members
- Administration: Manage org
- Blocking: Block users

# Set as needed for your app`,
        },
        {
          title: "Subscribe to Events",
          code: `# Event subscriptions:
- Push
- Pull request
- Issues
- Issue comment
- Release
- Workflow run
- And many more...

# Only subscribe to needed events
# Reduces webhook traffic`,
        },
      ],
    },
    {
      title: "App Installation",
      description: "Install your GitHub App on repositories or organizations.",
      examples: [
        {
          title: "Install on Repository",
          code: `# Steps:
1. Go to app settings
2. Click "Install App"
3. Choose repository
4. Install

# Or via URL:
https://github.com/apps/APP_NAME/installations/new`,
        },
        {
          title: "Install on Organization",
          code: `# Steps:
1. Go to app settings
2. Click "Install App"
3. Choose organization
4. Select repositories (all or specific)
5. Install`,
        },
        {
          title: "Installation Settings",
          code: `# Installation options:
- All repositories
- Only select repositories
- Only on this account

# Can change later in settings`,
        },
      ],
    },
    {
      title: "Authentication - JWT",
      description: "Generate JWT tokens to authenticate as your GitHub App.",
      examples: [
        {
          title: "Generate JWT",
          code: `# Python example
import jwt
import time

app_id = "YOUR_APP_ID"
private_key = "YOUR_PRIVATE_KEY"

# Create JWT
now = int(time.time())
payload = {
    "iat": now - 60,  # Issued at (1 minute ago)
    "exp": now + 600,  # Expires in 10 minutes
    "iss": app_id      # Issuer (App ID)
}

token = jwt.encode(payload, private_key, algorithm="RS256")`,
        },
        {
          title: "Node.js JWT",
          code: `const jwt = require('jsonwebtoken');

const appId = 'YOUR_APP_ID';
const privateKey = 'YOUR_PRIVATE_KEY';

const payload = {
  iat: Math.floor(Date.now() / 1000) - 60,
  exp: Math.floor(Date.now() / 1000) + 600,
  iss: appId
};

const token = jwt.sign(payload, privateKey, { algorithm: 'RS256' });`,
        },
        {
          title: "Use JWT",
          code: `# Authenticate API requests
curl -H "Authorization: Bearer JWT_TOKEN" \\
     -H "Accept: application/vnd.github.v3+json" \\
     https://api.github.com/app`,
        },
      ],
    },
    {
      title: "Installation Tokens",
      description:
        "Get installation access tokens to make API calls on behalf of installations.",
      examples: [
        {
          title: "Get Installation Token",
          code: `# Get installation ID first
GET /app/installations

# Then get token
POST /app/installations/{installation_id}/access_tokens

# Headers:
Authorization: Bearer JWT_TOKEN
Accept: application/vnd.github.v3+json

# Response:
{
  "token": "ghs_xxxxxxxxxxxx",
  "expires_at": "2024-01-01T00:00:00Z"
}`,
        },
        {
          title: "Use Installation Token",
          code: `# Use token for API calls
curl -H "Authorization: token INSTALLATION_TOKEN" \\
     https://api.github.com/repos/owner/repo/issues

# Token expires after 1 hour
# Regenerate as needed`,
        },
        {
          title: "Token Scopes",
          code: `# Installation token has:
- Permissions from app settings
- Access to installed repositories
- Expires after 1 hour
- Auto-refresh as needed`,
        },
      ],
    },
    {
      title: "App Webhooks",
      description: "GitHub Apps receive webhooks for subscribed events.",
      examples: [
        {
          title: "App Webhook Payload",
          code: `# App webhooks include:
{
  "action": "opened",
  "installation": {
    "id": 123456
  },
  "repository": {
    "name": "repo"
  },
  # ... event-specific data
}`,
        },
        {
          title: "Webhook Verification",
          code: `# Verify webhook same as regular webhooks
# Use webhook secret
# Verify X-Hub-Signature-256 header`,
        },
      ],
    },
    {
      title: "Marketplace Apps",
      description: "Publish your GitHub App to the GitHub Marketplace.",
      examples: [
        {
          title: "Publish to Marketplace",
          code: `# Steps:
1. Complete app development
2. Go to app settings
3. Click "Publish to GitHub Marketplace"
4. Fill marketplace listing:
   - Description
   - Screenshots
   - Pricing (if paid)
   - Support information
5. Submit for review`,
        },
        {
          title: "Marketplace Requirements",
          code: `# Requirements:
- Working app
- Clear description
- Screenshots/demo
- Support information
- Privacy policy
- Terms of service (if paid)`,
        },
      ],
    },
  ],
  5: [
    {
      title: "OAuth Flow",
      description:
        "Implement OAuth flow to authenticate users and access GitHub on their behalf.",
      examples: [
        {
          title: "OAuth Flow Steps",
          code: `# 1. Redirect user to GitHub
https://github.com/login/oauth/authorize?
  client_id=YOUR_CLIENT_ID&
  redirect_uri=YOUR_REDIRECT_URI&
  scope=repo,user&
  state=RANDOM_STATE

# 2. User authorizes
# 3. GitHub redirects back with code
# 4. Exchange code for token
POST https://github.com/login/oauth/access_token
  client_id=YOUR_CLIENT_ID
  client_secret=YOUR_CLIENT_SECRET
  code=AUTHORIZATION_CODE

# 5. Receive access token
# 6. Use token for API calls`,
        },
        {
          title: "Authorization URL",
          code: `# Build authorization URL
const params = new URLSearchParams({
  client_id: 'YOUR_CLIENT_ID',
  redirect_uri: 'https://yourapp.com/callback',
  scope: 'repo user',
  state: generateRandomString()
});

const authUrl = \`https://github.com/login/oauth/authorize?$\{params}\`;
// Redirect user to authUrl`,
        },
        {
          title: "Exchange Code for Token",
          code: `# Exchange authorization code
const response = await fetch('https://github.com/login/oauth/access_token', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify({
    client_id: 'YOUR_CLIENT_ID',
    client_secret: 'YOUR_CLIENT_SECRET',
    code: authorizationCode
  })
});

const { access_token } = await response.json();`,
        },
        {
          title: "State Parameter",
          code: `# Use state for security:
- Generate random string
- Store in session
- Include in auth URL
- Verify in callback
- Prevents CSRF attacks`,
        },
      ],
    },
    {
      title: "OAuth Scopes",
      description:
        "Request appropriate scopes to access the resources your application needs.",
      examples: [
        {
          title: "Repository Scopes",
          code: `# Repository scopes:
- repo: Full repository access
- repo:status: Commit status access
- repo_deployment: Deployment access
- public_repo: Public repo access only`,
        },
        {
          title: "User Scopes",
          code: `# User scopes:
- user: Read user profile
- user:email: Read user email
- user:follow: Follow users`,
        },
        {
          title: "Organization Scopes",
          code: `# Organization scopes:
- read:org: Read org membership
- write:org: Write org membership
- admin:org: Full org access`,
        },
        {
          title: "Request Scopes",
          code: `# In authorization URL:
scope=repo,user,read:org

# Space or comma separated
# User sees requested permissions
# Can approve or deny`,
        },
      ],
    },
    {
      title: "Token Management",
      description: "Manage OAuth tokens securely and handle token refresh.",
      examples: [
        {
          title: "Store Tokens Securely",
          code: `# Best practices:
- Encrypt tokens at rest
- Use environment variables
- Never commit to repository
- Store in secure database
- Use secret management service`,
        },
        {
          title: "Token Expiration",
          code: `# OAuth tokens:
- Don't expire (unless revoked)
- Can be revoked by user
- Should be refreshed if expired

# Check token validity:
GET /user
# If 401, token is invalid`,
        },
        {
          title: "Revoke Token",
          code: `# User can revoke:
1. Settings > Applications
2. Authorized OAuth Apps
3. Revoke access

# Or via API:
DELETE /applications/{client_id}/token
  access_token=TOKEN`,
        },
        {
          title: "Refresh Token Flow",
          code: `# If using refresh tokens:
POST /login/oauth/access_token
  grant_type=refresh_token
  refresh_token=REFRESH_TOKEN
  client_id=CLIENT_ID
  client_secret=CLIENT_SECRET

# Note: GitHub OAuth doesn't use refresh tokens
# Tokens don't expire unless revoked`,
        },
      ],
    },
  ],
};
