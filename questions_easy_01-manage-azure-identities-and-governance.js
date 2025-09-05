window.QUESTION_BANK = [
  {
    section: "Users & Groups (Basics)",
    questions: [
      {
        id: 21001, type: "single",
        prompt: "Definition: A collection of users used to assign permissions to many accounts at once. What is this?",
        options: ["Application registration", "Group", "Role assignment", "Subscription"],
        correct: [1],
        explanation: "Groups let you manage permissions for multiple users together.",
        learn: "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups",
        learnTitle: "Learn about groups, group membership, and access"
      },
      {
        id: 21002, type: "single",
        prompt: "Fill in the blank: In Microsoft Entra ID, a user account that exists ONLY in your tenant and is managed by you is called a ______ user.",
        options: ["Guest", "Member", "Federated", "Managed identity"],
        correct: [1],
        explanation: "Member users are native to your tenant; guests are external.",
        learn: "https://learn.microsoft.com/en-us/entra/fundamentals/users-default-permissions",
        learnTitle: "What are the default user permissions in Microsoft Entra ID?"
      },
      {
        id: 21003, type: "single",
        prompt: "Which group type supports rules like 'Department = Finance' to add/remove members automatically?",
        options: ["Security group (Assigned)", "Microsoft 365 group (Assigned)", "Dynamic group", "Distribution list"],
        correct: [2],
        explanation: "Dynamic groups evaluate user attributes to maintain membership.",
        learn: "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership",
        learnTitle: "Manage rules for dynamic membership groups"
      },
      {
        id: 21004, type: "single",
        prompt: "Where do you assign Microsoft 365 licenses to users at scale?",
        options: ["Azure Policy", "Cost Management", "Groups (licensing)", "Resource groups"],
        correct: [2],
        explanation: "You can attach licenses to a group; members inherit them.",
        learn: "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing",
        learnTitle: "What is group-based licensing in Microsoft Entra ID?"
      }
    ]
  },
  {
    section: "External users & SSPR",
    questions: [
      {
        id: 21005, type: "single",
        prompt: "Definition: A user invited from outside your tenant who signs in with their own identity provider.",
        options: ["Managed identity", "Guest user (B2B)", "Break-glass account", "Service principal"],
        correct: [1],
        explanation: "Guest users enable B2B collaboration.",
        learn: "https://learn.microsoft.com/en-us/entra/external-id/user-properties",
        learnTitle: "B2B guest user properties"
      },
      {
        id: 21006, type: "single",
        prompt: "Which feature lets end users reset their own passwords after registering authentication methods?",
        options: ["PIM", "SSPR", "MFA", "Privileged access group"],
        correct: [1],
        explanation: "Self-Service Password Reset (SSPR) reduces helpdesk load.",
        learn: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks",
        learnTitle: "How it works: Self-service password reset"
      },
      {
        id: 21007, type: "single",
        prompt: "Fill in the blank: To allow guest access, you must enable external collaboration in ______.",
        options: ["Microsoft Entra ID -> External Identities", "Azure Policy", "Subscription IAM", "Key Vault settings"],
        correct: [0],
        explanation: "External collaboration lives under Entra ID > External Identities.",
        learn: "https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure",
        learnTitle: "Configure external collaboration settings"
      },
      {
        id: 21008, type: "single",
        prompt: "Which registration data is required for SSPR to work reliably?",
        options: ["At least one approved authentication method", "A Key Vault secret", "A custom domain verified via TXT", "An Enterprise App assignment"],
        correct: [0],
        explanation: "Users must have a registered method to reset their password.",
        learn: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks",
        learnTitle: "How it works: Self-service password reset"
      }
    ]
  },
  {
    section: "RBAC & Access",
    questions: [
      {
        id: 21009, type: "single",
        prompt: "Definition: A set of permissions you can assign to a user, group, or service principal over a scope.",
        options: ["Blueprint", "Role definition", "Management group", "Tag"],
        correct: [1],
        explanation: "RBAC roles define allowed actions at a scope.",
        learn: "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions",
        learnTitle: "Understand Azure role definitions"
      },
      {
        id: 21010, type: "single",
        prompt: "Fill in the blank: Scopes in Azure RBAC are Management group → ______ → Resource group → Resource.",
        options: ["Role", "Subscription", "Tenant", "Region"],
        correct: [1],
        explanation: "RBAC scopes nest from management group down to resource.",
        learn: "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview",
        learnTitle: "Understand scope for Azure RBAC"
      },
      {
        id: 21011, type: "single",
        prompt: "Which built-in role grants full access to all resources, including the right to delegate access?",
        options: ["Owner", "Contributor", "Reader", "User Access Administrator"],
        correct: [0],
        explanation: "Owner includes the ability to grant access to others.",
        learn: "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles",
        learnTitle: "Azure built-in roles (includes Owner)"
      },
      {
        id: 21012, type: "single",
        prompt: "Which built-in role can assign roles but cannot manage resources?",
        options: ["Owner", "Reader", "User Access Administrator", "Contributor"],
        correct: [2],
        explanation: "User Access Administrator is for role assignment only.",
        learn: "https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles",
        learnTitle: "Azure roles vs. Microsoft Entra roles (User Access Administrator)"
      }
    ]
  },
  {
    section: "Policy, Tags, Locks & Governance",
    questions: [
      {
        id: 21013, type: "single",
        prompt: "Definition: Rules that audit, deny, or modify resource properties at scale.",
        options: ["Azure Policy", "NSG", "Budget", "Advisor"],
        correct: [0],
        explanation: "Azure Policy enforces standards across resources.",
        learn: "https://learn.microsoft.com/en-us/azure/governance/policy/overview",
        learnTitle: "Overview of Azure Policy"
      },
      {
        id: 21014, type: "single",
        prompt: "Fill in the blank: A ______ lock prevents deletion of a resource; a Read-only lock prevents changes.",
        options: ["Deny", "CanNotDelete", "Modify", "Append"],
        correct: [1],
        explanation: "CanNotDelete stops delete operations while allowing updates.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources",
        learnTitle: "Lock your Azure resources to protect your infrastructure"
      },
      {
        id: 21015, type: "single",
        prompt: "What do resource tags primarily help you with?",
        options: ["Network routing", "Cost allocation & organization", "Backup frequency", "VM performance"],
        correct: [1],
        explanation: "Tags support cost breakdowns and search/organization.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources",
        learnTitle: "Use tags to organize your Azure resources"
      },
      {
        id: 21016, type: "single",
        prompt: "Definition: A container for organizing multiple subscriptions under one hierarchy.",
        options: ["Resource group", "Management group", "Blueprint", "Region"],
        correct: [1],
        explanation: "Management groups control policy and RBAC at scale.",
        learn: "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview",
        learnTitle: "Azure management groups overview"
      }
    ]
  },
  {
    section: "Subscriptions & Cost",
    questions: [
      {
        id: 21017, type: "single",
        prompt: "Which feature alerts you when estimated charges exceed a threshold?",
        options: ["Azure Advisor", "Budgets", "Tags", "RBAC"],
        correct: [1],
        explanation: "Budgets generate alerts for cost thresholds.",
        learn: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
        learnTitle: "Tutorial: Create and manage budgets"
      },
      {
        id: 21018, type: "single",
        prompt: "Fill in the blank: Azure Advisor gives ______ to improve cost, security, reliability, and performance.",
        options: ["resource locks", "recommendations", "NSG rules", "ARM templates"],
        correct: [1],
        explanation: "Advisor surfaces actionable recommendations.",
        learn: "https://learn.microsoft.com/en-us/azure/advisor/advisor-overview",
        learnTitle: "Introduction to Azure Advisor"
      },
      {
        id: 21019, type: "single",
        prompt: "Where do you typically move resources between subscriptions?",
        options: ["Portal: Resource group -> Move", "Azure Policy", "Microsoft Entra ID", "DNS zone settings"],
        correct: [0],
        explanation: "Moves are initiated from the resource group/action menu.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription",
        learnTitle: "Move Azure resources to a new resource group or subscription"
      },
      {
        id: 21020, type: "single",
        prompt: "Which identity is best for running automation against Azure APIs without interactive sign-in?",
        options: ["Guest user", "Managed identity", "Break-glass account", "Conditional Access policy"],
        correct: [1],
        explanation: "Managed identities are for workloads and automation.",
        learn: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
        learnTitle: "Managed identities for Azure resources (overview)"
      }
    ]
  }
];

