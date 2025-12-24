export const phase13Content = {
  1: [
    {
      title: "Enterprise Accounts",
      description:
        "GitHub Enterprise Cloud provides enterprise-grade features for large organizations.",
      examples: [
        {
          title: "Enterprise Account Setup",
          code: `# Steps:
1. Contact GitHub Sales
2. Choose Enterprise Cloud plan
3. Set up enterprise account
4. Configure initial settings
5. Add organizations
6. Invite members

# Enterprise account features:
- Centralized billing
- Organization management
- Enterprise policies
- Advanced security
- Support options`,
        },
        {
          title: "Enterprise Account Structure",
          code: `# Hierarchy:
Enterprise Account
  ├── Organization 1
  │   ├── Repository 1
  │   └── Repository 2
  ├── Organization 2
  └── Organization 3

# Enterprise owner manages:
- All organizations
- Billing
- Policies
- Settings`,
        },
        {
          title: "Enterprise Account Benefits",
          code: `# Benefits:
- Unified billing
- Centralized management
- Enterprise support
- Advanced security
- Compliance features
- Audit logs
- SAML SSO
- IP allow lists`,
        },
      ],
    },
    {
      title: "Organization Management",
      description:
        "Manage multiple organizations under an enterprise account.",
      examples: [
        {
          title: "Create Organizations",
          code: `# Steps:
1. Enterprise settings
2. Organizations
3. New organization
4. Configure:
   - Name
   - Billing
   - Settings
5. Create organization

# Organizations can be:
- Created by enterprise owner
- Transferred to enterprise
- Managed centrally`,
        },
        {
          title: "Organization Settings",
          code: `# Enterprise-level settings:
- Member management
- Repository permissions
- Team structure
- Security policies
- Billing allocation
- Access control`,
        },
        {
          title: "Member Management",
          code: `# Manage members:
- Add/remove members
- Assign roles
- Manage teams
- Set permissions
- View activity
- Export member list`,
        },
      ],
    },
    {
      title: "Billing and Usage",
      description:
        "Monitor and manage billing across the enterprise account.",
      examples: [
        {
          title: "Enterprise Billing",
          code: `# Billing features:
- Unified billing
- Per-organization allocation
- Usage tracking
- Invoice management
- Payment methods
- Billing history

# Access:
Enterprise settings > Billing`,
        },
        {
          title: "Usage Tracking",
          code: `# Track usage:
- Active users
- Repository count
- Storage usage
- Actions minutes
- Packages storage
- Data transfer

# View per organization
# Or enterprise-wide`,
        },
        {
          title: "Billing Allocation",
          code: `# Allocate costs:
- Per organization
- By department
- By team
- Custom allocation

# Useful for:
- Cost tracking
- Budget management
- Chargeback`,
        },
        {
          title: "Billing Reports",
          code: `# Generate reports:
- Usage reports
- Cost breakdown
- Invoice history
- Export data
- Custom date ranges

# Export formats:
- CSV
- PDF
- JSON`,
        },
      ],
    },
    {
      title: "Audit Logs",
      description:
        "Track all enterprise activity with comprehensive audit logs.",
      examples: [
        {
          title: "Access Audit Logs",
          code: `# Steps:
1. Enterprise settings
2. Audit log
3. View events
4. Filter and search
5. Export logs

# Available to:
- Enterprise owners
- Auditors (if configured)`,
        },
        {
          title: "Audit Log Events",
          code: `# Tracked events:
- User actions
- Repository changes
- Organization changes
- Team modifications
- Permission changes
- Security events
- Billing changes
- Policy changes`,
        },
        {
          title: "Audit Log Filters",
          code: `# Filter by:
- Date range
- Actor (user)
- Organization
- Repository
- Action type
- IP address
- Location

# Search:
- Free text search
- Advanced queries
- Export results`,
        },
        {
          title: "Audit Log Retention",
          code: `# Retention:
- Standard: 90 days
- Enterprise: Configurable
- Export for long-term storage
- Compliance requirements

# Export formats:
- JSON
- CSV
- API access`,
        },
      ],
    },
    {
      title: "Enterprise Policies",
      description:
        "Set and enforce policies across all organizations.",
      examples: [
        {
          title: "Policy Types",
          code: `# Available policies:
- Repository creation
- Repository visibility
- Base permissions
- Two-factor authentication
- SSH certificate authorities
- Email notifications
- IP allow lists
- OAuth app access`,
        },
        {
          title: "Repository Policies",
          code: `# Repository policies:
- Allow/disallow creation
- Default visibility
- Force private repositories
- Require templates
- Enforce naming conventions

# Apply to:
- All organizations
- Specific organizations
- New organizations only`,
        },
        {
          title: "Security Policies",
          code: `# Security policies:
- Require 2FA
- Enforce SAML SSO
- IP allow lists
- SSH certificate requirements
- OAuth app restrictions
- Token expiration

# Enforced across:
- All organizations
- All members
- All repositories`,
        },
        {
          title: "Policy Enforcement",
          code: `# Enforcement:
- Automatic enforcement
- Policy violations blocked
- Notifications sent
- Audit log entries
- Compliance reporting

# Override options:
- Enterprise owner can override
- Temporary exceptions
- Policy exemptions`,
        },
      ],
    },
  ],
  2: [
    {
      title: "Self-Hosted Installation",
      description:
        "Install and configure GitHub Enterprise Server on your own infrastructure.",
      examples: [
        {
          title: "Installation Requirements",
          code: `# Hardware requirements:
- CPU: 2-16 cores (depending on users)
- RAM: 16-128 GB
- Storage: 250 GB - 10 TB
- Network: 1 Gbps recommended

# Software requirements:
- Virtualization platform
- Supported OS (Ubuntu, RHEL, etc.)
- SSL certificate
- DNS configuration`,
        },
        {
          title: "Installation Methods",
          code: `# Installation options:
- Virtual machine (VMware, Hyper-V)
- Cloud instance (AWS, Azure, GCP)
- Physical server
- Docker (limited support)

# Download:
- GitHub Enterprise Server ISO
- Or cloud image
- License file required`,
        },
        {
          title: "Initial Setup",
          code: `# Setup process:
1. Boot from ISO/image
2. Configure network
3. Set hostname
4. Create admin account
5. Upload license
6. Configure SSL
7. Complete setup wizard

# Access:
https://your-github-instance.com`,
        },
        {
          title: "Configuration",
          code: `# Initial configuration:
- Admin account
- SSL certificate
- SMTP settings
- Backup configuration
- Monitoring setup
- High availability (optional)`,
        },
      ],
    },
    {
      title: "High Availability",
      description:
        "Set up high availability for GitHub Enterprise Server to ensure uptime.",
      examples: [
        {
          title: "HA Architecture",
          code: `# HA setup:
- Primary instance
- Replica instance(s)
- Shared storage
- Load balancer
- Failover mechanism

# Benefits:
- Automatic failover
- Zero downtime upgrades
- Disaster recovery
- Load distribution`,
        },
        {
          title: "Replica Configuration",
          code: `# Setup replica:
1. Install replica instance
2. Configure replication
3. Set up shared storage
4. Configure load balancer
5. Test failover

# Replication:
- Real-time data sync
- Automatic failover
- Manual promotion`,
        },
        {
          title: "Load Balancing",
          code: `# Load balancer:
- Distribute traffic
- Health checks
- SSL termination
- Session affinity
- Failover routing

# Supported:
- HAProxy
- F5
- AWS ELB
- Azure Load Balancer`,
        },
        {
          title: "Failover Process",
          code: `# Automatic failover:
1. Primary fails
2. Health check fails
3. Load balancer routes to replica
4. Replica promoted to primary
5. Services continue

# Manual failover:
- Promote replica
- Update DNS
- Verify services`,
        },
      ],
    },
    {
      title: "Backup and Restore",
      description:
        "Implement backup and restore procedures for GitHub Enterprise Server.",
      examples: [
        {
          title: "Backup Configuration",
          code: `# Configure backups:
1. Management console
2. Backup settings
3. Configure:
   - Backup location
   - Schedule
   - Retention
   - Encryption
4. Enable backups

# Backup includes:
- Repository data
- User accounts
- Settings
- Configuration`,
        },
        {
          title: "Backup Types",
          code: `# Backup types:
- Full backup: Complete system
- Incremental: Changes only
- Snapshot: Point-in-time

# Schedule:
- Daily backups
- Weekly full backups
- Custom schedule
- On-demand backups`,
        },
        {
          title: "Backup Storage",
          code: `# Storage options:
- Network share (NFS, SMB)
- Cloud storage (S3, Azure Blob)
- Local storage
- Tape backup

# Requirements:
- Secure access
- Encryption
- Off-site storage
- Versioning`,
        },
        {
          title: "Restore Process",
          code: `# Restore steps:
1. Stop services
2. Restore from backup
3. Verify data
4. Start services
5. Test functionality

# Restore options:
- Full restore
- Selective restore
- Point-in-time restore`,
        },
        {
          title: "Backup Best Practices",
          bulletPoints: [
            "Regular automated backups",
            "Test restore procedures",
            "Store backups off-site",
            "Encrypt backup data",
            "Monitor backup status",
            "Document procedures",
            "Regular restore tests",
          ],
        },
      ],
    },
    {
      title: "Upgrades",
      description:
        "Upgrade GitHub Enterprise Server to newer versions.",
      examples: [
        {
          title: "Upgrade Planning",
          code: `# Before upgrading:
1. Review release notes
2. Check compatibility
3. Backup system
4. Test in staging
5. Plan maintenance window
6. Notify users

# Upgrade types:
- Patch releases
- Feature releases
- Major versions`,
        },
        {
          title: "Upgrade Process",
          code: `# Upgrade steps:
1. Download upgrade package
2. Upload to instance
3. Start upgrade
4. Monitor progress
5. Verify after upgrade
6. Test functionality

# Methods:
- Web UI upgrade
- Command line upgrade
- API upgrade`,
        },
        {
          title: "Zero-Downtime Upgrades",
          code: `# With HA:
1. Upgrade replica first
2. Test replica
3. Failover to replica
4. Upgrade old primary
5. Re-enable replication

# Benefits:
- No service interruption
- Rollback capability
- Testing before switch`,
        },
        {
          title: "Rollback",
          code: `# If upgrade fails:
1. Stop services
2. Restore from backup
3. Or failover to replica
4. Investigate issues
5. Plan re-upgrade

# Prevention:
- Test in staging
- Have backup ready
- Use HA setup`,
        },
      ],
    },
    {
      title: "Administration",
      description:
        "Administer GitHub Enterprise Server instances.",
      examples: [
        {
          title: "Management Console",
          code: `# Access console:
https://your-instance/admin

# Features:
- System monitoring
- User management
- Repository management
- Settings configuration
- Backup management
- Logs and diagnostics`,
        },
        {
          title: "User Management",
          code: `# Manage users:
- Create accounts
- Suspend/unsuspend
- Reset passwords
- Manage permissions
- View activity
- Export user data

# Authentication:
- Built-in authentication
- LDAP integration
- SAML SSO
- OAuth`,
        },
        {
          title: "Repository Management",
          code: `# Manage repositories:
- Create repositories
- Transfer repositories
- Archive repositories
- Delete repositories
- View statistics
- Manage permissions`,
        },
        {
          title: "System Monitoring",
          code: `# Monitor:
- CPU usage
- Memory usage
- Disk usage
- Network traffic
- Active users
- Repository activity
- Error rates

# Alerts:
- Resource thresholds
- Error conditions
- Backup failures
- Replication issues`,
        },
        {
          title: "Logs and Diagnostics",
          code: `# View logs:
- Application logs
- System logs
- Access logs
- Error logs
- Audit logs

# Diagnostics:
- System health
- Performance metrics
- Error reports
- Support bundles`,
        },
      ],
    },
  ],
  3: [
    {
      title: "SAML SSO",
      description:
        "Configure SAML Single Sign-On for enterprise authentication.",
      examples: [
        {
          title: "SAML SSO Setup",
          code: `# Steps:
1. Enterprise settings > Security
2. Enable SAML authentication
3. Configure:
   - SSO URL (IdP endpoint)
   - Issuer (Entity ID)
   - Certificate (X.509)
4. Test connection
5. Enable SAML

# Required from IdP:
- SSO URL
- Certificate
- Entity ID`,
        },
        {
          title: "SAML Configuration",
          code: `# GitHub provides:
- Assertion Consumer Service URL
- Entity ID
- Certificate (if using GitHub as IdP)

# Configure in IdP:
- Add GitHub as service provider
- Configure SSO URL
- Upload certificate
- Set entity ID`,
        },
        {
          title: "SAML Authentication Flow",
          code: `# Flow:
1. User accesses GitHub
2. Redirected to IdP
3. User authenticates
4. IdP sends SAML assertion
5. GitHub validates
6. User granted access

# Benefits:
- Centralized authentication
- Single sign-on
- Better security
- Compliance`,
        },
        {
          title: "SAML User Provisioning",
          code: `# User provisioning:
- Automatic account creation
- Attribute mapping
- Group synchronization
- Role assignment

# Attributes:
- Username
- Email
- Full name
- Groups/teams`,
        },
      ],
    },
    {
      title: "LDAP Integration",
      description:
        "Integrate GitHub Enterprise Server with LDAP/Active Directory.",
      examples: [
        {
          title: "LDAP Configuration",
          code: `# Steps:
1. Management console
2. Authentication
3. LDAP settings
4. Configure:
   - LDAP server
   - Port (389/636)
   - Base DN
   - Bind DN
   - User/group mapping
5. Test connection
6. Enable LDAP`,
        },
        {
          title: "LDAP Server Settings",
          code: `# Configuration:
- Host: ldap.example.com
- Port: 389 (LDAP) or 636 (LDAPS)
- Encryption: StartTLS or LDAPS
- Base DN: dc=example,dc=com
- Bind DN: cn=admin,dc=example,dc=com
- Bind password: (stored securely)`,
        },
        {
          title: "User Mapping",
          code: `# Map LDAP attributes:
- Username: uid or sAMAccountName
- Email: mail
- Full name: cn or displayName
- Groups: memberOf

# Example:
User filter: (uid={0})
Group filter: (member={0})`,
        },
        {
          title: "LDAP Synchronization",
          code: `# Synchronization:
- Real-time authentication
- Periodic sync (optional)
- Group membership sync
- Attribute updates

# Sync options:
- On login
- Scheduled sync
- Manual sync`,
        },
      ],
    },
    {
      title: "IP Allow Lists",
      description:
        "Restrict access to GitHub Enterprise based on IP addresses.",
      examples: [
        {
          title: "Enable IP Allow Lists",
          code: `# Steps:
1. Enterprise settings > Security
2. IP allow list
3. Enable IP allow list
4. Add IP ranges
5. Configure enforcement
6. Save

# Applies to:
- All organizations
- All users
- All repositories`,
        },
        {
          title: "IP Allow List Configuration",
          code: `# Add IP ranges:
- Single IP: 192.168.1.1
- CIDR range: 192.168.1.0/24
- Multiple ranges
- IPv4 and IPv6

# Example:
192.168.1.0/24
10.0.0.0/8
2001:db8::/32`,
        },
        {
          title: "IP Allow List Enforcement",
          code: `# Enforcement:
- Block all other IPs
- Allow specific IPs only
- Per-organization (optional)
- Per-user exceptions (optional)

# Blocked users see:
- Access denied message
- Contact administrator`,
        },
        {
          title: "IP Allow List Best Practices",
          bulletPoints: [
            "Use CIDR notation for ranges",
            "Document IP ranges",
            "Test before enforcing",
            "Have emergency access",
            "Monitor blocked attempts",
            "Update regularly",
            "Use VPN for remote access",
          ],
        },
      ],
    },
    {
      title: "Enterprise Policies",
      description:
        "Configure and enforce enterprise-wide policies.",
      examples: [
        {
          title: "Policy Configuration",
          code: `# Policy types:
- Repository policies
- Security policies
- Access policies
- Compliance policies
- Data policies

# Configure in:
Enterprise settings > Policies`,
        },
        {
          title: "Repository Policies",
          code: `# Repository policies:
- Creation restrictions
- Visibility requirements
- Naming conventions
- Template requirements
- Archive policies
- Deletion policies

# Enforcement:
- Automatic blocking
- Policy violations logged
- Override options`,
        },
        {
          title: "Security Policies",
          code: `# Security policies:
- Two-factor authentication
- Password requirements
- Session timeouts
- Token expiration
- SSH key requirements
- OAuth app restrictions

# Enforced:
- Enterprise-wide
- Per-organization
- Per-user (exceptions)`,
        },
        {
          title: "Compliance Policies",
          code: `# Compliance features:
- Data retention
- Audit logging
- Access controls
- Encryption requirements
- Backup requirements
- Reporting

# Compliance standards:
- SOC 2
- ISO 27001
- HIPAA
- GDPR`,
        },
      ],
    },
    {
      title: "Compliance Features",
      description:
        "Use GitHub Enterprise compliance features to meet regulatory requirements.",
      examples: [
        {
          title: "Audit Logging",
          code: `# Audit log features:
- Comprehensive event logging
- Long-term retention
- Export capabilities
- Search and filter
- Compliance reporting

# Tracked events:
- All user actions
- Administrative changes
- Security events
- Access attempts
- Data access`,
        },
        {
          title: "Data Retention",
          code: `# Retention policies:
- Repository data
- User accounts
- Audit logs
- Backup retention
- Archive policies

# Compliance:
- Meet regulatory requirements
- Data lifecycle management
- Automated retention
- Deletion policies`,
        },
        {
          title: "Access Controls",
          code: `# Access control features:
- Role-based access
- IP restrictions
- Time-based access
- Geographic restrictions
- Device restrictions

# Compliance:
- Principle of least privilege
- Regular access reviews
- Automated provisioning/deprovisioning`,
        },
        {
          title: "Encryption",
          code: `# Encryption features:
- Data at rest
- Data in transit
- Backup encryption
- Key management

# Standards:
- AES-256 encryption
- TLS 1.2+
- Key rotation
- Secure key storage`,
        },
        {
          title: "Compliance Reporting",
          code: `# Generate reports:
- Access reports
- Activity reports
- Security reports
- Compliance status
- Audit trail

# Formats:
- PDF
- CSV
- JSON
- API access

# Automated:
- Scheduled reports
- Compliance dashboards
- Alert notifications`,
        },
      ],
    },
  ],
};

