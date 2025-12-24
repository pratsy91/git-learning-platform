export const phase6Content = {
  1: [
    {
      title: "Pages Setup",
      description:
        "GitHub Pages allows you to host static websites directly from your repository.",
      examples: [
        {
          title: "Enable GitHub Pages",
          code: `# Steps:
1. Repository > Settings > Pages
2. Source section:
   - Choose branch (main, master, gh-pages)
   - Choose folder (/root or /docs)
3. Click "Save"

# Site will be available at:
https://USERNAME.github.io/REPO-NAME`,
        },
        {
          title: "Source Branch Options",
          code: `# Available branches:
- main/master: Root of repository
- gh-pages: Dedicated branch
- Any branch: Custom branch

# Folder options:
- / (root): Root directory
- /docs: Docs folder
- Custom folder: Any folder in branch`,
        },
        {
          title: "Pages URL Structure",
          code: `# User/Organization sites:
https://USERNAME.github.io

# Project sites:
https://USERNAME.github.io/REPO-NAME

# Custom domain:
https://yourdomain.com`,
        },
      ],
    },
    {
      title: "Jekyll Themes",
      description:
        "GitHub Pages uses Jekyll by default, which supports themes for easy site customization.",
      examples: [
        {
          title: "Enable Jekyll",
          code: `# Jekyll is enabled by default
# Automatically processes:
- Markdown files (.md)
- HTML files
- Liquid templates
- Front matter

# Disable Jekyll:
# Add .nojekyll file to root`,
        },
        {
          title: "Use Jekyll Theme",
          code: `# In _config.yml:
theme: minima

# Or use remote theme:
remote_theme: jekyll/minima

# Popular themes:
- minima (default)
- cayman
- architect
- midnight
- modernist`,
        },
        {
          title: "_config.yml Configuration",
          code: `# _config.yml
title: My Site
description: Site description
theme: minima
plugins:
  - jekyll-feed
  - jekyll-sitemap

# Site settings
url: https://username.github.io
baseurl: /repo-name`,
        },
        {
          title: "Jekyll Front Matter",
          code: `# Add to top of Markdown files:
---
title: Page Title
layout: default
---

# Page content here`,
        },
      ],
    },
    {
      title: "Custom Domains and HTTPS",
      description:
        "Configure custom domains for your GitHub Pages site with automatic HTTPS.",
      examples: [
        {
          title: "Add Custom Domain",
          code: `# Steps:
1. Repository > Settings > Pages
2. Custom domain section
3. Enter domain (e.g., example.com)
4. Save

# GitHub creates CNAME file automatically`,
        },
        {
          title: "DNS Configuration",
          code: `# For apex domain (example.com):
# Add A records:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153

# For subdomain (www.example.com):
# Add CNAME record:
www.example.com -> USERNAME.github.io`,
        },
        {
          title: "HTTPS Configuration",
          code: `# HTTPS is automatic:
- Enabled automatically
- Uses Let's Encrypt certificates
- Auto-renewal
- Enforce HTTPS option available

# Enable enforce HTTPS:
Settings > Pages > Enforce HTTPS (checkbox)`,
        },
        {
          title: "CNAME File",
          code: `# CNAME file is created automatically
# Located at repository root
# Contains your domain name

# Example CNAME:
example.com

# Or subdomain:
www.example.com`,
        },
        {
          title: "Verify Domain",
          code: `# GitHub verifies domain ownership:
- Checks DNS records
- Validates CNAME file
- Shows verification status

# Status indicators:
- Verified: Green checkmark
- Unverified: Warning icon`,
        },
      ],
    },
    {
      title: "Pages Settings and Limits",
      description:
        "Understand GitHub Pages settings, limitations, and best practices.",
      examples: [
        {
          title: "Repository Limits",
          code: `# Size limits:
- 1 GB repository size
- 100 MB per file
- 1 GB bandwidth/month (soft limit)

# Build limits:
- 10 builds per hour
- Build timeout: 10 minutes`,
        },
        {
          title: "Content Restrictions",
          code: `# Not allowed:
- Server-side code execution
- Dynamic content generation
- Database connections
- Server-side includes

# Allowed:
- Static HTML/CSS/JS
- Client-side JavaScript
- Jekyll processing
- GitHub Actions builds`,
        },
        {
          title: "Pages Settings",
          code: `# Available settings:
- Source branch/folder
- Custom domain
- Enforce HTTPS
- Public/private visibility
- Build settings

# Access:
Repository > Settings > Pages`,
        },
        {
          title: "Best Practices",
          bulletPoints: [
            "Use /docs folder for documentation sites",
            "Use gh-pages branch for project sites",
            "Enable HTTPS enforcement",
            "Keep repository size under 1 GB",
            "Use Jekyll for easier content management",
            "Optimize images and assets",
            "Test locally before deploying",
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: "Automatic Deployment",
      description:
        "GitHub Pages can automatically deploy your site when you push to the source branch.",
      examples: [
        {
          title: "Automatic Deployment Setup",
          code: `# Steps:
1. Enable Pages in Settings
2. Choose source branch (e.g., main)
3. Choose folder (e.g., /docs)
4. Save

# Automatic deployment:
- Triggers on push to source branch
- Builds site automatically
- Deploys to Pages
- Usually takes 1-2 minutes`,
        },
        {
          title: "Deployment Process",
          code: `# What happens:
1. Push to source branch
2. GitHub detects changes
3. Jekyll processes files (if enabled)
4. Site is built
5. Deployed to Pages
6. Available at Pages URL`,
        },
        {
          title: "Check Deployment Status",
          code: `# View deployment:
1. Go to repository
2. Click "Environments" (left sidebar)
3. Click "github-pages"
4. View deployment history

# Or:
Repository > Actions > Pages build and deployment`,
        },
        {
          title: "Deployment Notifications",
          code: `# Get notified:
- Email notifications (if enabled)
- GitHub Actions workflow runs
- Deployment status in repository

# Check logs:
Actions > Pages build and deployment > Run details`,
        },
      ],
    },
    {
      title: "GitHub Actions Deployment",
      description:
        "Use GitHub Actions for more control over the build and deployment process.",
      examples: [
        {
          title: "Basic Actions Deployment",
          code: `# .github/workflows/pages.yml
name: Deploy to Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/configure-pages@v3
      - uses: actions/upload-pages-artifact@v2
        with:
          path: dist/
      - uses: actions/deploy-pages@v2`,
        },
        {
          title: "Build and Deploy",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: dist/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    steps:
      - uses: actions/deploy-pages@v2`,
        },
        {
          title: "Static Site Generators",
          code: `# Example: Next.js static export
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - run: npm run export
      - uses: actions/upload-pages-artifact@v2
        with:
          path: out/`,
        },
        {
          title: "Jekyll with Actions",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-ruby@v1
      - run: bundle install
      - run: bundle exec jekyll build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: _site/`,
        },
      ],
    },
    {
      title: "Custom Build Processes",
      description:
        "Implement custom build processes for your static site using various tools.",
      examples: [
        {
          title: "React/Vue/Angular Build",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: build/  # or dist/`,
        },
        {
          title: "Hugo Build",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: peaceiris/actions-hugo@v2
        with:
          hugo-version: 'latest'
      - run: hugo
      - uses: actions/upload-pages-artifact@v2
        with:
          path: public/`,
        },
        {
          title: "Gatsby Build",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: public/`,
        },
        {
          title: "Python Static Site",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
      - run: pip install mkdocs
      - run: mkdocs build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: site/`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Multiple Sites per Repository",
      description:
        "Host multiple GitHub Pages sites from a single repository using different branches or paths.",
      examples: [
        {
          title: "Multiple Branches",
          code: `# Setup:
1. Create separate branches for each site
2. Configure Pages for each branch
3. Each branch becomes a separate site

# Example:
- main branch -> Site 1
- docs branch -> Site 2
- gh-pages branch -> Site 3

# Note: Only one branch can be active at a time
# Use GitHub Actions for multiple sites`,
        },
        {
          title: "Multiple Sites with Actions",
          code: `# Deploy multiple sites from one repo
jobs:
  deploy-site1:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build site 1
        run: cd site1 && npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: site1/dist/
          name: site1

  deploy-site2:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build site 2
        run: cd site2 && npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: site2/dist/
          name: site2`,
        },
        {
          title: "Subdirectory Sites",
          code: `# Organize sites in subdirectories:
repo/
  site1/
    index.html
  site2/
    index.html

# Deploy each separately:
# Use GitHub Actions to build and deploy
# Each site to different path or domain`,
        },
      ],
    },
    {
      title: "Private Repositories",
      description:
        "GitHub Pages for private repositories requires a paid GitHub plan.",
      examples: [
        {
          title: "Private Repository Pages",
          code: `# Available on:
- GitHub Pro ($4/month)
- GitHub Team ($4/user/month)
- GitHub Enterprise

# Features:
- Private site (not publicly accessible)
- Same features as public Pages
- Access control via repository permissions`,
        },
        {
          title: "Enable for Private Repo",
          code: `# Steps:
1. Repository must be on paid plan
2. Settings > Pages
3. Configure source branch/folder
4. Site is private by default

# Access:
- Repository collaborators only
- Not indexed by search engines
- Not publicly accessible`,
        },
        {
          title: "Public vs Private",
          code: `# Public repository:
- Free Pages hosting
- Public site
- Anyone can view

# Private repository (paid):
- Requires paid plan
- Private site
- Only collaborators can view`,
        },
      ],
    },
    {
      title: "Custom 404 Pages",
      description:
        "Create custom 404 error pages for your GitHub Pages site.",
      examples: [
        {
          title: "Create 404 Page",
          code: `# Create 404.html or 404.md in root
# Or in /docs if using docs folder

# 404.html example:
<!DOCTYPE html>
<html>
<head>
  <title>404 - Page Not Found</title>
</head>
<body>
  <h1>404</h1>
  <p>Page not found</p>
</body>
</html>`,
        },
        {
          title: "Jekyll 404 Page",
          code: `# 404.md with front matter:
---
layout: default
title: 404 - Page Not Found
---

# 404

Sorry, the page you're looking for doesn't exist.`,
        },
        {
          title: "Custom 404 Features",
          code: `# Can include:
- Custom styling
- Navigation links
- Search functionality
- Contact information
- Site map link

# Best practices:
- Keep it simple
- Provide navigation
- Match site design
- Be helpful to users`,
        },
        {
          title: "Test 404 Page",
          code: `# Test locally:
1. Start Jekyll server: bundle exec jekyll serve
2. Visit non-existent URL
3. Verify 404 page displays

# Test on GitHub Pages:
1. Deploy site
2. Visit non-existent URL
3. Check 404 page works`,
        },
      ],
    },
  ],
};

