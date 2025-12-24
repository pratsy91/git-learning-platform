export const phase18Content = {
  1: [
    {
      title: "GitHub Certifications Overview",
      description:
        "Understand available GitHub certifications and how to prepare for them.",
      examples: [
        {
          title: "Available Certifications",
          code: `# GitHub certifications (as of knowledge cutoff):
- GitHub certifications may vary
- Check official GitHub website
- Look for:
  - GitHub Actions certifications
  - GitHub Administration certifications
  - GitHub Developer certifications

# Note: Certifications may be added/removed
# Check github.com/certifications for current offerings`,
        },
        {
          title: "Certification Benefits",
          code: `# Benefits:
- Validate your skills
- Career advancement
- Professional recognition
- Credibility
- Learning path
- Networking opportunities`,
        },
        {
          title: "Certification Preparation",
          code: `# Preparation steps:
1. Review certification requirements
2. Study official materials
3. Practice with hands-on exercises
4. Take practice exams
5. Review GitHub documentation
6. Build projects
7. Schedule exam

# Study approach:
- Cover all topics
- Practice regularly
- Time management
- Review weak areas`,
        },
      ],
    },
    {
      title: "Study Materials",
      description:
        "Use comprehensive study materials to prepare for GitHub certifications.",
      examples: [
        {
          title: "Official Documentation",
          code: `# Primary resources:
- docs.github.com: Official documentation
- GitHub Guides: Step-by-step guides
- GitHub Learning Lab: Interactive courses
- GitHub Skills: Hands-on practice

# Topics to cover:
- All phases of this curriculum
- GitHub Actions
- GitHub API
- Security features
- Enterprise features`,
        },
        {
          title: "Learning Resources",
          code: `# Additional resources:
- GitHub Blog: Latest features
- GitHub Changelog: Feature updates
- Community forums: Discussions
- Video tutorials: Visual learning
- Books: Comprehensive guides
- Practice repositories: Hands-on

# Study schedule:
- Daily practice
- Weekly reviews
- Mock exams
- Topic deep dives`,
        },
        {
          title: "Hands-On Practice",
          code: `# Practice activities:
- Set up test repositories
- Create workflows
- Build GitHub Apps
- Use GitHub API
- Practice security features
- Test enterprise features

# Create projects:
- Personal projects
- Contribute to open source
- Build tools
- Automate workflows`,
        },
        {
          title: "Study Plan",
          code: `# Create study plan:
1. Assess current knowledge
2. Identify weak areas
3. Set study schedule
4. Allocate time per topic
5. Practice regularly
6. Review progress
7. Adjust as needed

# Timeline:
- 4-8 weeks typical
- Adjust based on experience
- More time for beginners`,
        },
      ],
    },
    {
      title: "Practice Exams",
      description:
        "Use practice exams to test your knowledge and identify areas for improvement.",
      examples: [
        {
          title: "Practice Exam Sources",
          code: `# Where to find:
- Official practice exams (if available)
- Third-party practice tests
- Create your own questions
- Study groups
- Online communities

# Types of questions:
- Multiple choice
- Scenario-based
- Hands-on tasks
- Configuration questions`,
        },
        {
          title: "Practice Exam Strategy",
          code: `# Strategy:
- Take practice exams regularly
- Time yourself
- Review wrong answers
- Understand why answers are correct
- Focus on weak areas
- Simulate exam conditions

# Frequency:
- Weekly practice exams
- More frequent as exam approaches
- Review all topics`,
        },
        {
          title: "Exam Topics Review",
          code: `# Key topics to review:
- Git fundamentals
- GitHub workflows
- GitHub Actions
- Security features
- API usage
- Enterprise features
- Best practices

# Focus areas:
- Your weak points
- High-weight topics
- Recent changes
- Common scenarios`,
        },
        {
          title: "Exam Day Preparation",
          code: `# Before exam:
- Get good sleep
- Review key concepts
- Have materials ready
- Test your setup
- Arrive early
- Stay calm

# During exam:
- Read questions carefully
- Manage time
- Answer all questions
- Review if time permits`,
        },
      ],
    },
    {
      title: "Certification Paths",
      description:
        "Understand different certification paths and choose the right one.",
      examples: [
        {
          title: "Certification Levels",
          code: `# Possible levels (check current offerings):
- Associate: Entry level
- Professional: Intermediate
- Expert: Advanced
- Specialized: Specific areas

# Choose based on:
- Your experience level
- Career goals
- Time available
- Prerequisites`,
        },
        {
          title: "Certification Tracks",
          code: `# Possible tracks:
- GitHub Actions
- GitHub Administration
- GitHub Development
- GitHub Security
- GitHub Enterprise

# Select track:
- Based on role
- Based on interests
- Based on career path`,
        },
        {
          title: "Progression Path",
          code: `# Typical progression:
1. Start with fundamentals
2. Build projects
3. Take associate level
4. Gain experience
5. Take professional level
6. Specialize
7. Take expert level

# Continuous learning:
- Stay updated
- Practice regularly
- Contribute to community
- Share knowledge`,
        },
        {
          title: "Maintaining Certification",
          code: `# After certification:
- Stay current with updates
- Continue learning
- Renew if required
- Help others prepare
- Contribute to community

# Keep skills sharp:
- Regular practice
- Build projects
- Stay active on GitHub
- Follow best practices`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Build Complex Workflows",
      description:
        "Create sophisticated GitHub Actions workflows for real-world scenarios.",
      examples: [
        {
          title: "Complex Workflow Examples",
          code: `# Multi-environment deployment:
name: Deploy to Environments

on:
  push:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm test

  build:
    needs: test
    strategy:
      matrix:
        environment: [staging, production]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build
        run: npm run build
      - name: Deploy
        run: ./deploy.sh $\{{ matrix.environment }}`,
        },
        {
          title: "Workflow Patterns",
          code: `# Common patterns:
- CI/CD pipelines
- Multi-stage deployments
- Matrix builds
- Conditional execution
- Reusable workflows
- Workflow composition
- Error handling
- Notifications`,
        },
        {
          title: "Advanced Workflow Features",
          code: `# Advanced features:
- Dynamic matrices
- Workflow dependencies
- Artifact management
- Caching strategies
- Secret management
- Environment protection
- Manual approvals
- Rollback mechanisms`,
        },
        {
          title: "Workflow Best Practices",
          bulletPoints: [
            "Keep workflows maintainable",
            "Use reusable workflows",
            "Implement proper error handling",
            "Add notifications",
            "Optimize for speed",
            "Secure secrets",
            "Document workflows",
            "Test thoroughly",
          ],
        },
      ],
    },
    {
      title: "Contribute to Major Projects",
      description:
        "Contribute to large, well-known open source projects to gain experience.",
      examples: [
        {
          title: "Finding Major Projects",
          code: `# Ways to find:
- GitHub Explore
- Trending repositories
- Your favorite tools
- Projects you use daily
- Well-known projects:
  - React
  - Vue.js
  - Node.js
  - VS Code
  - TensorFlow
  - Kubernetes`,
        },
        {
          title: "Getting Started",
          code: `# Steps:
1. Choose a project
2. Read contribution guidelines
3. Set up development environment
4. Find "good first issue"
5. Understand codebase
6. Make small contribution
7. Submit PR
8. Iterate based on feedback`,
        },
        {
          title: "Contribution Types",
          code: `# Start with:
- Documentation fixes
- Bug fixes
- Test improvements
- Code cleanup
- Feature additions
- Performance improvements

# Build up to:
- Major features
- Architecture changes
- Core functionality
- Mentoring others`,
        },
        {
          title: "Best Practices",
          bulletPoints: [
            "Start small",
            "Follow project conventions",
            "Write tests",
            "Update documentation",
            "Be patient",
            "Learn from feedback",
            "Respect maintainers",
            "Be consistent",
          ],
        },
      ],
    },
    {
      title: "Maintain Your Own Projects",
      description:
        "Maintain your own open source projects to demonstrate mastery.",
      examples: [
        {
          title: "Project Ideas",
          code: `# Project types:
- Tools you need
- Solutions to problems
- Learning projects
- Portfolio projects
- Community projects

# Characteristics:
- Solves real problem
- Well-documented
- Actively maintained
- Has users
- Follows best practices`,
        },
        {
          title: "Project Setup",
          code: `# Essential setup:
- Clear README
- LICENSE file
- CONTRIBUTING.md
- CODE_OF_CONDUCT.md
- Issue templates
- PR templates
- CI/CD workflows
- Documentation`,
        },
        {
          title: "Maintenance Activities",
          code: `# Regular activities:
- Respond to issues
- Review PRs
- Update dependencies
- Fix bugs
- Add features
- Improve documentation
- Release updates
- Engage with community`,
        },
        {
          title: "Growing Your Project",
          code: `# Growth strategies:
- Share on social media
- Write blog posts
- Speak at events
- Engage with community
- Help users
- Accept contributions
- Build community
- Maintain quality`,
        },
      ],
    },
    {
      title: "Build GitHub Apps",
      description:
        "Develop and publish GitHub Apps to extend GitHub functionality.",
      examples: [
        {
          title: "App Ideas",
          code: `# App categories:
- Automation tools
- Code quality
- Project management
- Notifications
- Analytics
- Integration tools
- Developer tools

# Examples:
- Auto-label PRs
- Code review automation
- Project tracking
- Slack notifications
- Analytics dashboard`,
        },
        {
          title: "App Development Process",
          code: `# Steps:
1. Identify need
2. Design app architecture
3. Register GitHub App
4. Develop app
5. Test thoroughly
6. Deploy
7. Install on repositories
8. Gather feedback
9. Iterate
10. Publish to marketplace`,
        },
        {
          title: "App Features",
          code: `# Common features:
- Webhook handling
- API integration
- OAuth flow
- Installation management
- User interface
- Notifications
- Data storage
- Error handling`,
        },
        {
          title: "Publishing to Marketplace",
          code: `# Marketplace requirements:
- Working app
- Clear description
- Screenshots
- Documentation
- Support information
- Privacy policy
- Terms of service (if paid)

# Benefits:
- Visibility
- Credibility
- Potential revenue
- User feedback
- Recognition`,
        },
      ],
    },
    {
      title: "Create Actions for Marketplace",
      description:
        "Develop and publish GitHub Actions to the marketplace.",
      examples: [
        {
          title: "Action Ideas",
          code: `# Action categories:
- Setup actions (languages, tools)
- Testing actions
- Deployment actions
- Code quality actions
- Notification actions
- Utility actions

# Examples:
- Setup custom tool
- Run specific tests
- Deploy to platform
- Send notifications
- Code analysis`,
        },
        {
          title: "Action Development",
          code: `# Action types:
- JavaScript actions
- Docker actions
- Composite actions

# Development:
- Create action.yml
- Write action code
- Add tests
- Document usage
- Create examples
- Test in workflows`,
        },
        {
          title: "Action Best Practices",
          code: `# Practices:
- Clear documentation
- Good error messages
- Version tags
- Input validation
- Security considerations
- Performance optimization
- Examples
- Tests`,
        },
        {
          title: "Publishing Actions",
          code: `# Steps:
1. Develop action
2. Test thoroughly
3. Create release
4. Tag version
5. Add to marketplace
6. Write description
7. Add examples
8. Submit for review

# Marketplace benefits:
- Discoverability
- Versioning
- Usage tracking
- Community feedback`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Document Your Learning",
      description:
        "Document your learning journey to reinforce knowledge and help others.",
      examples: [
        {
          title: "Documentation Methods",
          code: `# Ways to document:
- Blog posts
- GitHub README
- Wiki pages
- Notes repository
- Video tutorials
- Code examples
- Cheat sheets
- Learning logs

# Benefits:
- Reinforces learning
- Creates reference
- Helps others
- Builds portfolio`,
        },
        {
          title: "Learning Journal",
          code: `# Create learning journal:
- Daily/weekly entries
- What you learned
- Challenges faced
- Solutions found
- Resources used
- Projects worked on
- Insights gained

# Format:
- Markdown files
- GitHub repository
- Organized by topic
- Searchable
- Version controlled`,
        },
        {
          title: "Code Examples Repository",
          code: `# Create examples repo:
- Working code examples
- Organized by topic
- Well-commented
- README for each
- Usage instructions
- Related resources

# Structure:
examples/
  git/
    basic-commands.md
    advanced.md
  github-actions/
    workflows/
  api/
    examples.js`,
        },
        {
          title: "Blog About Learning",
          code: `# Blog topics:
- What you learned
- How you solved problems
- Tutorials
- Best practices
- Common mistakes
- Tips and tricks
- Project walkthroughs

# Platforms:
- Personal blog
- Dev.to
- Medium
- Hashnode
- GitHub Pages`,
        },
      ],
    },
    {
      title: "Help Others",
      description:
        "Help others learn GitHub by answering questions and providing guidance.",
      examples: [
        {
          title: "Ways to Help",
          code: `# Help through:
- Answer questions (forums, Stack Overflow)
- Code review
- Mentoring
- Pair programming
- Office hours
- Study groups
- Documentation contributions
- Bug reports with solutions`,
        },
        {
          title: "Answer Questions",
          code: `# Where to help:
- GitHub Discussions
- Stack Overflow
- Reddit (r/github)
- Discord/Slack communities
- Twitter
- Community forums

# How to help:
- Be clear and concise
- Provide examples
- Link to documentation
- Follow up
- Be patient
- Be encouraging`,
        },
        {
          title: "Code Review",
          code: `# Review PRs:
- Open source projects
- Colleagues' code
- Community projects
- Learning projects

# Review approach:
- Be constructive
- Explain reasoning
- Suggest improvements
- Appreciate good work
- Be respectful
- Help learn`,
        },
        {
          title: "Mentoring",
          code: `# Mentoring activities:
- One-on-one sessions
- Group mentoring
- Office hours
- Code walkthroughs
- Career guidance
- Project guidance

# Mentoring benefits:
- Help others grow
- Reinforce your knowledge
- Build relationships
- Give back to community`,
        },
      ],
    },
    {
      title: "Create Tutorials",
      description:
        "Create tutorials to teach others and demonstrate your expertise.",
      examples: [
        {
          title: "Tutorial Types",
          code: `# Tutorial formats:
- Written tutorials
- Video tutorials
- Interactive tutorials
- Step-by-step guides
- Quick start guides
- Deep dive articles
- Screencasts
- Workshops`,
        },
        {
          title: "Tutorial Topics",
          code: `# Popular topics:
- Getting started guides
- Feature explanations
- Workflow examples
- Problem solutions
- Best practices
- Common mistakes
- Advanced techniques
- Real-world examples`,
        },
        {
          title: "Creating Effective Tutorials",
          code: `# Best practices:
- Clear structure
- Step-by-step instructions
- Code examples
- Screenshots/videos
- Common pitfalls
- Troubleshooting
- Next steps
- Resources

# Quality:
- Test all steps
- Keep updated
- Get feedback
- Improve iteratively`,
        },
        {
          title: "Publishing Tutorials",
          code: `# Publishing platforms:
- Personal blog
- GitHub Pages
- Dev.to
- Medium
- YouTube
- Udemy
- FreeCodeCamp
- GitHub Learning Lab

# Distribution:
- Social media
- Communities
- Newsletters
- Direct sharing`,
        },
      ],
    },
    {
      title: "Contribute to Documentation",
      description:
        "Contribute to GitHub and open source project documentation.",
      examples: [
        {
          title: "Documentation Contributions",
          code: `# Where to contribute:
- GitHub documentation
- Open source projects
- Community wikis
- Learning resources
- API documentation
- Tutorial repositories

# Types of contributions:
- Fix typos
- Add examples
- Clarify explanations
- Add missing information
- Translate documentation
- Improve structure`,
        },
        {
          title: "GitHub Documentation",
          code: `# Contribute to:
- docs.github.com
- GitHub Guides
- GitHub Learning Lab
- GitHub Skills

# Process:
1. Find documentation repo
2. Identify improvements
3. Fork repository
4. Make changes
5. Submit PR
6. Respond to feedback

# Areas to improve:
- Clarity
- Examples
- Completeness
- Accuracy
- Organization`,
        },
        {
          title: "Open Source Documentation",
          code: `# Contribute to:
- Project READMEs
- CONTRIBUTING.md
- API docs
- Tutorials
- Wikis

# Benefits:
- Help users
- Improve projects
- Learn more
- Build reputation
- Give back`,
        },
        {
          title: "Documentation Best Practices",
          bulletPoints: [
            "Be clear and concise",
            "Use examples",
            "Keep updated",
            "Follow style guides",
            "Test all code",
            "Get feedback",
            "Be consistent",
            "Think about users",
          ],
        },
      ],
    },
  ],
};

