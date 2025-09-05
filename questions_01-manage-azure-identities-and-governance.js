// Topic 1 — Manage Azure identities and governance (20–25%)
// Each section aligns to the sub-topics in the objective.
// Format consumed by your site: window.QUESTION_BANK = [{ section, questions: [...] }]

window.QUESTION_BANK = [
  {
    section: "Manage Microsoft Entra users and groups",
    questions: [
      {
        id: 11001, type: "single",
        prompt: "HR creates a user without assigning a license. The user must sign in, enroll MFA, and access only Outlook on the web until their manager approves additional apps. What’s the simplest control set?",
        options: [
          "Per-user MFA + assign Microsoft 365 E3 directly",
          "Conditional Access with grant 'Require MFA' and Cloud app = Office 365, and no license assignment",
          "Conditional Access blocking all apps except Exchange Online + Require MFA; add license via group later",
          "Create a dynamic device group and assign licenses to it"
        ],
        correct: [2],
        explanation: "CA can include only Exchange Online and require MFA; defer licensing by using group-based licensing later. Per-user MFA is legacy; device group licensing doesn’t license users.",
        learn: "https://learn.microsoft.com/entra/identity/conditional-access/overview"
      },
      {
        id: 11002, type: "multi",
        prompt: "You need a dynamic group that auto-adds full-time employees based on the 'employeeType' attribute and grants SharePoint access via that group. Choose all required steps.",
        options: [
          "Create a dynamic user group with a rule on user.employeeType -eq \"FTE\"",
          "Create a dynamic device group with a rule on device.employeeType -eq \"FTE\"",
          "Assign SharePoint permissions to the group",
          "Turn on Security defaults"
        ],
        correct: [0, 2],
        explanation: "Dynamic membership must be a user group; then use that group for app access. Device groups and Security defaults do not solve membership or app access.",
        learn: "https://learn.microsoft.com/entra/identity/users/groups-dynamic-membership"
      },
      {
        id: 11003, type: "single",
        prompt: "A group owner accidentally removed themselves and there’s no other owner. As a Global Administrator, what’s the fastest native recovery?",
        options: [
          "Use Access Reviews to reassign ownership",
          "Assign yourself Group Administrator and add an owner",
          "Temporarily add yourself as owner via Microsoft Entra admin center or Graph",
          "Wait for the group to be deleted and restore it"
        ],
        correct: [2],
        explanation: "A Global Admin can directly add an owner. Access Reviews are not needed and waiting for deletion is unnecessary.",
        learn: "https://learn.microsoft.com/entra/identity/users/groups-manage-owners"
      }
    ]
  },
  {
    section: "Create users and groups",
    questions: [
      {
        id: 11004, type: "single",
        prompt: "You must create 300 users from a CSV and assign them to a security group at creation time. Minimal effort?",
        options: [
          "Use the portal import wizard and then manually add users to the group",
          "Use Microsoft Graph bulk import and add the groupId property",
          "Use PowerShell: New-MgUser loop + Add-MgGroupMember for the group",
          "Ask users to self-join the group with an access package"
        ],
        correct: [2],
        explanation: "PowerShell scripting with Microsoft Graph modules enables automated creation + group membership in one pass. The portal wizard requires manual group adds.",
        learn: "https://learn.microsoft.com/graph/powershell/get-started"
      },
      {
        id: 11005, type: "multi",
        prompt: "A team needs a Microsoft 365 group for Planner/SharePoint and a separate security group for Conditional Access. Select the correct statements.",
        options: [
          "Microsoft 365 groups support M365 workloads; security groups are preferred for Conditional Access",
          "Both groups are identical under the hood",
          "Use a dynamic device group for Conditional Access to users",
          "You can nest a security group into an M365 group for license inheritance"
        ],
        correct: [0],
        explanation: "Use M365 groups for workloads and security groups for CA. Device groups target devices, and license inheritance via nesting does not apply to M365 groups.",
        learn: "https://learn.microsoft.com/entra/fundamentals/concept-learn-about-groups"
      }
    ]
  },
  {
    section: "Manage user and group properties",
    questions: [
      {
        id: 11006, type: "single",
        prompt: "Compliance needs an immutable record for the 'department' property at hire time. Which approach best preserves historic values?",
        options: [
          "Use the department attribute only",
          "Write department to a custom extension attribute and audit changes via Entra audit logs",
          "Use device tags to record department",
          "Create a dynamic rule to freeze department"
        ],
        correct: [1],
        explanation: "Store the initial value in an extension attribute and rely on audit logs or a data export for history.",
        learn: "https://learn.microsoft.com/entra/fundamentals/howto-manage-user-profile-attributes"
      }
    ]
  },
  {
    section: "Manage licenses in Microsoft Entra ID",
    questions: [
      {
        id: 11007, type: "single",
        prompt: "You must assign Microsoft 365 E5 to all users in the 'Sales' department and remove it automatically if they transfer. Best method?",
        options: [
          "Assign licenses directly to each user",
          "Group-based licensing with a dynamic group using (user.department -eq \"Sales\")",
          "Use Conditional Access to assign licenses",
          "Use a device group and assign licenses to devices"
        ],
        correct: [1],
        explanation: "Group-based licensing + dynamic membership automates assignment/removal by attribute. CA and device groups do not assign licenses.",
        learn: "https://learn.microsoft.com/entra/identity/users/licensing-groups-assign"
      },
      {
        id: 11008, type: "single",
        prompt: "A user shows 'License assignment failed' for Teams. The group-based license is applied. What is the first place to check?",
        options: [
          "Service plan conflicts and dependency services",
          "MFA configuration",
          "Password policies",
          "Azure Policy assignment at subscription"
        ],
        correct: [0],
        explanation: "Service plan dependencies (e.g., Exchange) and conflicts can cause license assignment failures.",
        learn: "https://learn.microsoft.com/entra/identity/users/users-license-problem-resolution"
      }
    ]
  },
  {
    section: "Manage external users",
    questions: [
      {
        id: 11009, type: "single",
        prompt: "You need to invite 150 partner users with just-in-time access to a specific app and automatic access expiry in 30 days. What should you use?",
        options: [
          "Guest user invitations + assign app directly",
          "Access packages in Entitlement Management with expiration and policy-based approval",
          "Per-user MFA and manual removal after 30 days",
          "Create shared accounts"
        ],
        correct: [1],
        explanation: "Access packages provide approval workflows, assignment duration, and automatic expiration for B2B access.",
        learn: "https://learn.microsoft.com/entra/id-governance/entitlement-management-overview"
      },
      {
        id: 11010, type: "single",
        prompt: "Guests should be able to reset their own passwords. Which control must be configured?",
        options: [
          "Enable Security defaults",
          "Enable SSPR for all and allow external users; configure authentication methods",
          "Enable PIM for Guests",
          "Assign Password Administrator to Guests"
        ],
        correct: [1],
        explanation: "SSPR supports external users when enabled and configured with appropriate auth methods.",
        learn: "https://learn.microsoft.com/entra/identity/authentication/concept-sspr-howitworks"
      }
    ]
  },
  {
    section: "Configure self-service password reset (SSPR)",
    questions: [
      {
        id: 11011, type: "single",
        prompt: "You enabled SSPR for a pilot group. Users report the 'Forgot my password' link doesn’t appear at sign-in. Likely cause?",
        options: [
          "The tenant requires Azure AD Premium P2",
          "The pilot group is not a security group",
          "SSPR is enabled for Selected, but the users are not in the included group",
          "Conditional Access conflicts"
        ],
        correct: [2],
        explanation: "With 'Selected' mode, only users in the included group see and can use SSPR.",
        learn: "https://learn.microsoft.com/entra/identity/authentication/tutorial-enable-sspr"
      }
    ]
  },
  {
    section: "Manage access to Azure resources (RBAC)",
    questions: [
      {
        id: 11012, type: "single",
        prompt: "An operations team needs to start/stop VMs in two resource groups but must not delete them. Least privilege?",
        options: [
          "Contributor on both resource groups",
          "Virtual Machine Contributor on the subscription",
          "Virtual Machine Operator on both resource groups + CanNotDelete lock on the RGs",
          "Owner on both resource groups"
        ],
        correct: [2],
        explanation: "VM Operator allows start/stop without delete; CanNotDelete lock prevents accidental deletion.",
        learn: "https://learn.microsoft.com/azure/role-based-access-control/built-in-roles#virtual-machine-operator"
      },
      {
        id: 11013, type: "multi",
        prompt: "A user cannot view a VM in the portal. Select all actions that could grant read access with least privilege.",
        options: [
          "Assign Reader at the resource scope (the VM)",
          "Assign Virtual Machine Contributor at subscription scope",
          "Assign a custom role with Microsoft.Compute/virtualMachines/read at the resource group",
          "Assign Owner at the management group"
        ],
        correct: [0, 2],
        explanation: "Reader at resource scope or a custom read-only role at RG scope meets least-privilege. Broad Contributor/Owner scopes exceed need.",
        learn: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal"
      }
    ]
  },
  {
    section: "Manage built-in Azure roles",
    questions: [
      {
        id: 11014, type: "single",
        prompt: "Which built-in role can reset passwords for most users but cannot manage roles?",
        options: ["User Administrator","Password Administrator","Security Administrator","Global Administrator"],
        correct: [1],
        explanation: "Password Administrator can reset passwords without broad directory permissions.",
        learn: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference#password-administrator"
      }
    ]
  },
  {
    section: "Assign roles at different scopes; interpret access",
    questions: [
      {
        id: 11015, type: "single",
        prompt: "A user has Reader at subscription scope and Contributor at one resource group. In that RG, what effective permissions do they have?",
        options: [
          "Reader, because higher scope overrides lower scope",
          "Contributor, because the most permissive role at the narrower scope applies",
          "Owner, due to role stacking",
          "No access due to deny assignment"
        ],
        correct: [1],
        explanation: "RBAC is additive and the narrower scope Contributor applies in that RG.",
        learn: "https://learn.microsoft.com/azure/role-based-access-control/overview"
      },
      {
        id: 11016, type: "single",
        prompt: "A policy assignment adds a deny assignment to block public IP creation. A user with Owner at the RG still cannot create a public IP. Why?",
        options: [
          "Owner cannot override deny assignments from policy",
          "They need User Access Administrator",
          "They need Network Contributor",
          "They must use PowerShell"
        ],
        correct: [0],
        explanation: "Deny assignments cannot be overridden by RBAC, including Owner.",
        learn: "https://learn.microsoft.com/azure/governance/policy/concepts/assignment-structure#deny-assignments"
      }
    ]
  },
  {
    section: "Implement and manage Azure Policy",
    questions: [
      {
        id: 11017, type: "multi",
        prompt: "You must prevent creation of resources outside 'eastus2' and auto-add a 'CostCenter' tag when missing. Choose the correct pair of effects.",
        options: [
          "Deny for Allowed locations; Append for CostCenter",
          "Audit for Allowed locations; Modify for CostCenter",
          "Deny for both",
          "Disabled for Allowed locations; Modify for CostCenter"
        ],
        correct: [0],
        explanation: "Use Deny to block locations and Append/Modify to add or enforce tags when missing.",
        learn: "https://learn.microsoft.com/azure/governance/policy/concepts/effect-append"
      },
      {
        id: 11018, type: "single",
        prompt: "You created a policy assignment, but existing resources remain noncompliant. How do you apply changes to existing resources?",
        options: [
          "Change the effect to Deny",
          "Use a remediation task on a policy with Modify/DeployIfNotExists and a managed identity",
          "Wait 24 hours for evaluation",
          "Delete and recreate resources"
        ],
        correct: [1],
        explanation: "Remediation tasks run the Modify/DeployIfNotExists effect against existing resources using the assignment’s managed identity.",
        learn: "https://learn.microsoft.com/azure/governance/policy/how-to/remediate-resources"
      }
    ]
  },
  {
    section: "Configure resource locks",
    questions: [
      {
        id: 11019, type: "single",
        prompt: "You need to prevent deletion of a production RG while allowing updates. Which lock type?",
        options: ["ReadOnly","CanNotDelete","Deny assignment","Private endpoint lock"],
        correct: [1],
        explanation: "CanNotDelete blocks delete operations while allowing writes.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/management/lock-resources"
      }
    ]
  },
  {
    section: "Apply and manage tags on resources",
    questions: [
      {
        id: 11020, type: "single",
        prompt: "Finance requires 'CostCenter' tag at creation time for all resources. Enforcement method?",
        options: [
          "Azure Policy 'Require a tag' with effect Deny",
          "Azure Advisor",
          "Azure Monitor alert",
          "Resource Graph query"
        ],
        correct: [0],
        explanation: "A Deny policy blocks creation unless the tag is supplied.",
        learn: "https://learn.microsoft.com/azure/governance/policy/samples/require-tag"
      }
    ]
  },
  {
    section: "Manage resource groups and subscriptions",
    questions: [
      {
        id: 11021, type: "single",
        prompt: "You need to move a VM and its resources to a different subscription. Pre-check fails. Which prerequisite is required?",
        options: [
          "Both subscriptions in the same tenant and move allowed for resource types",
          "The VM must be deallocated",
          "The VM OS must be Premium",
          "Disable RBAC on the source RG"
        ],
        correct: [0],
        explanation: "Cross-subscription moves require same tenant and resource move support by type; some types have constraints.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/management/move-resource-group-and-subscription"
      },
      {
        id: 11022, type: "single",
        prompt: "You need to restrict all dev subscriptions to a budget of $5,000 with email alerts at 80%. Where is this configured?",
        options: [
          "Azure Advisor",
          "Cost Management + Billing → Budgets on each subscription",
          "Azure Policy with Deny effect",
          "Management group lock"
        ],
        correct: [1],
        explanation: "Budgets and alerts are defined in Cost Management + Billing at the subscription scope.",
        learn: "https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
      }
    ]
  },
  {
    section: "Configure management groups",
    questions: [
      {
        id: 11023, type: "single",
        prompt: "You want to enforce a policy initiative across all prod subscriptions and exclude one RG temporarily. Best approach?",
        options: [
          "Assign at the root management group and create a policy exemption scoped to that RG with expiration",
          "Assign policy only at the subscription",
          "Remove the initiative definition",
          "Use tags to bypass the initiative"
        ],
        correct: [0],
        explanation: "Assign at MG for broad coverage and use a scoped exemption with justification/expiry for exceptions.",
        learn: "https://learn.microsoft.com/azure/governance/policy/concepts/exemption"
      },
      {
        id: 11024, type: "single",
        prompt: "Delegated operations from a partner tenant must manage your subscription using their own identities. What feature should you use?",
        options: ["Azure Bastion","Azure Lighthouse","Azure DevTest Labs","Privileged Identity Management"],
        correct: [1],
        explanation: "Azure Lighthouse enables cross-tenant management with their identities and roles.",
        learn: "https://learn.microsoft.com/azure/lighthouse/overview"
      }
    ]
  }
];