// Additional practice questions (easy) for Topic 1
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 21021, type: "single",
      prompt: "Definition: Requiring a second form of verification during sign-in.",
      options: ["SSPR", "MFA", "RBAC", "SAS"],
      correct: [1],
      explanation: "Multi-Factor Authentication adds another verification step.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks",
      learnTitle: "How Azure MFA works"
    },
    {
      id: 21022, type: "single",
      prompt: "Which feature lets users reset their own password after registering methods?",
      options: ["SSPR", "PIM", "KMS", "NSG"],
      correct: [0],
      explanation: "Self-Service Password Reset enables end-user password recovery.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks",
      learnTitle: "Self-service password reset overview"
    },
    {
      id: 21023, type: "single",
      prompt: "Fill in the blank: A dynamic group uses user attributes to ______ membership.",
      options: ["manually assign", "automatically calculate", "disable", "archive"],
      correct: [1],
      explanation: "Dynamic groups evaluate rules to include/exclude members automatically.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership",
      learnTitle: "Dynamic group membership rules"
    },
    {
      id: 21024, type: "single",
      prompt: "Where do you assign built-in roles like Reader or Contributor?",
      options: ["Access control (IAM)", "DNS", "Budgets", "DevOps"],
      correct: [0],
      explanation: "RBAC role assignments are done under Access control (IAM).",
      learn: "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-portal",
      learnTitle: "Assign Azure roles using the portal"
    },
    {
      id: 21025, type: "single",
      prompt: "Definition: A top-level container used to organize resources and apply policies at scale.",
      options: ["Management group", "Resource group", "Tag", "Region"],
      correct: [0],
      explanation: "Management groups help manage multiple subscriptions together.",
      learn: "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview",
      learnTitle: "Management groups overview"
    },
    {
      id: 21026, type: "single",
      prompt: "Which setting prevents accidental deletion while allowing changes?",
      options: ["Read-only lock", "CanNotDelete lock", "Deny assignment", "Soft delete"],
      correct: [1],
      explanation: "CanNotDelete allows updates but blocks deletes.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources",
      learnTitle: "Lock your Azure resources"
    },
    {
      id: 21027, type: "single",
      prompt: "Where do you create a budget to alert on cost thresholds?",
      options: ["Azure Policy", "Cost Management + Billing", "Microsoft Entra ID", "DNS"],
      correct: [1],
      explanation: "Budgets are configured in Cost Management + Billing at the scope.",
      learn: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
      learnTitle: "Create and manage budgets"
    },
    {
      id: 21028, type: "single",
      prompt: "Definition: Short text values attached to resources to organize and track cost.",
      options: ["Tags", "Locks", "Policies", "Roles"],
      correct: [0],
      explanation: "Tags help categorize resources for reporting and automation.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources",
      learnTitle: "Use tags to organize resources"
    },
    {
      id: 21029, type: "single",
      prompt: "Which directory role can reset passwords for most users without managing roles?",
      options: ["Global Administrator", "Password Administrator", "Security Administrator", "User Access Administrator"],
      correct: [1],
      explanation: "Password Administrator focuses on password resets and limited user management.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#password-administrator",
      learnTitle: "Password Administrator permissions"
    },
    {
      id: 21030, type: "single",
      prompt: "Fill in the blank: Conditional Access policies apply at ______ time to control access.",
      options: ["build", "runtime", "sign-in", "backup"],
      correct: [2],
      explanation: "Conditional Access evaluates user and sign-in context to enforce controls.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview",
      learnTitle: "What is Conditional Access?"
    },
    {
      id: 21031, type: "single",
      prompt: "Definition: Temporary, just-in-time activation of privileged roles.",
      options: ["Access reviews", "PIM", "Managed identity", "SSPR"],
      correct: [1],
      explanation: "Privileged Identity Management provides time-bound role activation.",
      learn: "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure",
      learnTitle: "Configure Microsoft Entra PIM"
    },
    {
      id: 21032, type: "single",
      prompt: "Where can you find who created or deleted a resource?",
      options: ["Activity Log", "Metrics", "NSG", "Backup"],
      correct: [0],
      explanation: "The Activity Log records control-plane operations at the subscription level.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/activity-log",
      learnTitle: "View the Activity Log"
    },
    {
      id: 21033, type: "single",
      prompt: "Definition: A curated package that lets users request access to applications and groups.",
      options: ["Access package", "Budget", "Availability set", "Template spec"],
      correct: [0],
      explanation: "Entitlement Management uses access packages with policies.",
      learn: "https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview",
      learnTitle: "What is Entitlement Management?"
    },
    {
      id: 21034, type: "single",
      prompt: "Which scope is narrower?",
      options: ["Subscription", "Management group", "Resource group", "Tenant"],
      correct: [2],
      explanation: "Resource group is narrower than subscription or management group.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview",
      learnTitle: "Azure Resource Manager overview"
    },
    {
      id: 21035, type: "single",
      prompt: "Fill in the blank: Group-based ______ assigns product licenses to all members automatically.",
      options: ["tagging", "licensing", "locking", "peering"],
      correct: [1],
      explanation: "Attach licenses to a group to apply them to all members.",
      learn: "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing",
      learnTitle: "Group-based licensing"
    },
    {
      id: 21036, type: "single",
      prompt: "Which Entra feature lets you delegate admin tasks to manage only a subset of users?",
      options: ["Administrative units", "Tags", "NSG", "Runbooks"],
      correct: [0],
      explanation: "Administrative units scope administrative permissions.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/admin-units",
      learnTitle: "Administrative units"
    },
    {
      id: 21037, type: "single",
      prompt: "Definition: A read-only set of permissions used in RBAC.",
      options: ["Role definition: Reader", "Resource group", "NSG", "Tag"],
      correct: [0],
      explanation: "Reader allows viewing resources without changes.",
      learn: "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles",
      learnTitle: "Built-in roles"
    },
    {
      id: 21038, type: "single",
      prompt: "Where do you enable sign-in risk-based policies?",
      options: ["Conditional Access", "NSG", "Budgets", "Key Vault"],
      correct: [0],
      explanation: "Conditional Access can evaluate sign-in risk and prompt controls.",
      learn: "https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-policies",
      learnTitle: "Identity Protection policies"
    },
    {
      id: 21039, type: "single",
      prompt: "Definition: An account used by apps/services to access resources without a user.",
      options: ["Managed identity", "Guest user", "Global Administrator", "DNS"],
      correct: [0],
      explanation: "Managed identities are for workloads and automation.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
      learnTitle: "Managed identities overview"
    },
    {
      id: 21040, type: "single",
      prompt: "Which feature periodically asks owners to confirm user access to groups/apps?",
      options: ["Access reviews", "Budgets", "Advisor", "Updates"],
      correct: [0],
      explanation: "Access reviews help keep access current.",
      learn: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
      learnTitle: "Access reviews overview"
    }
  ]
});
