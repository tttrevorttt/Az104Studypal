// Topic 2 — Implement and manage storage (15–20%)
// Sections match sub-topics. All items include a Learn link.

window.QUESTION_BANK = [
  {
    section: "Configure access to storage",
    questions: [
      {
        id: 12001, type: "multi",
        prompt: "You must restrict a storage account to private access only from multiple VNets/subscriptions. Clients include VMs and Azure Functions. Choose all required components.",
        options: [
          "Disable public network access on the storage account",
          "Create Private Endpoints in each client VNet (or one per service)",
          "Link the appropriate privatelink.* Private DNS zones to client VNets",
          "Enable service endpoints on client subnets instead of Private Endpoints"
        ],
        correct: [0, 1, 2],
        explanation: "Private Link requires a PE per VNet (per service) and Private DNS zone links; disable public network access to enforce private-only.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-private-endpoints"
      },
      {
        id: 12002, type: "single",
        prompt: "Dev wants to use Shared Key for quick tests but you must avoid broad exposure. Minimal safe approach?",
        options: [
          "Share account key in chat and rotate monthly",
          "Use a user delegation SAS with narrow permissions and short expiry",
          "Assign Storage Blob Data Owner at subscription scope",
          "Make the container anonymous public read"
        ],
        correct: [1],
        explanation: "A user delegation SAS (issued via Entra ID) scoped to exact permissions and short duration is least-privilege for ad-hoc access.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview#user-delegation-sas"
      }
    ]
  },
  {
    section: "Configure Azure Storage firewalls and virtual networks",
    questions: [
      {
        id: 12003, type: "single",
        prompt: "A storage account has network rules allowing only a specific VNet/subnet. A Function App with regional VNet integration cannot access blobs. What’s the best fix?",
        options: [
          "Add the Function App outbound IP to the storage firewall",
          "Create a Private Endpoint for Blob and use Private DNS from the Function App VNet",
          "Switch to service endpoints",
          "Enable public access"
        ],
        correct: [1],
        explanation: "Private Endpoint + DNS ensures private access from integrated workloads. Outbound IPs can change; service endpoints don’t apply to Functions with regional integration.",
        learn: "https://learn.microsoft.com/azure/azure-functions/functions-networking-options#private-endpoints"
      }
    ]
  },
  {
    section: "SAS tokens and stored access policies",
    questions: [
      {
        id: 12004, type: "single",
        prompt: "You issued a SAS token to a vendor for a container, but need to revoke it immediately. How can you invalidate the SAS without rotating account keys?",
        options: [
          "Delete the container",
          "Regenerate the SAS with Start time in the past",
          "Use a stored access policy; update or delete the policy the SAS references",
          "You cannot revoke a SAS"
        ],
        correct: [2],
        explanation: "SAS tied to a stored access policy can be revoked by changing or deleting that policy.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview#stored-access-policy"
      },
      {
        id: 12005, type: "multi",
        prompt: "Which two properties are essential to a least-privilege SAS for a data ingestion pipeline writing to one container?",
        options: [
          "Permissions: Write/Add/Create only",
          "Services: Blob only",
          "Resource Types: Service, Container, Object",
          "IP range restriction and short expiry"
        ],
        correct: [0, 3],
        explanation: "Limit permissions to what’s needed and restrict by IP/time. Service/resource types depend on whether using service SAS or account SAS.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview"
      }
    ]
  },
  {
    section: "Manage access keys; identity-based access for Azure Files",
    questions: [
      {
        id: 12006, type: "single",
        prompt: "Security demands removing Shared Key authorization for a storage account. What feature should you enable?",
        options: [
          "Disable public network access",
          "Require secure transfer",
          "Disable Shared Key access and require Azure AD authorization for Blob and Queue",
          "Enable immutability policy"
        ],
        correct: [2],
        explanation: "You can disable Shared Key authorization to enforce Azure AD (OAuth) for supported services.",
        learn: "https://learn.microsoft.com/azure/storage/common/shared-key-authorization-prevent"
      },
      {
        id: 12007, type: "single",
        prompt: "You must enable NTFS-style permissions for Azure Files with on-prem AD identities. High-level steps?",
        options: [
          "Enable AD DS authentication for Azure Files, create the computer object/SPN, then set share and NTFS ACLs",
          "Enable Azure AD Kerberos only",
          "Bind LDAP to the storage account",
          "Store AD credentials in Key Vault"
        ],
        correct: [0],
        explanation: "Domain-auth SMB requires AD DS integration and proper identity/SPN setup, followed by ACL configuration.",
        learn: "https://learn.microsoft.com/azure/storage/files/storage-files-identity-ad-ds-enable"
      }
    ]
  },
  {
    section: "Create and configure storage accounts; redundancy",
    questions: [
      {
        id: 12008, type: "single",
        prompt: "Your app requires zone failure resilience and read access from a paired region for DR drills. Which redundancy option fits?",
        options: ["LRS","ZRS","GZRS","RA-GRS"],
        correct: [2],
        explanation: "GZRS provides zone redundancy; for read access in the secondary region use RA-GZRS (GZRS + RA).",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-redundancy"
      },
      {
        id: 12009, type: "single",
        prompt: "Your app requires zone failure resilience and read access from a paired region for DR drills. Which redundancy option fits?",
        options: ["LRS","ZRS","GZRS","RA-GZRS"],
        correct: [3],
        explanation: "RA-GZRS combines zone-redundant storage (GZRS) with read access to the secondary region.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/object-replication-overview"
      }
    ]
  },
  {
    section: "Configure storage account encryption",
    questions: [
      {
        id: 12010, type: "single",
        prompt: "Compliance mandates double encryption (platform + CMK) for blobs. What must you configure?",
        options: [
          "Platform-managed keys only",
          "Customer-managed key in Key Vault and enable infrastructure encryption",
          "Disk Encryption Set",
          "Per-blob encryption with client-side keys only"
        ],
        correct: [1],
        explanation: "Enable CMK on the storage account and turn on infrastructure encryption for double encryption.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-service-encryption#infrastructure-encryption"
      }
    ]
  },
  {
    section: "Manage data with Storage Explorer and AzCopy",
    questions: [
      {
        id: 12011, type: "single",
        prompt: "You need to sync a local folder to a blob container nightly, deleting blobs that no longer exist locally. Best AzCopy command pattern?",
        options: [
          "azcopy copy --recursive --overwrite=ifSourceNewer",
          "azcopy sync <local> <containerURL> --delete-destination=true",
          "azcopy make --recursive",
          "azcopy remove --include-pattern=*"
        ],
        correct: [1],
        explanation: "AzCopy 'sync' supports deleting destination files not present at source.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-use-azcopy-blobs#sync-files"
      },
      {
        id: 12012, type: "single",
        prompt: "Storage Explorer cannot connect to a private-only storage account. What must be configured?",
        options: [
          "Public network access",
          "Private Endpoint and DNS resolution from the client network (e.g., via VPN/ExpressRoute)",
          "Account SAS with full permissions",
          "Azure AD authentication disabled"
        ],
        correct: [1],
        explanation: "For private-only accounts, the client must resolve and reach the private endpoint via private connectivity.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-private-endpoints"
      }
    ]
  },
  {
    section: "Configure Azure Files and Azure Blob Storage",
    questions: [
      {
        id: 12013, type: "single",
        prompt: "You need a 20 TB Azure file share with snapshots and AD DS authentication. Which file share type?",
        options: ["Standard (GPv2)","Premium (FileStorage)","NFS v3","Block blob"],
        correct: [1],
        explanation: "Premium FileStorage account supports large shares with performance and snapshots; AD integration is supported.",
        learn: "https://learn.microsoft.com/azure/storage/files/storage-files-scale-targets"
      },
      {
        id: 12014, type: "single",
        prompt: "A container requires private access and lifecycle rules. What account kind is appropriate?",
        options: ["Storage (classic)","BlobStorage (classic)","General-purpose v2 (GPv2)","FileStorage"],
        correct: [2],
        explanation: "GPv2 supports modern features: lifecycle management, tiers, soft delete, etc.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-account-overview"
      }
    ]
  },
  {
    section: "Configure storage tiers; soft delete; snapshots; lifecycle; versioning",
    questions: [
      {
        id: 12015, type: "multi",
        prompt: "Requirements: (1) move noncurrent blob versions to Cool after 30 days; (2) delete them after 365 days; (3) recover accidental deletes within 14 days. Choose features.",
        options: [
          "Blob versioning",
          "Lifecycle management with noncurrent version rules",
          "Soft delete for blobs (14 days)",
          "Container immutability policy"
        ],
        correct: [0, 1, 2],
        explanation: "Versioning + lifecycle rules target noncurrent versions; soft delete enables recovery of deletions.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/versioning-overview"
      },
      {
        id: 12016, type: "single",
        prompt: "You placed data in Archive tier but need to read it in hours. What should you do?",
        options: [
          "Read directly from Archive",
          "Rehydrate to Hot or Cool and wait for completion; consider Cool for faster access",
          "Switch account redundancy to GRS",
          "Enable immutability"
        ],
        correct: [1],
        explanation: "Archive is offline; rehydrate to an online tier before reading.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/storage-blob-rehydrate-from-archive"
      },
      {
        id: 12017, type: "single",
        prompt: "Enable soft delete for Azure Files with 30-day retention and protect snapshots. Where is it configured?",
        options: [
          "On the storage account → Data protection → File shares soft delete",
          "On the file share → Configuration",
          "In Azure Backup policy",
          "It is not supported for Azure Files"
        ],
        correct: [0],
        explanation: "Soft delete for file shares is configured at the account under Data protection.",
        learn: "https://learn.microsoft.com/azure/storage/files/storage-files-enable-soft-delete"
      }
    ]
  },
  {
    section: "Object replication; redundancy nuances",
    questions: [
      {
        id: 12018, type: "single",
        prompt: "Object replication fails to replicate new blobs. Likely missing prerequisite?",
        options: [
          "Versioning enabled on source and destination",
          "Premium account kind",
          "Immutability policy",
          "Customer-managed keys disabled"
        ],
        correct: [0],
        explanation: "Object replication requires versioning on both source and destination containers.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/object-replication-overview#prerequisites"
      }
    ]
  },
  {
    section: "Security and networking extras",
    questions: [
      {
        id: 12019, type: "single",
        prompt: "After attaching a NAT Gateway for outbound, clients behind it intermittently fail uploads to Blob. First setting to check?",
        options: [
          "NAT Gateway SNAT port allocation and idle timeout",
          "Storage account tier",
          "Soft delete retention",
          "Subscription RBAC"
        ],
        correct: [0],
        explanation: "High-concurrency uploads can exhaust SNAT ports; adjust timeout or add public IPs.",
        learn: "https://learn.microsoft.com/azure/nat-gateway/troubleshoot-nat-gateway-snat"
      },
      {
        id: 12020, type: "multi",
        prompt: "You’re securing a storage account with Private Link but blob access fails from a peered VNet. Choose the likely fixes.",
        options: [
          "Link the privatelink.blob.core.windows.net zone to the peered VNet or shared hub",
          "Add /32 UDRs with next hop None for PE IPs to bypass NVA",
          "Enable service endpoints on the client subnet",
          "Assign Storage Blob Data Owner at subscription scope"
        ],
        correct: [0, 1],
        explanation: "DNS + routing (avoid hairpin/SNAT) are common blockers. Service endpoints don’t apply to Private Link.",
        learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview"
      }
    ]
  }
];