// Additional practice questions appended for Topic 1
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 11025, type: "single",
      prompt: "Security wants to block legacy protocols and require phishing-resistant MFA for admins. What is the most appropriate configuration approach?",
      options: [
        "Enable Security defaults only",
        "Create Conditional Access policies blocking legacy authentication and grant with FIDO2 for admin roles",
        "Enable per-user MFA for all users",
        "Require device compliance for all cloud apps"
      ],
      correct: [1],
      explanation: "Conditional Access can block legacy auth and require FIDO2 for privileged roles. Security defaults are broad and less flexible; per-user MFA is legacy.",
      learn: "https://learn.microsoft.com/entra/identity/conditional-access/howto-policy-block-legacy"
    },
    {
      id: 11026, type: "multi",
      prompt: "You must implement break-glass accounts. Choose TWO best practices.",
      options: [
        "Exclude the accounts from all Conditional Access policies except sign-in risk",
        "Assign Global Administrator and strong, long passwords stored in a safe location",
        "Require passwordless only; no password set",
        "Disable the accounts until needed"
      ],
      correct: [0, 1],
      explanation: "Break-glass accounts should bypass CA and be highly privileged with strong credentials, monitored and protected.",
      learn: "https://learn.microsoft.com/entra/identity/role-based-access-control/security-best-practices#emergency-access-accounts"
    },
    {
      id: 11027, type: "single",
      prompt: "Compliance needs a quarterly review of guest users’ access to a SharePoint Online site with automatic removal if not approved. What should you use?",
      options: [
        "Group membership protected by an Azure Policy",
        "Access Reviews on the Microsoft 365 group with reviewers set to group owners",
        "Privileged Identity Management role reviews",
        "Manual CSV exports"
      ],
      correct: [1],
      explanation: "Access Reviews automate periodic attestation of group/app access including guests with auto-apply results.",
      learn: "https://learn.microsoft.com/entra/id-governance/access-reviews-overview"
    },
    {
      id: 11028, type: "single",
      prompt: "A helpdesk team needs to reset passwords and manage non-admin users only. Least-privilege directory role?",
      options: ["Global Administrator","User Administrator","Password Administrator","Helpdesk Administrator (deprecated)"] ,
      correct: [2],
      explanation: "Password Administrator can reset passwords for most users without broad user management rights.",
      learn: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference#password-administrator"
    },
    {
      id: 11029, type: "multi",
      prompt: "You want to require compliant devices for Teams and Exchange but allow browser access for unmanaged devices with web-only limited experience. Choose TWO CA controls.",
      options: [
        "Grant: Require device to be marked as compliant",
        "Grant: Require password change on sign-in",
        "Session: Use Conditional Access App Control or 'Use app enforced restrictions'",
        "Grant: Require Terms of Use only"
      ],
      correct: [0, 2],
      explanation: "Require compliance for rich clients while using session controls to limit unmanaged browser sessions.",
      learn: "https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-session"
    },
    {
      id: 11030, type: "single",
      prompt: "A dynamic user group fails to populate. The rule is user.department -eq 'Finance'. Where do you verify attribute values?",
      options: [
        "Azure Resource Graph",
        "User profile properties in Entra admin center or Microsoft Graph",
        "Subscription IAM",
        "Azure Policy compliance blade"
      ],
      correct: [1],
      explanation: "Check the user’s directory attributes to confirm the rule evaluates as expected.",
      learn: "https://learn.microsoft.com/entra/identity/users/groups-dynamic-membership#rules-for-dynamic-group-membership"
    },
    {
      id: 11031, type: "single",
      prompt: "You must audit who assigned the Owner role on a resource group yesterday. What log contains this?",
      options: ["Azure Monitor Metrics","Activity Log (Administrative) at subscription","Sign-in logs","Key Vault diagnostic logs"],
      correct: [1],
      explanation: "Role assignments are control-plane operations captured in the subscription Activity Log.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/activity-log"
    },
    {
      id: 11032, type: "single",
      prompt: "A security policy forbids permanent privileged assignments. What Entra feature provides just-in-time activation?",
      options: ["Access Packages","Privileged Identity Management (PIM)","Access Reviews","Administrative Units"],
      correct: [1],
      explanation: "PIM enables eligible roles and time-bound activations with approval and MFA.",
      learn: "https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-configure"
    },
    {
      id: 11033, type: "multi",
      prompt: "You are standardizing all prod subscriptions under a 'Prod' management group with consistent tags and deny public IPs. Select TWO items to implement.",
      options: [
        "Assign a policy initiative at the 'Prod' management group",
        "Assign Owner to all users at the 'Prod' management group",
        "Use policy exemptions sparingly with expiry where needed",
        "Disable RBAC and use only policy"
      ],
      correct: [0, 2],
      explanation: "Initiatives at MG enforce at scale; exemptions provide controlled exceptions. RBAC remains for access control.",
      learn: "https://learn.microsoft.com/azure/governance/policy/overview"
    },
    {
      id: 11034, type: "single",
      prompt: "You need to allow a vendor to manage only one resource group for 6 months using their tenant identities. What should you configure?",
      options: ["Guest accounts with Owner role","Azure Lighthouse delegation of the RG scope","Add their users to your Global Administrator role","Create a new subscription for the vendor"],
      correct: [1],
      explanation: "Lighthouse supports cross-tenant delegated access with time-bound authorizations at scoped levels.",
      learn: "https://learn.microsoft.com/azure/lighthouse/how-to/onboard-customer"
    },
    {
      id: 11035, type: "single",
      prompt: "A tag policy with effect 'Deny' blocks deployments missing 'Environment'. How can you allow a critical deployment while tracking the exception?",
      options: [
        "Delete the policy",
        "Enable 'Append' effect",
        "Create a policy exemption at the resource group with justification and expiry",
        "Assign Owner to the deployer"
      ],
      correct: [2],
      explanation: "Exemptions allow scoped exceptions with auditing without removing the policy.",
      learn: "https://learn.microsoft.com/azure/governance/policy/concepts/exemption"
    },
    {
      id: 11036, type: "single",
      prompt: "Your directory has multiple departments that should manage their own users and groups without seeing others. What Entra feature helps?",
      options: ["Administrative Units","Access Reviews","Conditional Access","Privileged Access Groups"],
      correct: [0],
      explanation: "Administrative Units scope administrative permissions to subsets of users/devices.",
      learn: "https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units"
    },
    {
      id: 11037, type: "multi",
      prompt: "You need to force registration for MFA and SSPR during first sign-in for all users. Select TWO configurations.",
      options: [
        "Enable combined security information registration",
        "Enable SSPR for All and configure methods",
        "Assign Owner at subscription",
        "Turn off Conditional Access"
      ],
      correct: [0, 1],
      explanation: "Combined registration streamlines MFA/SSPR; enabling SSPR for All ensures users can enroll and reset.",
      learn: "https://learn.microsoft.com/entra/identity/authentication/concept-registration-mfa-sspr-combined"
    },
    {
      id: 11038, type: "single",
      prompt: "You want to prevent users from consenting to risky third-party apps. Where is this set?",
      options: [
        "Enterprise applications → User settings → App consent settings",
        "Conditional Access",
        "Azure Policy",
        "Subscriptions → IAM"
      ],
      correct: [0],
      explanation: "App consent settings control whether users can grant permissions to apps; admins can require approval workflows.",
      learn: "https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow"
    },
    {
      id: 11039, type: "single",
      prompt: "A user reports they cannot request access to an app packaged in Entitlement Management. What should you verify first?",
      options: [
        "Whether the access package has an enabled policy allowing requests from their user scope",
        "Whether they have Owner on the subscription",
        "If they are Global Administrator",
        "If they passed MFA registration"
      ],
      correct: [0],
      explanation: "Entitlement Management access requires an enabled policy that defines who can request access and approval settings.",
      learn: "https://learn.microsoft.com/entra/id-governance/entitlement-management-access-package-create"
    },
    {
      id: 11040, type: "single",
      prompt: "You must assign the 'Reader' role to a group at management group scope. Where do you do this?",
      options: ["Resource group → IAM","Management groups → Select MG → Access control (IAM)","Subscription → Access control (IAM)","Azure Policy"] ,
      correct: [1],
      explanation: "Role assignments can be made at any scope, including management groups, via IAM.",
      learn: "https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal"
    },
    {
      id: 11041, type: "multi",
      prompt: "Your organization wants to minimize standing access for subscription Owners. Choose TWO actions aligning to least privilege.",
      options: [
        "Use PIM eligible assignments for Owner with approval and time limits",
        "Replace Owner with Contributor everywhere",
        "Grant User Access Administrator temporarily when role assignments are needed",
        "Disable RBAC"
      ],
      correct: [0, 2],
      explanation: "PIM provides JIT Owner; User Access Administrator can be elevated temporarily when changing access.",
      learn: "https://learn.microsoft.com/azure/role-based-access-control/elevate-access-global-admin"
    },
    {
      id: 11042, type: "single",
      prompt: "A Conditional Access policy blocks sign-in from outside the US. Service accounts running automation are failing. Best practice?",
      options: [
        "Exclude accounts with sign-in allowed from any location",
        "Use managed identities for automation and exclude them from CA user targeting",
        "Grant Global Administrator",
        "Disable the policy"
      ],
      correct: [1],
      explanation: "Managed identities authenticate without user sign-in and are not subject to user CA policies; otherwise scope exclusions precisely.",
      learn: "https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/overview"
    },
    {
      id: 11043, type: "single",
      prompt: "You need to ensure licenses are reclaimed when users leave. What automation pattern fits best?",
      options: [
        "Assign licenses directly and remove manually",
        "Use group-based licensing with dynamic groups driven by user.accountEnabled and department",
        "Use Conditional Access to remove licenses",
        "Use device groups for licensing"
      ],
      correct: [1],
      explanation: "Group-based licensing with dynamic membership automates assignment and removal when attributes change.",
      learn: "https://learn.microsoft.com/entra/identity/users/licensing-groups-assign"
    },
    {
      id: 11044, type: "multi",
      prompt: "You must track and report who approved admin role activations and when. Select TWO data sources/features to use.",
      options: [
        "PIM audit history and Azure Monitor logs",
        "Activity Log metrics",
        "Resource Graph",
        "DNS analytics"
      ],
      correct: [0, 1],
      explanation: "PIM provides role activation history; export to Azure Monitor/Log Analytics for reporting and alerting.",
      learn: "https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-how-to-start-reporting"
    }
  ]
});
