export const phase10Content = {
  1: [
    {
      title: "Project Boards",
      description:
        "Classic project boards provide a Kanban-style view for tracking work across repositories.",
      examples: [
        {
          title: "Create Project Board",
          code: `# Steps:
1. Repository > Projects tab
2. Click "New project"
3. Choose "Classic project"
4. Enter project name
5. Choose template:
   - Basic kanban
   - Automated kanban
   - Bug triage
6. Create project`,
        },
        {
          title: "Project Board Types",
          code: `# Repository project:
- Tied to single repository
- Access via repository Projects tab
- Repository collaborators can access

# Organization project:
- Tied to organization
- Can span multiple repositories
- Organization members can access

# User project:
- Personal project
- Can include any repositories you have access to`,
        },
        {
          title: "Project Board Layout",
          code: `# Classic board structure:
- Columns (e.g., To Do, In Progress, Done)
- Cards (issues, pull requests, notes)
- Drag and drop between columns
- Filter and search capabilities`,
        },
      ],
    },
    {
      title: "Columns and Cards",
      description:
        "Organize work using columns and cards in classic project boards.",
      examples: [
        {
          title: "Add Columns",
          code: `# Steps:
1. Open project board
2. Click "+" at top of column
3. Enter column name
4. Add column

# Default columns:
- To do
- In progress
- Done

# Customize as needed`,
        },
        {
          title: "Card Types",
          code: `# Cards can be:
- Issues: From repositories
- Pull requests: From repositories
- Notes: Standalone text cards

# Add cards:
- Drag issues/PRs from sidebar
- Click "+" in column
- Create note card`,
        },
        {
          title: "Move Cards",
          code: `# Drag and drop:
1. Click and hold card
2. Drag to target column
3. Drop to move

# Or use keyboard:
- Select card
- Use arrow keys to move
- Enter to confirm`,
        },
        {
          title: "Card Details",
          code: `# View card:
- Click card to open details
- See issue/PR information
- Add comments
- Assign labels
- Link to milestones

# Edit note cards:
- Click note card
- Edit content inline`,
        },
      ],
    },
    {
      title: "Automation",
      description:
        "Automate card movement and actions in classic project boards.",
      examples: [
        {
          title: "Enable Automation",
          code: `# Steps:
1. Project board > Settings
2. Enable automation
3. Configure rules:
   - Move cards when issues/PRs are closed
   - Move cards when labels are added
   - Move cards when assignees change
4. Save automation`,
        },
        {
          title: "Automation Rules",
          code: `# Available rules:
- When issue/PR is closed → Move to "Done"
- When issue/PR is reopened → Move to "In Progress"
- When label "bug" is added → Move to "Bug Triage"
- When assignee is added → Move to "In Progress"
- When milestone is added → Move to specific column`,
        },
        {
          title: "Automated Kanban Template",
          code: `# Pre-configured automation:
- To do: New issues/PRs
- In progress: Assigned issues/PRs
- Done: Closed issues/PRs

# Automatically moves cards
# Based on issue/PR state`,
        },
        {
          title: "Custom Automation",
          code: `# Create custom rules:
1. Settings > Automation
2. Add rule
3. Configure:
   - Trigger (event)
   - Condition (if needed)
   - Action (move card)
4. Save rule`,
        },
      ],
    },
    {
      title: "Project Templates",
      description:
        "Use templates to quickly create project boards with pre-configured columns and automation.",
      examples: [
        {
          title: "Built-in Templates",
          code: `# Available templates:
- Basic kanban: Simple 3-column board
- Automated kanban: With automation rules
- Bug triage: For bug management
- Project planning: For planning work

# Choose when creating project`,
        },
        {
          title: "Create Template",
          code: `# Steps:
1. Create project board
2. Configure columns
3. Set up automation
4. Settings > Save as template
5. Enter template name
6. Save template

# Template available for future projects`,
        },
        {
          title: "Use Template",
          code: `# When creating project:
1. Click "New project"
2. Choose "Classic project"
3. Select template
4. Project created with template settings`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Project Creation",
      description:
        "Create new GitHub Projects (beta) for modern project management.",
      examples: [
        {
          title: "Create Repository Project",
          code: `# Steps:
1. Repository > Projects tab
2. Click "New project"
3. Choose "New project (beta)"
4. Enter project name
5. Choose visibility:
   - Public
   - Private
6. Create project`,
        },
        {
          title: "Create Organization Project",
          code: `# Steps:
1. Organization > Projects tab
2. Click "New project"
3. Enter project name
4. Choose visibility
5. Create project`,
        },
        {
          title: "Project Settings",
          code: `# Configure project:
- Name and description
- Visibility (public/private)
- Read/write permissions
- Project fields
- Views
- Templates`,
        },
      ],
    },
    {
      title: "Views - Table",
      description:
        "Table view provides a spreadsheet-like interface for managing project items.",
      examples: [
        {
          title: "Table View Features",
          code: `# Table view includes:
- Rows: Issues, pull requests, draft items
- Columns: Fields (status, assignee, labels, etc.)
- Sorting: By any column
- Filtering: By field values
- Grouping: By field values
- Bulk operations: Select multiple items`,
        },
        {
          title: "Table Operations",
          code: `# In table view:
- Click cell to edit
- Drag rows to reorder
- Click column header to sort
- Use filters to narrow down
- Group by field to organize
- Bulk edit multiple items`,
        },
        {
          title: "Table Customization",
          code: `# Customize table:
- Add/remove columns
- Reorder columns
- Resize columns
- Hide/show fields
- Set default sort`,
        },
      ],
    },
    {
      title: "Views - Board",
      description:
        "Board view provides a Kanban-style interface similar to classic projects.",
      examples: [
        {
          title: "Board View Layout",
          code: `# Board view:
- Columns: Based on field values (e.g., Status)
- Cards: Project items
- Drag and drop: Move between columns
- Filtering: Show specific items
- Grouping: Additional organization`,
        },
        {
          title: "Board Columns",
          code: `# Columns are based on fields:
- Status field: To do, In progress, Done
- Priority field: Low, Medium, High
- Custom field: Any field with options

# Configure in view settings`,
        },
        {
          title: "Board Operations",
          code: `# In board view:
- Drag cards between columns
- Click card to view details
- Filter by field values
- Group by additional fields
- Search for items`,
        },
      ],
    },
    {
      title: "Views - Roadmap",
      description:
        "Roadmap view provides a timeline view for tracking work over time.",
      examples: [
        {
          title: "Roadmap View Features",
          code: `# Roadmap view shows:
- Timeline: Horizontal axis
- Items: Placed on timeline
- Iterations: Time periods
- Dependencies: Links between items
- Milestones: Major goals`,
        },
        {
          title: "Roadmap Setup",
          code: `# To use roadmap:
1. Create iterations
2. Assign items to iterations
3. Set start/end dates
4. View on timeline

# Items appear on timeline
# Based on iteration or date fields`,
        },
        {
          title: "Roadmap Navigation",
          code: `# Navigate roadmap:
- Zoom in/out
- Pan left/right
- Scroll to see more
- Click items for details
- Filter by field values`,
        },
      ],
    },
    {
      title: "Fields and Custom Fields",
      description:
        "Use fields to track metadata and create custom fields for specific needs.",
      examples: [
        {
          title: "Built-in Fields",
          code: `# Default fields:
- Title: Item name
- Assignees: Who's working on it
- Status: Current state
- Labels: Categorization
- Repository: Source repository
- Milestone: Linked milestone
- Iteration: Time period
- Priority: Urgency level`,
        },
        {
          title: "Create Custom Field",
          code: `# Steps:
1. Project > Settings > Fields
2. Click "New field"
3. Choose field type:
   - Text
   - Number
   - Date
   - Single select
   - Iteration
4. Configure field:
   - Name
   - Options (for select)
   - Default value
5. Add field`,
        },
        {
          title: "Field Types",
          code: `# Text field:
- Single line text
- Multi-line text
- For descriptions, notes

# Number field:
- Integer or decimal
- For estimates, scores

# Date field:
- Date picker
- For deadlines, start dates

# Single select:
- Dropdown options
- For status, priority, type

# Iteration:
- Time periods
- For sprint planning`,
        },
        {
          title: "Use Fields",
          code: `# Set field values:
- Click field in table view
- Edit inline
- Use bulk edit for multiple items
- Set default values
- Filter by field values`,
        },
      ],
    },
    {
      title: "Iterations",
      description:
        "Use iterations to organize work into time periods like sprints or milestones.",
      examples: [
        {
          title: "Create Iteration",
          code: `# Steps:
1. Project > Settings > Iterations
2. Click "New iteration"
3. Configure:
   - Name (e.g., "Sprint 1")
   - Start date
   - End date
   - Description
4. Create iteration`,
        },
        {
          title: "Assign Items to Iterations",
          code: `# Methods:
- Drag item to iteration in roadmap
- Set iteration field in table view
- Bulk assign multiple items
- Use filters to find items

# Items show in iteration
# On roadmap view`,
        },
        {
          title: "Iteration Planning",
          code: `# Plan iteration:
1. Create iteration
2. Assign items
3. Set capacity (optional)
4. Track progress
5. Review at end`,
        },
        {
          title: "Iteration Insights",
          code: `# View iteration metrics:
- Items completed
- Items in progress
- Velocity trends
- Burndown charts`,
        },
      ],
    },
    {
      title: "Insights",
      description:
        "Use insights to track project progress and team performance.",
      examples: [
        {
          title: "Project Insights",
          code: `# Available insights:
- Burndown: Work remaining over time
- Velocity: Items completed per iteration
- Status distribution: Items by status
- Assignee workload: Work per person
- Repository breakdown: Items by repo`,
        },
        {
          title: "View Insights",
          code: `# Steps:
1. Project > Insights tab
2. Choose insight type
3. Configure filters
4. View charts and metrics

# Insights update automatically
# Based on project data`,
        },
        {
          title: "Burndown Chart",
          code: `# Shows:
- Total items over time
- Items completed
- Items remaining
- Trend line

# Useful for:
- Sprint planning
- Progress tracking
- Velocity estimation`,
        },
        {
          title: "Velocity Chart",
          code: `# Shows:
- Items completed per iteration
- Trend over time
- Average velocity

# Useful for:
- Capacity planning
- Sprint estimation
- Performance tracking`,
        },
      ],
    },
    {
      title: "Project Templates",
      description:
        "Use templates to quickly create projects with pre-configured fields and views.",
      examples: [
        {
          title: "Built-in Templates",
          code: `# Available templates:
- Basic: Simple project setup
- Kanban: Board view with status
- Bug triage: For bug management
- Team sprint: With iterations
- Feature planning: For features

# Choose when creating project`,
        },
        {
          title: "Create Template",
          code: `# Steps:
1. Create and configure project
2. Set up fields
3. Create views
4. Settings > Save as template
5. Enter template name
6. Add description
7. Save template

# Template available for future projects`,
        },
        {
          title: "Use Template",
          code: `# When creating project:
1. Click "New project"
2. Choose "New project (beta)"
3. Select template
4. Project created with template settings

# Can customize after creation`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Milestone Creation",
      description:
        "Create milestones to track progress toward specific goals.",
      examples: [
        {
          title: "Create Milestone",
          code: `# Steps:
1. Repository > Issues > Milestones
2. Click "New milestone"
3. Enter:
   - Title
   - Description (optional)
   - Due date (optional)
4. Create milestone`,
        },
        {
          title: "Milestone Details",
          code: `# Milestone includes:
- Title: Name of milestone
- Description: What it's for
- Due date: Target completion
- Progress: % complete
- Open/closed issues count
- Linked issues and PRs`,
        },
        {
          title: "Milestone Best Practices",
          bulletPoints: [
            "Use clear, descriptive titles",
            "Set realistic due dates",
            "Add descriptions for context",
            "Link relevant issues and PRs",
            "Review progress regularly",
            "Close when complete",
          ],
        },
      ],
    },
    {
      title: "Milestone Management",
      description:
        "Manage milestones throughout their lifecycle.",
      examples: [
        {
          title: "Edit Milestone",
          code: `# Steps:
1. Go to milestone page
2. Click "Edit"
3. Update:
   - Title
   - Description
   - Due date
4. Save changes`,
        },
        {
          title: "Link Issues to Milestone",
          code: `# Methods:
- When creating issue: Select milestone
- Edit issue: Set milestone field
- Bulk edit: Select multiple issues
- Via API: Set milestone field

# Issues appear on milestone page`,
        },
        {
          title: "Close Milestone",
          code: `# Steps:
1. Go to milestone page
2. Click "Close milestone"
3. Confirm

# Closed milestones:
- Still visible
- Show as complete
- Can be reopened`,
        },
        {
          title: "Delete Milestone",
          code: `# Steps:
1. Go to milestone page
2. Click "Delete milestone"
3. Confirm

# ⚠️ Warning:
# Unlinks all issues
# Cannot be undone`,
        },
      ],
    },
    {
      title: "Progress Tracking",
      description:
        "Track milestone progress using built-in metrics and visualizations.",
      examples: [
        {
          title: "Progress Indicator",
          code: `# Milestone shows:
- Progress bar: % complete
- Open issues: Count
- Closed issues: Count
- Completion percentage

# Calculated automatically
# Based on linked issues`,
        },
        {
          title: "Milestone Page",
          code: `# Milestone page shows:
- Description
- Due date
- Progress bar
- Open issues list
- Closed issues list
- Statistics

# Filter issues:
- By label
- By assignee
- By state`,
        },
        {
          title: "Track Progress",
          code: `# Monitor milestone:
- Check progress regularly
- Review open issues
- Update due dates if needed
- Close completed issues
- Add new issues as needed`,
        },
      ],
    },
    {
      title: "Milestone Linking",
      description:
        "Link issues and pull requests to milestones for better organization.",
      examples: [
        {
          title: "Link Issue to Milestone",
          code: `# When creating issue:
1. Create issue
2. In milestone field
3. Select milestone
4. Save issue

# Or edit existing issue:
1. Open issue
2. Edit milestone field
3. Select milestone`,
        },
        {
          title: "Bulk Link Issues",
          code: `# Steps:
1. Go to Issues page
2. Select multiple issues
3. Click "Milestone"
4. Select milestone
5. Apply to all selected

# All issues linked to milestone`,
        },
        {
          title: "Milestone Filtering",
          code: `# Filter by milestone:
- Issues page: Filter by milestone
- Milestone page: See all linked issues
- Search: milestone:"Milestone Name"

# Useful for:
- Sprint planning
- Release tracking
- Feature completion`,
        },
        {
          title: "Milestone in Projects",
          code: `# In new projects:
- Milestone is a field
- Can filter by milestone
- Can group by milestone
- Shows in roadmap view

# Link items to milestones
# For better organization`,
        },
      ],
    },
  ],
  4: [
    {
      title: "Label Management",
      description:
        "Create and manage labels to categorize issues and pull requests.",
      examples: [
        {
          title: "Create Label",
          code: `# Steps:
1. Repository > Issues > Labels
2. Click "New label"
3. Enter:
   - Label name
   - Description (optional)
   - Color
4. Create label`,
        },
        {
          title: "Edit Label",
          code: `# Steps:
1. Go to Labels page
2. Click label
3. Click "Edit"
4. Update:
   - Name
   - Description
   - Color
5. Save changes`,
        },
        {
          title: "Delete Label",
          code: `# Steps:
1. Go to Labels page
2. Click label
3. Click "Delete"
4. Confirm

# ⚠️ Removes label from all issues
# Cannot be undone`,
        },
        {
          title: "Label Organization",
          code: `# Organize labels:
- Use prefixes: bug/, feature/, priority:
- Group by category
- Use consistent naming
- Document in README or wiki

# Examples:
- bug/critical
- feature/enhancement
- priority/high`,
        },
      ],
    },
    {
      title: "Label Colors and Descriptions",
      description:
        "Customize label appearance and add descriptions for clarity.",
      examples: [
        {
          title: "Label Colors",
          code: `# Choose color:
- Click color picker
- Choose from palette
- Or enter hex code
- Preview before saving

# Color coding:
- Red: Critical/urgent
- Orange: Important
- Yellow: Medium priority
- Green: Good to have
- Blue: Information
- Purple: Custom category`,
        },
        {
          title: "Label Descriptions",
          code: `# Add description:
- Explain label purpose
- When to use it
- Examples
- Related labels

# Description shows:
- In label tooltip
- On label page
- When selecting label`,
        },
        {
          title: "Color Best Practices",
          bulletPoints: [
            "Use consistent color scheme",
            "Red for urgent/critical",
            "Green for positive/good",
            "Blue for informational",
            "Use high contrast for readability",
            "Consider colorblind accessibility",
          ],
        },
      ],
    },
    {
      title: "Label Automation",
      description:
        "Automate label application using GitHub Actions and other tools.",
      examples: [
        {
          title: "Automate with Actions",
          code: `# .github/workflows/label.yml
name: Auto Label

on:
  issues:
    types: [opened]
  pull_request:
    types: [opened]

jobs:
  label:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/labeler@v4
        with:
          repo-token: $\{{ secrets.GITHUB_TOKEN }}
          configuration-path: .github/labeler.yml`,
        },
        {
          title: "Labeler Configuration",
          code: `# .github/labeler.yml
bug:
  - changed-files:
      - any-glob-to-any-file: '**/*.js'
      - any-glob-to-any-file: '**/*.ts'
  - head-branch:
      - 'bug/**'

feature:
  - head-branch:
      - 'feature/**'
  - changed-files:
      - any-glob-to-any-file: '**/features/**'`,
        },
        {
          title: "Auto-label by Title",
          code: `# Label based on issue title
- name: Label by title
  uses: actions/labeler@v4
  with:
    sync-labels: true
    configuration-path: .github/labeler.yml

# .github/labeler.yml
bug:
  - title: '.*[Bb]ug.*'
feature:
  - title: '.*[Ff]eature.*'`,
        },
        {
          title: "Auto-label by File Changes",
          code: `# Label based on changed files
# .github/labeler.yml
documentation:
  - changed-files:
      - any-glob-to-any-file: '**/*.md'
      - any-glob-to-any-file: '**/docs/**'

frontend:
  - changed-files:
      - any-glob-to-any-file: '**/*.jsx'
      - any-glob-to-any-file: '**/*.tsx'
      - any-glob-to-any-file: '**/src/**'`,
        },
        {
          title: "Label on Comment",
          code: `# Label when specific comment added
# .github/workflows/label-comment.yml
on:
  issue_comment:
    types: [created]

jobs:
  label:
    if: contains(github.event.comment.body, '/label')
    runs-on: ubuntu-latest
    steps:
      - uses: actions-ecosystem/action-add-labels@v1
        with:
          labels: $\{{ github.event.comment.body }}
          github_token: $\{{ secrets.GITHUB_TOKEN }}`,
        },
      ],
    },
  ],
};

