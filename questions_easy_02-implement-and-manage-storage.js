window.QUESTION_BANK = [
  {
    section: "Storage Accounts & Access",
    questions: [
      {
        id: 22001, type: "single",
        prompt: "Definition: A top-level namespace for blobs, files, queues, and tables in Azure.",
        options: ["Resource group", "Storage account", "Container", "Share"],
        correct: [1],
        explanation: "The storage account hosts all storage services.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview",
        learnTitle: "Storage account overview"
      },
      {
        id: 22002, type: "single",
        prompt: "Fill in the blank: ______ restricts network access to a storage account by IP or virtual network.",
        options: ["RBAC", "SAS", "Firewall and virtual networks", "Blob tiering"],
        correct: [2],
        explanation: "Use the storage firewall to limit access paths.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security",
        learnTitle: "Configure Azure Storage firewalls and virtual networks"
      },
      {
        id: 22003, type: "single",
        prompt: "Which key is used by apps to sign requests when not using identity-based access?",
        options: ["Access key", "SSH key", "KMS key", "API management key"],
        correct: [0],
        explanation: "Access keys provide full control—protect them.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage",
        learnTitle: "Manage account access keys"
      },
      {
        id: 22004, type: "single",
        prompt: "Definition: A time-limited token granting specific permissions to storage resources.",
        options: ["SAS", "AAD token", "JWT refresh", "NAT rule"],
        correct: [0],
        explanation: "Shared Access Signatures grant scoped, time-bound access.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview",
        learnTitle: "Grant limited access with shared access signatures (SAS)"
      }
    ]
  },
  {
    section: "Blob & Files Basics",
    questions: [
      {
        id: 22005, type: "single",
        prompt: "Fill in the blank: In Blob storage, data is organized into containers → ______.",
        options: ["shares", "files", "blobs", "drives"],
        correct: [2],
        explanation: "Containers hold blobs.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction",
        learnTitle: "Introduction to Azure Blob storage"
      },
      {
        id: 22006, type: "single",
        prompt: "Which storage feature provides SMB file shares in Azure?",
        options: ["Azure Files", "Blob Hot tier", "Queue storage", "Table storage"],
        correct: [0],
        explanation: "Azure Files exposes SMB/NFS shares.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-introduction",
        learnTitle: "Introduction to Azure Files"
      },
      {
        id: 22007, type: "single",
        prompt: "Select the correct statement about blob tiers.",
        options: ["Hot is cheapest for rarely accessed data", "Cool and Archive reduce cost but increase access charges", "Archive supports immediate read", "Tiers apply only to file shares"],
        correct: [1],
        explanation: "Cool/Archive lower storage price with higher access costs/latency.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview",
        learnTitle: "Access tiers for blob data"
      },
      {
        id: 22008, type: "single",
        prompt: "Which feature protects against accidental blob deletions?",
        options: ["Soft delete", "NAT Gateway", "Policy 'Append'", "Availability Set"],
        correct: [0],
        explanation: "Soft delete retains deleted data for a retention period.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview",
        learnTitle: "Soft delete for blobs"
      }
    ]
  },
  {
    section: "Security & Identity",
    questions: [
      {
        id: 22009, type: "single",
        prompt: "Fill in the blank: Azure Files ______ authentication lets you use on-prem AD identities for SMB.",
        options: ["Shared key", "SAS", "AD DS (domain) based", "PAT"],
        correct: [2],
        explanation: "Enable AD DS auth for Azure Files to use NTFS permissions.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview",
        learnTitle: "Azure Files identity-based authentication overview"
      },
      {
        id: 22010, type: "single",
        prompt: "What should you use to grant a VM access to Blob storage without storing keys?",
        options: ["Connection string", "Managed identity + RBAC", "SAS with 10-year expiry", "VNet peering"],
        correct: [1],
        explanation: "Managed identity with RBAC avoids managing keys.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory",
        learnTitle: "Authorize access to blobs using Microsoft Entra ID"
      },
      {
        id: 22011, type: "single",
        prompt: "Definition: Encrypting a storage account using your own key from Key Vault.",
        options: ["Microsoft-managed keys", "Customer-managed keys (CMK)", "Disk Encryption Set", "TLS offload"],
        correct: [1],
        explanation: "CMK uses a Key Vault key for server-side encryption.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview",
        learnTitle: "Customer-managed keys for Azure Storage encryption"
      },
      {
        id: 22012, type: "single",
        prompt: "Which permission allows reading blobs but not writing?",
        options: ["Storage Blob Data Contributor", "Storage Blob Data Reader", "Owner", "User Access Administrator"],
        correct: [1],
        explanation: "Blob Data Reader is read-only for data plane.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access",
        learnTitle: "Assign an Azure role for access to blob data"
      }
    ]
  },
  {
    section: "Redundancy & Replication",
    questions: [
      {
        id: 22013, type: "single",
        prompt: "Definition: Redundancy that keeps three copies within a single datacenter.",
        options: ["LRS", "ZRS", "GZRS", "RA-GRS"],
        correct: [0],
        explanation: "Locally redundant storage = one datacenter.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
        learnTitle: "Data redundancy in Azure Storage (LRS, ZRS, GRS, etc.)"
      },
      {
        id: 22014, type: "single",
        prompt: "Which option gives zone resilience within a region?",
        options: ["LRS", "ZRS", "GRS only", "Archive tier"],
        correct: [1],
        explanation: "ZRS spreads copies across availability zones.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
        learnTitle: "Data redundancy in Azure Storage (ZRS)"
      },
      {
        id: 22015, type: "single",
        prompt: "You need read access from the secondary region for DR drills. Choose:",
        options: ["GRS", "RA-GRS", "ZRS", "LRS"],
        correct: [1],
        explanation: "RA-GRS allows read access to geo-secondary.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
        learnTitle: "Data redundancy in Azure Storage (RA-GRS)"
      },
      {
        id: 22016, type: "single",
        prompt: "Which redundancy combines zone resilience and read access to the paired region?",
        options: ["RA-GRS", "GZRS", "RA-GZRS", "LRS"],
        correct: [2],
        explanation: "RA-GZRS = GZRS + read access to geo-secondary.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
        learnTitle: "Data redundancy in Azure Storage (RA-GZRS)"
      }
    ]
  },
  {
    section: "Tools & Lifecycle",
    questions: [
      {
        id: 22017, type: "single",
        prompt: "Which tool copies data to/from Storage from the command line?",
        options: ["AzCopy", "NSG", "ARM", "NPM"],
        correct: [0],
        explanation: "AzCopy is optimized for Storage transfers.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10",
        learnTitle: "Copy or move data by using AzCopy v10"
      },
      {
        id: 22018, type: "single",
        prompt: "Fill in the blank: Blob lifecycle rules can move data to cooler tiers or ______ it after a period.",
        options: ["re-encrypt", "delete", "shrink", "snapshot"],
        correct: [1],
        explanation: "Lifecycle management can transition or delete data.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview",
        learnTitle: "Azure Blob Storage lifecycle management overview"
      },
      {
        id: 22019, type: "single",
        prompt: "Definition: A policy object on a container/share that multiple SAS tokens can reference.",
        options: ["Stored access policy", "Role assignment", "Budget", "Condition"],
        correct: [0],
        explanation: "Stored access policies centralize SAS settings.",
        learn: "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy",
        learnTitle: "Define a stored access policy"
      },
      {
        id: 22020, type: "single",
        prompt: "What is object replication used for?",
        options: ["Replicate blobs between accounts", "Replication of Azure Files NTFS ACLs", "Peering VNets", "Encrypting disks"],
        correct: [0],
        explanation: "Object replication asynchronously copies blobs.",
        learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview",
        learnTitle: "Object replication for block blobs"
      }
    ]
  }
];

