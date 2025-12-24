export const phase12Content = {
  1: [
    {
      title: "CI/CD Tools - Jenkins",
      description:
        "Integrate Jenkins with GitHub for continuous integration and deployment.",
      examples: [
        {
          title: "Jenkins GitHub Integration",
          code: `# Setup:
1. Install GitHub plugin in Jenkins
2. Configure GitHub credentials
3. Create Jenkins job
4. Add GitHub webhook
5. Configure build triggers

# Webhook URL:
http://jenkins-server/github-webhook/`,
        },
        {
          title: "Jenkinsfile",
          code: `# Create Jenkinsfile in repository
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'npm install'
                sh 'npm run build'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Deploy') {
            steps {
                sh './deploy.sh'
            }
        }
    }
}`,
        },
        {
          title: "GitHub Webhook for Jenkins",
          code: `# Configure webhook:
1. Repository > Settings > Webhooks
2. Add webhook
3. Payload URL: Jenkins webhook URL
4. Content type: application/json
5. Events: Just the push event
6. Add webhook`,
        },
      ],
    },
    {
      title: "CI/CD Tools - CircleCI",
      description:
        "Use CircleCI for automated testing and deployment.",
      examples: [
        {
          title: "CircleCI Setup",
          code: `# Steps:
1. Sign up at circleci.com
2. Connect GitHub account
3. Add project
4. Create .circleci/config.yml
5. Push to trigger builds`,
        },
        {
          title: "CircleCI Config",
          code: `# .circleci/config.yml
version: 2.1
jobs:
  build:
    docker:
      - image: node:18
    steps:
      - checkout
      - run: npm install
      - run: npm test
      - run: npm run build

workflows:
  version: 2
  build-and-test:
    jobs:
      - build`,
        },
        {
          title: "CircleCI Features",
          code: `# Features:
- Automatic builds on push
- Parallel test execution
- Docker support
- Caching
- Artifacts storage
- Deployment automation`,
        },
      ],
    },
    {
      title: "CI/CD Tools - Travis CI",
      description:
        "Integrate Travis CI for continuous integration.",
      examples: [
        {
          title: "Travis CI Setup",
          code: `# Steps:
1. Sign up at travis-ci.com
2. Connect GitHub account
3. Enable repository
4. Create .travis.yml
5. Push to trigger builds`,
        },
        {
          title: "Travis CI Config",
          code: `# .travis.yml
language: node_js
node_js:
  - 18
  - 20

install:
  - npm install

script:
  - npm test
  - npm run build

deploy:
  provider: heroku
  api_key: $\{{ secrets.HEROKU_API_KEY }}
  app: my-app`,
        },
        {
          title: "Travis CI Features",
          code: `# Features:
- Multi-language support
- Matrix builds
- Deployment automation
- Status badges
- Build notifications`,
        },
      ],
    },
    {
      title: "CI/CD Tools - Other Platforms",
      description:
        "Overview of other popular CI/CD platforms.",
      examples: [
        {
          title: "GitLab CI",
          code: `# GitLab CI/CD
# .gitlab-ci.yml
stages:
  - build
  - test
  - deploy

build:
  stage: build
  script:
    - npm install
    - npm run build`,
        },
        {
          title: "Azure DevOps",
          code: `# Azure Pipelines
# azure-pipelines.yml
trigger:
  branches:
    include:
      - main

pool:
  vmImage: 'ubuntu-latest'

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'
  - script: npm install
  - script: npm test`,
        },
        {
          title: "Bamboo",
          code: `# Atlassian Bamboo
# Configure via UI
# Connect GitHub repository
# Set up build plans
# Configure deployments`,
        },
      ],
    },
    {
      title: "Project Management - Jira",
      description:
        "Integrate Jira with GitHub for issue tracking and project management.",
      examples: [
        {
          title: "Jira GitHub Integration",
          code: `# Steps:
1. Install GitHub for Jira app
2. Connect GitHub account
3. Link repositories
4. Configure issue linking
5. Set up automation

# Features:
- Link commits to issues
- Create branches from issues
- Update issues from PRs
- Sync issue status`,
        },
        {
          title: "Jira Issue Linking",
          code: `# In commit message:
PROJ-123: Fix login bug

# In PR description:
Closes PROJ-123

# Automatically links:
- Commit to issue
- PR to issue
- Updates issue status`,
        },
        {
          title: "Jira Automation",
          code: `# Automate:
- Create Jira issue from GitHub issue
- Update Jira when PR merged
- Sync labels
- Update status
- Add comments`,
        },
      ],
    },
    {
      title: "Project Management - Trello",
      description:
        "Connect Trello boards with GitHub for project tracking.",
      examples: [
        {
          title: "Trello GitHub Integration",
          code: `# Steps:
1. Install GitHub Power-Up
2. Connect GitHub account
3. Link repository
4. Enable features:
   - Commits
   - Branches
   - Pull requests
   - Issues`,
        },
        {
          title: "Trello Features",
          code: `# Features:
- View commits on cards
- Link PRs to cards
- Create cards from issues
- Update cards from GitHub
- Show activity feed`,
        },
      ],
    },
    {
      title: "Project Management - Asana",
      description:
        "Integrate Asana with GitHub for task and project management.",
      examples: [
        {
          title: "Asana GitHub Integration",
          code: `# Steps:
1. Install GitHub app in Asana
2. Connect GitHub account
3. Link repositories
4. Configure automation

# Features:
- Link tasks to commits
- Create tasks from issues
- Update tasks from PRs
- Sync status`,
        },
      ],
    },
    {
      title: "Communication - Slack",
      description:
        "Get GitHub notifications in Slack channels.",
      examples: [
        {
          title: "Slack GitHub Integration",
          code: `# Steps:
1. Install GitHub app in Slack
2. Connect GitHub account
3. Choose repositories
4. Select channels
5. Configure notifications

# Available via:
- GitHub Marketplace
- Slack App Directory`,
        },
        {
          title: "Slack Notifications",
          code: `# Receive notifications for:
- New issues
- Pull requests
- Commits
- Releases
- Deployments
- Workflow runs
- Security alerts`,
        },
        {
          title: "Slack Commands",
          code: `# Use commands in Slack:
/github subscribe owner/repo
/github unsubscribe owner/repo
/github status
/github help`,
        },
      ],
    },
    {
      title: "Communication - Discord",
      description:
        "Integrate GitHub with Discord for team communication.",
      examples: [
        {
          title: "Discord GitHub Integration",
          code: `# Steps:
1. Install GitHub bot
2. Configure webhook
3. Set up channels
4. Configure notifications

# Available bots:
- GitHub webhook bot
- Custom Discord bots
- Third-party integrations`,
        },
        {
          title: "Discord Webhook",
          code: `# Create webhook:
1. Discord channel > Edit Channel
2. Integrations > Webhooks
3. New Webhook
4. Copy webhook URL

# Add to GitHub:
Repository > Settings > Webhooks
Add webhook URL
Configure events`,
        },
      ],
    },
    {
      title: "Communication - Microsoft Teams",
      description:
        "Connect GitHub with Microsoft Teams.",
      examples: [
        {
          title: "Teams GitHub Integration",
          code: `# Steps:
1. Install GitHub app in Teams
2. Connect GitHub account
3. Choose repositories
4. Select channels
5. Configure notifications

# Available via:
- Teams App Store
- GitHub Marketplace`,
        },
        {
          title: "Teams Notifications",
          code: `# Receive notifications:
- Issues and PRs
- Commits and releases
- Workflow runs
- Security alerts
- Custom events`,
        },
      ],
    },
    {
      title: "Code Quality - SonarQube",
      description:
        "Integrate SonarQube for code quality analysis.",
      examples: [
        {
          title: "SonarQube GitHub Integration",
          code: `# Steps:
1. Set up SonarQube server
2. Install GitHub plugin
3. Configure authentication
4. Add SonarQube to CI/CD
5. Upload analysis results

# Features:
- Code quality metrics
- Security vulnerabilities
- Code smells
- Coverage reports`,
        },
        {
          title: "SonarQube in CI/CD",
          code: `# GitHub Actions example:
- name: SonarQube Scan
  uses: sonarsource/sonarqube-scan-action@master
  env:
    SONAR_TOKEN: $\{{ secrets.SONAR_TOKEN }}
    SONAR_HOST_URL: $\{{ secrets.SONAR_HOST_URL }}`,
        },
        {
          title: "SonarQube Quality Gates",
          code: `# Quality gates:
- Block PR if quality fails
- Require passing checks
- Show metrics in PR
- Track quality over time`,
        },
      ],
    },
    {
      title: "Code Quality - CodeClimate",
      description:
        "Use CodeClimate for automated code review.",
      examples: [
        {
          title: "CodeClimate Setup",
          code: `# Steps:
1. Sign up at codeclimate.com
2. Connect GitHub account
3. Add repository
4. Configure analysis
5. Enable PR comments

# Features:
- Automated code review
- Maintainability score
- Test coverage
- Security scanning`,
        },
        {
          title: "CodeClimate in PRs",
          code: `# PR integration:
- Comments on code issues
- Maintainability badge
- Coverage reports
- Security alerts
- Can block merges`,
        },
      ],
    },
    {
      title: "Deployment - Heroku",
      description:
        "Deploy applications to Heroku from GitHub.",
      examples: [
        {
          title: "Heroku GitHub Integration",
          code: `# Steps:
1. Heroku dashboard
2. App settings
3. Deploy > GitHub
4. Connect repository
5. Enable automatic deploys
6. Choose branch

# Automatic deployment:
- On push to branch
- After CI passes
- Manual deploy option`,
        },
        {
          title: "Heroku Deploy Hooks",
          code: `# Configure:
- Auto-deploy from GitHub
- Deploy on merge
- Run buildpacks
- Set config vars
- Run release commands`,
        },
      ],
    },
    {
      title: "Deployment - Vercel",
      description:
        "Deploy to Vercel directly from GitHub.",
      examples: [
        {
          title: "Vercel GitHub Integration",
          code: `# Steps:
1. Sign up at vercel.com
2. Import GitHub repository
3. Configure project
4. Deploy automatically

# Features:
- Automatic deployments
- Preview deployments
- Custom domains
- Environment variables`,
        },
        {
          title: "Vercel Deployment",
          code: `# Automatic:
- Deploy on push
- Preview for PRs
- Production on merge
- Zero-config for many frameworks

# Supported:
- Next.js
- React
- Vue
- Angular
- And many more`,
        },
      ],
    },
    {
      title: "Deployment - AWS",
      description:
        "Deploy to AWS services from GitHub.",
      examples: [
        {
          title: "AWS CodePipeline",
          code: `# Setup:
1. AWS Console > CodePipeline
2. Create pipeline
3. Connect GitHub source
4. Configure build
5. Set up deployment

# Features:
- Automated CI/CD
- Multiple environments
- Manual approvals
- Rollback capability`,
        },
        {
          title: "AWS Amplify",
          code: `# GitHub integration:
1. AWS Amplify Console
2. Connect repository
3. Configure build settings
4. Deploy automatically

# Features:
- Full-stack hosting
- CI/CD built-in
- Custom domains
- Environment management`,
        },
        {
          title: "AWS via Actions",
          code: `# GitHub Actions deployment:
- name: Deploy to AWS
  uses: aws-actions/configure-aws-credentials@v2
  with:
    aws-access-key-id: $\{{ secrets.AWS_ACCESS_KEY_ID }}
    aws-secret-access-key: $\{{ secrets.AWS_SECRET_ACCESS_KEY }}
    aws-region: us-east-1`,
        },
      ],
    },
    {
      title: "Deployment - Azure",
      description:
        "Deploy to Microsoft Azure from GitHub.",
      examples: [
        {
          title: "Azure DevOps",
          code: `# Setup:
1. Azure DevOps project
2. Create pipeline
3. Connect GitHub
4. Configure build
5. Set up deployment

# Features:
- CI/CD pipelines
- Multiple environments
- Release management
- Monitoring`,
        },
        {
          title: "Azure App Service",
          code: `# GitHub deployment:
1. App Service > Deployment Center
2. Source: GitHub
3. Select repository
4. Configure branch
5. Enable continuous deployment

# Automatic deployment:
- On push to branch
- After build completes`,
        },
        {
          title: "Azure via Actions",
          code: `# GitHub Actions:
- name: Deploy to Azure
  uses: azure/webapps-deploy@v2
  with:
    app-name: my-app
    publish-profile: $\{{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}`,
        },
      ],
    },
  ],
  2: [
    {
      title: "GitHub Marketplace",
      description:
        "Discover and install apps and actions from the GitHub Marketplace.",
      examples: [
        {
          title: "Access Marketplace",
          code: `# Ways to access:
1. github.com/marketplace
2. Repository > Settings > Integrations
3. Organization > Settings > Integrations
4. Search in GitHub

# Browse by category:
- CI/CD
- Code quality
- Project management
- Communication
- Deployment
- Security`,
        },
        {
          title: "Marketplace Categories",
          code: `# Main categories:
- Actions: GitHub Actions
- Apps: Full integrations
- Code quality: Linting, testing
- Project management: Jira, Trello
- Communication: Slack, Teams
- Deployment: AWS, Azure, Heroku
- Security: Scanning, monitoring`,
        },
        {
          title: "Marketplace Features",
          code: `# Features:
- Search and filter
- Read reviews
- View pricing
- See installation count
- Check compatibility
- Read documentation`,
        },
      ],
    },
    {
      title: "App Installation",
      description:
        "Install apps from the GitHub Marketplace.",
      examples: [
        {
          title: "Install App",
          code: `# Steps:
1. Browse marketplace
2. Find app
3. Click "Install"
4. Choose installation:
   - All repositories
   - Only select repositories
   - Only this account
5. Review permissions
6. Install app`,
        },
        {
          title: "Installation Options",
          code: `# Installation scope:
- All repositories: Access to all
- Only select repositories: Specific repos
- Only this account: Personal account only

# Can change later in settings`,
        },
        {
          title: "App Permissions",
          code: `# Review permissions:
- Repository access
- Issue/PR access
- Metadata access
- Contents access
- Actions access
- Security events

# Only grant needed permissions`,
        },
        {
          title: "Free vs Paid Apps",
          code: `# Free apps:
- Install immediately
- No payment required
- Full functionality

# Paid apps:
- Free trial (if available)
- Subscription required
- Billed monthly/yearly
- Cancel anytime`,
        },
      ],
    },
    {
      title: "App Management",
      description:
        "Manage installed apps and their configurations.",
      examples: [
        {
          title: "View Installed Apps",
          code: `# Repository apps:
Repository > Settings > Integrations > Installed

# Organization apps:
Organization > Settings > Integrations > Installed

# User apps:
Settings > Applications > Installed GitHub Apps`,
        },
        {
          title: "Configure App",
          code: `# Steps:
1. Go to installed apps
2. Click app
3. Configure:
   - Repository access
   - Permissions
   - Webhooks
   - Settings
4. Save changes`,
        },
        {
          title: "App Settings",
          code: `# Common settings:
- Repository access
- Permissions
- Webhook events
- Notifications
- Integrations
- Billing (if paid)`,
        },
        {
          title: "Uninstall App",
          code: `# Steps:
1. Go to installed apps
2. Click app
3. Click "Uninstall"
4. Confirm uninstallation

# ⚠️ Removes all access
# May affect workflows
# Check dependencies first`,
        },
        {
          title: "App Updates",
          code: `# Apps update automatically:
- New features
- Bug fixes
- Security patches
- Permission changes

# You'll be notified:
- Of major changes
- Permission updates
- Breaking changes`,
        },
        {
          title: "App Billing",
          code: `# For paid apps:
- View subscription
- Update payment method
- Change plan
- Cancel subscription
- View invoices

# Billing settings:
Settings > Billing > GitHub Apps`,
        },
        {
          title: "App Security",
          code: `# Security best practices:
- Review permissions regularly
- Only install trusted apps
- Check app reviews
- Monitor app activity
- Revoke unused apps
- Use organization policies`,
        },
      ],
    },
  ],
};

