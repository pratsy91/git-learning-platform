export const phase5Content = {
  1: [
    {
      title: "npm (Node.js) Registry",
      description:
        "GitHub Packages supports npm packages for Node.js projects. You can publish and install npm packages directly from GitHub.",
      examples: [
        {
          title: "Configure npm Registry",
          code: `# Set registry in .npmrc
@OWNER:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_TOKEN

# Or use npm config
npm config set @OWNER:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken YOUR_TOKEN`,
        },
        {
          title: "Package Naming",
          code: `# Package name format:
@OWNER/PACKAGE-NAME

# Example:
@myorg/my-package

# Must match:
- GitHub repository name (if linked)
- Organization or username`,
        },
        {
          title: "Package.json Configuration",
          code: `{
  "name": "@myorg/my-package",
  "version": "1.0.0",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
}`,
        },
      ],
    },
    {
      title: "Maven (Java) Registry",
      description:
        "Publish and consume Java packages using Maven with GitHub Packages.",
      examples: [
        {
          title: "Configure Maven Settings",
          code: `# ~/.m2/settings.xml
<settings>
  <servers>
    <server>
      <id>github</id>
      <username>YOUR_USERNAME</username>
      <password>YOUR_TOKEN</password>
    </server>
  </servers>
</settings>`,
        },
        {
          title: "pom.xml Configuration",
          code: `<project>
  <distributionManagement>
    <repository>
      <id>github</id>
      <name>GitHub Packages</name>
      <url>https://maven.pkg.github.com/OWNER/REPO</url>
    </repository>
  </distributionManagement>
</project>`,
        },
        {
          title: "Publish Maven Package",
          code: `# Build and publish
mvn clean install
mvn deploy`,
        },
      ],
    },
    {
      title: "NuGet (.NET) Registry",
      description:
        "Manage .NET packages with NuGet on GitHub Packages.",
      examples: [
        {
          title: "Configure NuGet Source",
          code: `# Add GitHub Packages source
nuget sources Add -Name "GitHub" \\
  -Source "https://nuget.pkg.github.com/OWNER/index.json" \\
  -UserName YOUR_USERNAME \\
  -Password YOUR_TOKEN`,
        },
        {
          title: "nuget.config",
          code: `<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
    <add key="github" value="https://nuget.pkg.github.com/OWNER/index.json" />
  </packageSources>
  <packageSourceCredentials>
    <github>
      <add key="Username" value="YOUR_USERNAME" />
      <add key="ClearTextPassword" value="YOUR_TOKEN" />
    </github>
  </packageSourceCredentials>
</configuration>`,
        },
        {
          title: "Publish NuGet Package",
          code: `# Create package
dotnet pack

# Publish
dotnet nuget push bin/Debug/*.nupkg \\
  --source "https://nuget.pkg.github.com/OWNER/index.json" \\
  --api-key YOUR_TOKEN`,
        },
      ],
    },
    {
      title: "RubyGems (Ruby) Registry",
      description:
        "Publish and install Ruby gems using GitHub Packages.",
      examples: [
        {
          title: "Configure Bundler",
          code: `# Gemfile
source "https://rubygems.pkg.github.com/OWNER" do
  gem "my-gem"
end

# Configure credentials
bundle config https://rubygems.pkg.github.com/OWNER USERNAME:TOKEN`,
        },
        {
          title: "Publish Gem",
          code: `# Build gem
gem build my-gem.gemspec

# Publish
gem push --key github --host https://rubygems.pkg.github.com/OWNER my-gem-1.0.0.gem`,
        },
      ],
    },
    {
      title: "Docker Container Registry",
      description:
        "Store and manage Docker container images with GitHub Container Registry (ghcr.io).",
      examples: [
        {
          title: "Login to GitHub Container Registry",
          code: `# Login with token
echo YOUR_TOKEN | docker login ghcr.io -u USERNAME --password-stdin

# Or use GitHub CLI
gh auth login
gh auth token | docker login ghcr.io -u USERNAME --password-stdin`,
        },
        {
          title: "Tag Docker Image",
          code: `# Tag image
docker tag my-image:latest ghcr.io/OWNER/my-image:latest

# Or with version
docker tag my-image:latest ghcr.io/OWNER/my-image:v1.0.0`,
        },
        {
          title: "Push Docker Image",
          code: `# Push to registry
docker push ghcr.io/OWNER/my-image:latest

# Push with version
docker push ghcr.io/OWNER/my-image:v1.0.0`,
        },
        {
          title: "Pull Docker Image",
          code: `# Pull image
docker pull ghcr.io/OWNER/my-image:latest

# Use in Dockerfile
FROM ghcr.io/OWNER/my-image:latest`,
        },
      ],
    },
    {
      title: "Container Registry Features",
      description:
        "GitHub Container Registry provides additional features for container management.",
      examples: [
        {
          title: "Package Visibility",
          code: `# Packages can be:
- Public: Visible to everyone
- Private: Only visible to authorized users

# Set in package settings
# Or via API`,
        },
        {
          title: "Package Linking",
          code: `# Link package to repository:
- Go to package page
- Click "Connect repository"
- Select repository
- Package is now linked`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Publishing Packages",
      description:
        "Publish packages to GitHub Packages using various methods depending on the package type.",
      examples: [
        {
          title: "Publish npm Package",
          code: `# Authenticate
npm login --scope=@OWNER --registry=https://npm.pkg.github.com

# Publish
npm publish

# Or with specific registry
npm publish --registry=https://npm.pkg.github.com`,
        },
        {
          title: "Publish Docker Image",
          code: `# Build image
docker build -t ghcr.io/OWNER/my-image:latest .

# Push
docker push ghcr.io/OWNER/my-image:latest`,
        },
        {
          title: "Publish via GitHub Actions",
          code: `# .github/workflows/publish.yml
name: Publish Package

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: $\{{ secrets.GITHUB_TOKEN }}`,
        },
      ],
    },
    {
      title: "Installing Packages",
      description:
        "Install packages from GitHub Packages in your projects.",
      examples: [
        {
          title: "Install npm Package",
          code: `# Configure .npmrc first
@OWNER:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_TOKEN

# Install
npm install @OWNER/package-name`,
        },
        {
          title: "Install Maven Package",
          code: `# Add dependency in pom.xml
<dependency>
  <groupId>com.github.OWNER</groupId>
  <artifactId>package-name</artifactId>
  <version>1.0.0</version>
</dependency>

# Install
mvn install`,
        },
        {
          title: "Install NuGet Package",
          code: `# Add package reference
dotnet add package MyPackage --version 1.0.0

# Or in .csproj
<PackageReference Include="MyPackage" Version="1.0.0" />`,
        },
        {
          title: "Pull Docker Image",
          code: `# Login first
docker login ghcr.io -u USERNAME -p TOKEN

# Pull
docker pull ghcr.io/OWNER/image-name:tag`,
        },
      ],
    },
    {
      title: "Package Permissions",
      description:
        "Control who can access and manage your packages.",
      examples: [
        {
          title: "Repository Packages",
          code: `# Packages linked to repository:
- Inherit repository permissions
- Same visibility as repository
- Repository collaborators can manage`,
        },
        {
          title: "Organization Packages",
          code: `# Organization packages:
- Set organization-wide permissions
- Control member access
- Manage via organization settings`,
        },
        {
          title: "User Packages",
          code: `# User packages:
- Private by default
- Can be made public
- User controls access`,
        },
        {
          title: "Manage Permissions",
          code: `# Steps:
1. Go to package page
2. Click "Package settings"
3. Manage access:
   - Add collaborators
   - Set visibility
   - Configure permissions`,
        },
      ],
    },
    {
      title: "Package Versioning",
      description:
        "Version your packages following semantic versioning or custom schemes.",
      examples: [
        {
          title: "Semantic Versioning",
          code: `# Format: MAJOR.MINOR.PATCH
1.0.0  # Initial release
1.0.1  # Patch (bug fixes)
1.1.0  # Minor (new features)
2.0.0  # Major (breaking changes)

# Pre-release versions
1.0.0-alpha.1
1.0.0-beta.1
1.0.0-rc.1`,
        },
        {
          title: "Version Tags",
          code: `# Tag versions in Git
git tag v1.0.0
git push origin v1.0.0

# Link to package version
# Package version matches Git tag`,
        },
        {
          title: "Latest Version",
          code: `# Latest version:
- Automatically determined
- Based on semantic versioning
- Can be overridden manually`,
        },
      ],
    },
    {
      title: "Package Deletion and Restoration",
      description:
        "Manage package lifecycle including deletion and restoration.",
      examples: [
        {
          title: "Delete Package Version",
          code: `# Steps:
1. Go to package page
2. Click version
3. Click "Delete version"
4. Confirm deletion

# Deleted versions:
- Removed from registry
- Cannot be restored
- Download links break`,
        },
        {
          title: "Delete Entire Package",
          code: `# Steps:
1. Go to package page
2. Click "Package settings"
3. Scroll to "Danger Zone"
4. Click "Delete this package"
5. Type package name to confirm

# ⚠️ Warning: Cannot be undone!`,
        },
        {
          title: "Restore Deleted Package",
          code: `# Limited restoration:
- Only for recently deleted packages
- Within retention period
- Contact GitHub support if needed

# Best practice:
- Use versioning instead of deletion
- Create new versions for updates`,
        },
      ],
    },
    {
      title: "Package Billing",
      description:
        "Understand billing and storage limits for GitHub Packages.",
      examples: [
        {
          title: "Free Tier Limits",
          code: `# Free accounts:
- 500 MB storage
- 1 GB data transfer/month

# Public repositories:
- Unlimited storage
- Unlimited data transfer`,
        },
        {
          title: "Paid Plans",
          code: `# GitHub Pro:
- 2 GB storage
- 2 GB data transfer/month
- Additional storage: $0.50/GB/month

# GitHub Team:
- 50 GB storage
- 50 GB data transfer/month

# GitHub Enterprise:
- Custom limits
- Contact sales`,
        },
        {
          title: "View Usage",
          code: `# Check usage:
Settings > Billing > Packages

# View:
- Storage used
- Data transfer used
- Cost breakdown`,
        },
        {
          title: "Optimize Storage",
          code: `# Tips:
- Delete old/unused versions
- Use Docker layer caching
- Compress packages when possible
- Monitor package sizes`,
        },
      ],
    },
  ],
  3: [
    {
      title: "Publishing via Actions",
      description:
        "Automate package publishing using GitHub Actions workflows.",
      examples: [
        {
          title: "Publish npm Package",
          code: `name: Publish npm Package

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://npm.pkg.github.com'
          scope: '@OWNER'
      - run: npm ci
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: $\{{ secrets.GITHUB_TOKEN }}`,
        },
        {
          title: "Publish Docker Image",
          code: `name: Publish Docker Image

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Login to GitHub Container Registry
        uses: docker/login-action@v2
        with:
          registry: ghcr.io
          username: $\{{ github.actor }}
          password: $\{{ secrets.GITHUB_TOKEN }}
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: ghcr.io/$\{{ github.repository }}/my-image:$\{{ github.ref_name }}`,
        },
        {
          title: "Publish Maven Package",
          code: `name: Publish Maven Package

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-java@v3
        with:
          java-version: '17'
          distribution: 'temurin'
      - name: Publish to GitHub Packages
        run: mvn deploy
        env:
          GITHUB_TOKEN: $\{{ secrets.GITHUB_TOKEN }}`,
        },
      ],
    },
    {
      title: "Installing in Workflows",
      description:
        "Install packages from GitHub Packages in your CI/CD workflows.",
      examples: [
        {
          title: "Install npm Package",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://npm.pkg.github.com'
          scope: '@OWNER'
      - name: Create .npmrc
        run: |
          echo "@OWNER:registry=https://npm.pkg.github.com" >> .npmrc
          echo "//npm.pkg.github.com/:_authToken=$\{{ secrets.GITHUB_TOKEN }}" >> .npmrc
      - run: npm install @OWNER/package-name`,
        },
        {
          title: "Pull Docker Image",
          code: `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Login to GitHub Container Registry
        uses: docker/login-action@v2
        with:
          registry: ghcr.io
          username: $\{{ github.actor }}
          password: $\{{ secrets.GITHUB_TOKEN }}
      - name: Pull image
        run: docker pull ghcr.io/OWNER/my-image:latest
      - name: Run tests
        run: docker run ghcr.io/OWNER/my-image:latest npm test`,
        },
        {
          title: "Use Maven Package",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-java@v3
        with:
          java-version: '17'
      - name: Configure Maven
        run: |
          mkdir -p ~/.m2
          echo '<settings><servers><server><id>github</id><username>$\{{ github.actor }}</username><password>$\{{ secrets.GITHUB_TOKEN }}</password></server></servers></settings>' > ~/.m2/settings.xml
      - run: mvn install`,
        },
      ],
    },
    {
      title: "Package Caching",
      description:
        "Cache packages in workflows to speed up builds and reduce bandwidth.",
      examples: [
        {
          title: "Cache npm Packages",
          code: `steps:
  - uses: actions/checkout@v3
  - uses: actions/setup-node@v3
    with:
      node-version: '18'
      cache: 'npm'
  - run: npm ci
  # npm cache is automatically used`,
        },
        {
          title: "Cache Docker Layers",
          code: `steps:
  - name: Build with cache
    uses: docker/build-push-action@v4
    with:
      context: .
      cache-from: type=registry,ref=ghcr.io/OWNER/my-image:buildcache
      cache-to: type=registry,ref=ghcr.io/OWNER/my-image:buildcache,mode=max`,
        },
        {
          title: "Cache Maven Dependencies",
          code: `steps:
  - uses: actions/checkout@v3
  - uses: actions/setup-java@v3
  - uses: actions/cache@v3
    with:
      path: ~/.m2
      key: $\{{ runner.os }}-m2-$\{{ hashFiles('**/pom.xml') }}
  - run: mvn install`,
        },
      ],
    },
  ],
};