// Additional practice questions (easy) for Topic 2
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 22021, type: "single",
      prompt: "Definition: A token that grants time-limited, scoped access to storage.",
      options: ["SAS", "RBAC", "NSG", "ARM"],
      correct: [0],
      explanation: "Shared Access Signatures grant limited permissions for a limited time.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview",
      learnTitle: "Grant limited access with SAS"
    },
    {
      id: 22022, type: "single",
      prompt: "Which setting restricts a storage account to selected networks?",
      options: ["Firewall and virtual networks", "Tags", "Budgets", "Backups"],
      correct: [0],
      explanation: "Configure network rules to limit access by IP/VNet.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security",
      learnTitle: "Configure Storage firewalls and VNets"
    },
    {
      id: 22023, type: "single",
      prompt: "Fill in the blank: Blob data is stored in containers → ______.",
      options: ["tables", "blobs", "files", "queues"],
      correct: [1],
      explanation: "Containers hold blobs.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction",
      learnTitle: "Blob storage introduction"
    },
    {
      id: 22024, type: "single",
      prompt: "Which tier is cheapest for rarely accessed, offline data?",
      options: ["Hot", "Cool", "Archive", "Premium"],
      correct: [2],
      explanation: "Archive is lowest cost but requires rehydration before access.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview",
      learnTitle: "Blob access tiers"
    },
    {
      id: 22025, type: "single",
      prompt: "Definition: WORM protection preventing changes to data for a set period.",
      options: ["Immutability policy", "Soft delete", "Versioning", "Snapshots"],
      correct: [0],
      explanation: "Immutability provides time-based retention and legal holds.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-policy-overview",
      learnTitle: "Immutable storage for Azure Blob"
    },
    {
      id: 22026, type: "single",
      prompt: "Which tool is best for fast command-line transfers to Blob?",
      options: ["AzCopy", "Portal", "ARM", "NSG"],
      correct: [0],
      explanation: "AzCopy is optimized for Storage transfers.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10",
      learnTitle: "Use AzCopy v10"
    },
    {
      id: 22027, type: "single",
      prompt: "Fill in the blank: Azure Files provides SMB and ______ shares in Azure.",
      options: ["NFS", "SFTP", "SCP", "FTP"],
      correct: [0],
      explanation: "Azure Files supports SMB and NFS (premium).",
      learn: "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-introduction",
      learnTitle: "Azure Files introduction"
    },
    {
      id: 22028, type: "single",
      prompt: "Which role gives read-only access to blobs?",
      options: ["Storage Blob Data Reader", "Contributor", "Owner", "User Access Administrator"],
      correct: [0],
      explanation: "Assign data-plane roles for blob access via Entra ID.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access",
      learnTitle: "Assign an Azure role for blob access"
    },
    {
      id: 22029, type: "single",
      prompt: "Definition: A policy object that multiple SAS tokens can reference to allow quick revocation.",
      options: ["Stored access policy", "NSG", "Blueprint", "Subscription"],
      correct: [0],
      explanation: "Stored access policies centralize SAS settings.",
      learn: "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy",
      learnTitle: "Stored access policy"
    },
    {
      id: 22030, type: "single",
      prompt: "Where do you configure lifecycle rules to move or delete blobs after a period?",
      options: ["Storage account → Lifecycle management", "Resource group", "DNS", "Key Vault"],
      correct: [0],
      explanation: "Lifecycle management is set at the storage account level.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview",
      learnTitle: "Lifecycle management"
    },
    {
      id: 22031, type: "single",
      prompt: "Definition: Encryption using your own keys stored in Key Vault for storage accounts.",
      options: ["CMK", "MFA", "SSE (platform-only)", "TLS"],
      correct: [0],
      explanation: "Customer-managed keys are integrated through Key Vault.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview",
      learnTitle: "Customer-managed keys overview"
    },
    {
      id: 22032, type: "single",
      prompt: "Which redundancy offers zone resilience in a single region?",
      options: ["LRS", "ZRS", "GRS", "RA-GRS"],
      correct: [1],
      explanation: "ZRS spreads copies across availability zones.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
      learnTitle: "Storage redundancy"
    },
    {
      id: 22033, type: "single",
      prompt: "Fill in the blank: RA-GRS provides read access to the ______ region.",
      options: ["paired (secondary)", "same", "test", "zonal"],
      correct: [0],
      explanation: "RA-* SKUs allow reading from the geo-secondary endpoint.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
      learnTitle: "RA-GRS overview"
    },
    {
      id: 22034, type: "single",
      prompt: "Which feature protects against accidental blob deletions for a period?",
      options: ["Soft delete", "DDoS", "App Gateway", "NAT"],
      correct: [0],
      explanation: "Soft delete retains deleted data for recovery.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview",
      learnTitle: "Soft delete for blobs"
    },
    {
      id: 22035, type: "single",
      prompt: "Definition: A private IP mapping to a PaaS endpoint inside your VNet.",
      options: ["Private Endpoint", "Service endpoint", "Public IP", "UDR"],
      correct: [0],
      explanation: "Private Endpoints provide private access over Private Link.",
      learn: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
      learnTitle: "Private Endpoints overview"
    },
    {
      id: 22036, type: "single",
      prompt: "Which DNS resource helps resolve Private Endpoints?",
      options: ["Private DNS zone", "Public zone only", "Hosts file", "MX record"],
      correct: [0],
      explanation: "Link the appropriate privatelink.* zone to client VNets.",
      learn: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns",
      learnTitle: "DNS configuration for Private Endpoints"
    },
    {
      id: 22037, type: "single",
      prompt: "Which identity option avoids storing keys when accessing Blob from an Azure VM?",
      options: ["Managed identity", "PAT", "Shared key in code", "Anonymous"],
      correct: [0],
      explanation: "Managed identities + RBAC grant access without secrets.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory",
      learnTitle: "Authorize access with Entra ID"
    },
    {
      id: 22038, type: "single",
      prompt: "Fill in the blank: A ______ access policy lets you revoke many SAS tokens by changing one object.",
      options: ["stored", "manual", "soft", "budget"],
      correct: [0],
      explanation: "Stored access policies centralize SAS properties.",
      learn: "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy",
      learnTitle: "Stored access policy"
    },
    {
      id: 22039, type: "single",
      prompt: "Which setting prevents use of account keys for Blob/Queue?",
      options: ["Disable Shared Key authorization", "Disable HTTPS", "Tags", "Budgets"],
      correct: [0],
      explanation: "Disabling Shared Key forces identity-based access.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/common/shared-key-authorization-prevent",
      learnTitle: "Prevent Shared Key authorization"
    },
    {
      id: 22040, type: "single",
      prompt: "Definition: Moving blobs between accounts/regions automatically for DR or distribution.",
      options: ["Object replication", "SAS", "NSG", "ARM"],
      correct: [0],
      explanation: "Object replication copies blobs asynchronously based on policies.",
      learn: "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview",
      learnTitle: "Object replication overview"
    }
  ]
});