// Additional practice questions appended for Topic 2
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 12021, type: "single",
      prompt: "You must prevent clients from using account keys and force identity-based authorization for Blob and Queue. What control should you enable?",
      options: [
        "Infrastructure encryption",
        "Disable Shared Key authorization for the account",
        "Immutable storage",
        "Service endpoints"
      ],
      correct: [1],
      explanation: "Disabling Shared Key enforces OAuth/Entra ID for supported services.",
      learn: "https://learn.microsoft.com/azure/storage/common/shared-key-authorization-prevent"
    },
    {
      id: 12022, type: "single",
      prompt: "An app requires TCP SMB access to Azure file shares from on-prem AD users. What must be configured?",
      options: [
        "Azure Files AD DS authentication and proper NTFS/share ACLs",
        "Blob NFSv3",
        "SAS only",
        "Anonymous access"
      ],
      correct: [0],
      explanation: "AD DS integration enables Kerberos authentication for SMB and NTFS permissions.",
      learn: "https://learn.microsoft.com/azure/storage/files/storage-files-identity-auth-active-directory-domain-service-enable"
    },
    {
      id: 12023, type: "multi",
      prompt: "You need private-only access from AKS and an App Service to the same storage account. Choose TWO components.",
      options: [
        "Private Endpoints for Blob/File",
        "Private DNS zone links to both VNets",
        "Service endpoints only",
        "Public network access enabled"
      ],
      correct: [0, 1],
      explanation: "Private Endpoint + DNS linking are required; service endpoints or public access are not.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-private-endpoints"
    },
    {
      id: 12024, type: "single",
      prompt: "You created an account SAS with 'rl' permissions for blobs but uploads succeed and deletes fail. Why?",
      options: [
        "The token has write permissions implicitly",
        "Permissions were cached",
        "Account SAS 'rl' allows read and list only; delete requires 'd'",
        "Container is public"
      ],
      correct: [2],
      explanation: "SAS permissions are explicit; 'd' is required to delete.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview#sas-permissions"
    },
    {
      id: 12025, type: "single",
      prompt: "A compliance policy requires WORM for 1 year on specific containers but allows legal hold overrides. Which feature?",
      options: [
        "Soft delete",
        "Container immutability policy (time-based retention + legal hold)",
        "Versioning only",
        "Snapshots only"
      ],
      correct: [1],
      explanation: "Immutability policies provide WORM with retention and legal holds.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/immutable-policy-overview"
    },
    {
      id: 12026, type: "multi",
      prompt: "You must migrate 30 TB from on-prem to Blob with maximum throughput and checkpointing. Choose TWO tools/settings.",
      options: [
        "AzCopy with /NC tuning and --from-to=LocalBlob",
        "Storage Explorer only",
        "Data Box to seed large data then AzCopy for delta",
        "VPN throttle to 100 Mbps"
      ],
      correct: [0, 2],
      explanation: "AzCopy is optimal for fast transfer; Data Box can bulk-ingest, followed by delta over network.",
      learn: "https://learn.microsoft.com/azure/databox/data-box-overview"
    },
    {
      id: 12027, type: "single",
      prompt: "Lifecycle rules should move blobs to Cool after 30 days of last modification and delete after 365 days. Where do you configure this?",
      options: [
        "Blob container → Access control",
        "Storage account → Lifecycle management rules",
        "Azure Policy",
        "Resource group tags"
      ],
      correct: [1],
      explanation: "Lifecycle management is configured at the storage account level.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview"
    },
    {
      id: 12028, type: "single",
      prompt: "A Function App with VNet integration fails to reach a storage account using service endpoints. Best fix?",
      options: [
        "Switch to Private Endpoints and Private DNS",
        "Add Function App outbound IPs to firewall",
        "Disable HTTPS",
        "Use CORS"
      ],
      correct: [0],
      explanation: "Regional VNet integration does not work with service endpoints for storage; use Private Endpoints.",
      learn: "https://learn.microsoft.com/azure/azure-functions/functions-networking-options#private-endpoints"
    },
    {
      id: 12029, type: "multi",
      prompt: "You need cross-account, cross-region replication of blobs with minimal code changes. Choose TWO prerequisites.",
      options: [
        "Enable versioning on both containers",
        "Enable object replication policy",
        "Switch to Classic storage",
        "Use Archive tier on source"
      ],
      correct: [0, 1],
      explanation: "Object replication requires versioning and a replication policy across accounts/regions.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/object-replication-overview#prerequisites"
    },
    {
      id: 12030, type: "single",
      prompt: "A SAS issued to a vendor must be revocable without rotating account keys. What should you do?",
      options: [
        "Use a stored access policy and delete/update it",
        "Issue an account key",
        "Use service endpoints",
        "Enable soft delete"
      ],
      correct: [0],
      explanation: "SAS tokens linked to a stored access policy can be invalidated by changing or removing the policy.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview#stored-access-policy"
    },
    {
      id: 12031, type: "single",
      prompt: "Your app reads frequently written small blobs. Which performance setting can improve read performance on the client?",
      options: [
        "Increase DNS TTL",
        "Enable blob versioning",
        "Use read-access geo-redundant endpoints (RA-GZRS) if multi-region read is needed",
        "Disable HTTPS"
      ],
      correct: [2],
      explanation: "RA-* endpoints provide read access to secondary region, improving read availability and locality when needed.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-redundancy"
    },
    {
      id: 12032, type: "single",
      prompt: "You enabled soft delete for blobs (14 days). A container was deleted 10 days ago. What is required to restore it?",
      options: [
        "Nothing; soft delete for blobs does not cover containers",
        "Container soft delete must be enabled to restore the container",
        "Restore via Azure Backup",
        "Recreate the container and blobs automatically appear"
      ],
      correct: [1],
      explanation: "Container soft delete is separate from blob soft delete.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/soft-delete-container-overview"
    },
    {
      id: 12033, type: "multi",
      prompt: "Operational backup for blobs must protect critical containers. Choose TWO prerequisites.",
      options: [
        "Backup vault and policy",
        "Versioning enabled",
        "Azure Site Recovery",
        "Private Endpoint disabled"
      ],
      correct: [0, 1],
      explanation: "Operational backup leverages versioning and a Backup vault policy.",
      learn: "https://learn.microsoft.com/azure/backup/blob-backup-overview#prerequisites"
    },
    {
      id: 12034, type: "single",
      prompt: "A data pipeline writes to a single container using SAS. Least privilege permission set?",
      options: [
        "rlwd",
        "racwdl",
        "wac (Write/Add/Create)",
        "f (Filter)"
      ],
      correct: [2],
      explanation: "For ingestion, Write/Add/Create is typically sufficient.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview#sas-permissions"
    },
    {
      id: 12035, type: "single",
      prompt: "You need double encryption for a storage account. Which two settings together satisfy this?",
      options: [
        "Customer-managed keys (CMK) and infrastructure encryption",
        "LRS and ZRS",
        "Archive tier and CMK",
        "Soft delete and CMK"
      ],
      correct: [0],
      explanation: "Double encryption is achieved with CMK plus infrastructure encryption.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-service-encryption#infrastructure-encryption"
    },
    {
      id: 12036, type: "single",
      prompt: "A private-only account is unreachable from a peered VNet that routes through an NVA. First routing fix to try?",
      options: [
        "/32 UDR with next hop None to the Private Endpoint IP",
        "0.0.0.0/0 to Internet",
        "Enable service endpoints",
        "Use public IPs on VMs"
      ],
      correct: [0],
      explanation: "Ensure traffic to PE stays local and bypasses appliances that SNAT/hairpin.",
      learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview#dns-configuration"
    },
    {
      id: 12037, type: "single",
      prompt: "Your storage firewall allows a VNet/subnet, but a VM with multiple NICs fails access. Likely cause?",
      options: [
        "The VM must have a public IP",
        "The request is sourced from the wrong NIC/subnet not allowed by firewall",
        "Soft delete is enabled",
        "Archive tier blocks access"
      ],
      correct: [1],
      explanation: "Ensure egress path uses the allowed subnet/NIC; otherwise the firewall blocks it.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-network-security"
    },
    {
      id: 12038, type: "multi",
      prompt: "You must share blobs to a partner via HTTPS only for 48 hours and audit access. Choose TWO controls.",
      options: [
        "SAS with HTTPS-only and expiry",
        "Stored access policy for easy revocation",
        "Public access level: Blob",
        "Account key sharing"
      ],
      correct: [0, 1],
      explanation: "Short-lived SAS referencing a stored access policy provides scoped, revocable access.",
      learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview"
    },
    {
      id: 12039, type: "single",
      prompt: "A lifecycle rule does not move noncurrent versions. Which setting is likely missing?",
      options: [
        "Versioning enabled",
        "Soft delete",
        "Immutability",
        "Infrastructure encryption"
      ],
      correct: [0],
      explanation: "Rules that target noncurrent versions require versioning.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/versioning-overview"
    },
    {
      id: 12040, type: "single",
      prompt: "Team requests public anonymous read access to a container. Corporate policy forbids this. What is the recommended alternative?",
      options: [
        "Use a short-lived SAS for needed objects",
        "Grant Storage Blob Data Contributor at subscription",
        "Create a CORS rule",
        "Disable HTTPS"
      ],
      correct: [0],
      explanation: "Use SAS for scoped, time-bound public sharing rather than enabling anonymous access.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/anonymous-read-access-prevent"
    }
  ]
});
