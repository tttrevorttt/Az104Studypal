// Advanced, scenario-driven AZ-104 question bank with per-question Learn links
window.QUESTION_BANK = [
  {
    section: "Virtual Networks",
    questions: [
      {
        id: 2001, type: "multi",
        prompt: "Contoso has a hub-and-spoke. Spokes route 0.0.0.0/0 to an NVA in the hub. Private Endpoints for Storage exist in the spokes. After enabling the default route to the NVA, blob access from VMs broke. Which TWO fixes are appropriate?",
        options: [
          "Add user-defined routes in spokes that send the Storage Private Endpoint IPs to Internet",
          "On the NVA, allow east-west traffic and disable SNAT for RFC1918 destinations",
          "Add a more specific /32 UDR for each Private Endpoint IP with next hop = None (bypass)",
          "Enable Service Endpoints for Storage on the subnets with Private Endpoints",
          "Link the privatelink.* Private DNS zone to the hub and spokes"
        ],
        correct: [1, 2],
        explanation: "NVA hairpin + SNAT breaks PE return path; disable SNAT for private ranges and add /32 blackhole (next hop None) for PE IPs so traffic stays local; service endpoints don’t apply to Private Endpoints, and DNS linking alone doesn’t fix routing.",
        learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview"
      },
      {
        id: 2002, type: "single",
        prompt: "You peer VNetA↔VNetB (both set to use remote gateways) and attach a VPN gateway only to VNetA. VMs in VNetB cannot reach on-prem. What’s the likely cause?",
        options: [
          "Missing NSG allow rules to on-prem address space on VNetB",
          "Both VNets set to 'Use remote gateways' but VNetA isn’t set to 'Allow gateway transit'",
          "ExpressRoute is required for transitive routing across peering",
          "VPN gateway must be in VNetB for BGP to work"
        ],
        correct: [1],
        explanation: "For a peered VNet to borrow a gateway, the gateway VNet must have 'Allow gateway transit' and the spoke must have 'Use remote gateways'; without gateway transit, traffic won’t flow.",
        learn: "https://learn.microsoft.com/azure/virtual-network/virtual-network-peering-overview#use-gateway-transit"
      },
      {
        id: 2003, type: "single",
        prompt: "You must publish an internal web app to partners over TLS with WAF and URL-based routing; VMs are in a spoke, no public IPs. Best design?",
        options: [
          "Standard Load Balancer + NSG + DNAT",
          "Application Gateway (WAF) in hub with Private Frontend to the app via Private IP/PE",
          "Azure Firewall DNAT to VM private IPs",
          "Public IP on the VM with self-signed cert"
        ],
        correct: [1],
        explanation: "App Gateway WAF provides L7 TLS termination, path routing, and can reach backends privately (via private IP or Private Link) without exposing VM public IPs.",
        learn: "https://learn.microsoft.com/azure/application-gateway/overview"
      },
      {
        id: 2004, type: "single",
        prompt: "After attaching an Azure NAT Gateway to a subnet hosting a high-concurrency app, outbound calls intermittently fail. What’s the first setting to check?",
        options: [
          "NAT Gateway idle timeout and concurrent SNAT port allocation",
          "VMSS health probe interval",
          "NSG priority of default deny outbound",
          "DNS recursion on Azure DNS"
        ],
        correct: [0],
        explanation: "SNAT port exhaustion/idle timeout on NAT Gateway can cause intermittent outbound failures; tune TCP idle timeout or add more public IPs to increase total SNAT ports.",
        learn: "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-gateway-snat"
      },
      {
        id: 2005, type: "multi",
        prompt: "You need Private Link to Azure SQL across multiple subscriptions and VNets. Choose all required components.",
        options: [
          "Private Endpoint in each VNet that hosts clients",
          "Private DNS zone privatelink.database.windows.net linked to all client VNets",
          "Service Endpoint for Microsoft.Sql on client subnets",
          "Public IP on the SQL server",
          "User-defined routes to force SQL traffic to on-prem"
        ],
        correct: [0, 1],
        explanation: "Private Link requires a PE in the client VNet and Private DNS zone linked to those VNets; service endpoints/public IP aren’t used for Private Link.",
        learn: "https://learn.microsoft.com/azure/azure-sql/database/private-endpoint-overview"
      },
      {
        id: 2006, type: "single",
        prompt: "Network Watcher’s 'IP flow verify' shows the NSG allows traffic, but 'Next hop' reports 'Virtual appliance'. The NVA denies the session. Where should you fix this?",
        options: [
          "Only change the NSG to allow the traffic",
          "Change the UDR next hop to Internet",
          "Allow/adjust rules on the NVA or its route table",
          "Delete the NVA and use App Gateway"
        ],
        correct: [2],
        explanation: "Effective routing steers packets to the NVA; the NVA policy must allow the flow or you must adjust its route domain; NSG alone won’t help.",
        learn: "https://learn.microsoft.com/azure/network-watcher/network-watcher-next-hop-overview"
      },
      {
        id: 2007, type: "single",
        prompt: "You need to capture packets from a production VM without VM reboot and minimal impact. Best native option?",
        options: [
          "Install Wireshark in the VM",
          "Azure Network Watcher packet capture via VM extension",
          "Mirror traffic to a network virtual appliance",
          "Enable NSG flow logs"
        ],
        correct: [1],
        explanation: "Network Watcher packet capture via extension collects pcap with low overhead and no reboot; NSG flow logs aren’t packet-level.",
        learn: "https://learn.microsoft.com/azure/network-watcher/network-watcher-packet-capture-overview"
      },
      {
        id: 2008, type: "single",
        prompt: "A spoke has Azure Firewall as egress via UDR 0.0.0.0/0→firewall. Private Endpoint access to Storage in the same region fails. What UDR fix is recommended?",
        options: [
          "Add 0.0.0.0/0→Internet on the PE subnet",
          "Add a /32 UDR for the Storage PE IP with next hop = None",
          "Change 0.0.0.0/0 next hop to Internet",
          "Remove NAT rules on the firewall"
        ],
        correct: [1],
        explanation: "PE traffic must stay in the VNet; a more specific /32 UDR with next hop None on the subnet bypasses the firewall for that private IP.",
        learn: "https://learn.microsoft.com/azure/virtual-network/virtual-networks-udr-overview"
      }
    ]
  },
  {
    section: "Storage",
    questions: [
      {
        id: 2101, type: "single",
        prompt: "You ingest logs into a Data Lake (ADLS Gen2) and need POSIX ACLs per folder plus Azure RBAC for account-level control. What combination is correct?",
        options: [
          "Only Azure RBAC is needed; ACLs are ignored",
          "Use Azure RBAC for account/share + POSIX ACLs for filesystem paths",
          "Only POSIX ACLs are evaluated for all scopes",
          "NTFS ACLs on Windows VMs control blob access"
        ],
        correct: [1],
        explanation: "ADLS Gen2 evaluates both: Azure RBAC gates account/filesystem operations; POSIX ACLs govern path-level access.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/data-lake-storage-access-control"
      },
      {
        id: 2102, type: "multi",
        prompt: "Legal requires WORM for 7 years and the ability to pause deletion during investigation. Choose the best configuration.",
        options: [
          "Container immutability policy (time-based) for 7 years",
          "Legal hold with a case ID for the container",
          "Soft delete with 365-day retention",
          "RA-GRS replication"
        ],
        correct: [0, 1],
        explanation: "Time-based immutability enforces retention; legal hold pauses deletions regardless of the timer; soft delete isn’t WORM.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/immutable-storage-overview"
      },
      {
        id: 2103, type: "single",
        prompt: "A vendor needs read access to a single container for 48 hours; access must be revocable immediately. What is the simplest and safest?",
        options: [
          "User delegation SAS (service SAS) on the container via Azure AD, scoped to read, 48-hour expiry",
          "Share account key1 and rotate later",
          "Assign Storage Blob Data Contributor at account scope",
          "Generate an account SAS with full permissions and send it"
        ],
        correct: [0],
        explanation: "A user delegation SAS (issued via Azure AD) scoped to the container with short expiry is least-privileged and revocable by key rotation or policy change.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-sas-overview#user-delegation-sas"
      },
      {
        id: 2104, type: "single",
        prompt: "Hot→Cool tiering after 30 days and permanent deletion after 365 is required for previous versions only. What features should you enable?",
        options: [
          "Versioning + Lifecycle Management rules",
          "Soft delete + Lifecycle",
          "Immutability + Soft delete",
          "ZRS + Lifecycle"
        ],
        correct: [0],
        explanation: "Versioning preserves prior versions; lifecycle rules can target noncurrent versions for tier/expiration.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview#noncurrent-version-actions"
      },
      {
        id: 2105, type: "single",
        prompt: "Azure Files must integrate with on-prem AD for NTFS-style permissions and SMB. Which high-level steps are needed?",
        options: [
          "Enable AD DS auth on the storage account, create the AD computer object, set share/NTFS ACLs",
          "Enable Azure AD Kerberos only",
          "Bind the storage account to LDAP",
          "Create a Key Vault secret with AD credentials"
        ],
        correct: [0],
        explanation: "For domain-auth SMB: enable AD DS auth, create the Kerberos computer object/SPN, then set SMB/NTFS ACLs.",
        learn: "https://learn.microsoft.com/azure/storage/files/storage-files-identity-auth-active-directory-domain-service-enable"
      },
      {
        id: 2106, type: "single",
        prompt: "Large archives are placed in Archive tier; compliance wants restores within hours. Which statement is true?",
        options: [
          "Archive retrieval is instantaneous but expensive",
          "Rehydration from Archive takes time (hours) and may incur cost; consider Cool tier for faster access",
          "You can read Archive data directly via SAS",
          "Immutability prevents rehydration"
        ],
        correct: [1],
        explanation: "Archive is offline; rehydration delays apply; for frequent/fast restore choose Cool.",
        learn: "https://learn.microsoft.com/azure/storage/blobs/storage-blob-rehydrate-from-archive"
      },
      {
        id: 2107, type: "multi",
        prompt: "You must secure a Storage account to private network only while allowing cross-subscription access from multiple VNets. Choose all required.",
        options: [
          "Disable public network access on the storage account",
          "Create Private Endpoints in each client VNet",
          "Link privatelink.blob.core.windows.net Private DNS to each client VNet (or a shared hub)",
          "Add Service Endpoints on all subnets",
          "Add the storage account on a public IP allowlist"
        ],
        correct: [0, 1, 2],
        explanation: "PE per client VNet, DNS linked, and Public Network Disabled are required; service endpoints/public IP allowlists are not used for Private Link.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-private-endpoints"
      },
      {
        id: 2108, type: "single",
        prompt: "You need double encryption at rest for blobs (platform + CMK). What should you configure?",
        options: [
          "Platform-managed keys only",
          "Customer-managed keys via a Disk Encryption Set",
          "Customer-managed keys for Storage (Key Vault) with infrastructure encryption enabled",
          "BitLocker inside a VM"
        ],
        correct: [2],
        explanation: "Enable CMK (Key Vault) for the storage account and turn on infrastructure encryption to achieve double encryption.",
        learn: "https://learn.microsoft.com/azure/storage/common/storage-service-encryption#infrastructure-encryption"
      }
    ]
  },
  {
    section: "Compute",
    questions: [
      {
        id: 2201, type: "single",
        prompt: "A web tier must reach 99.99% availability in one region. Which design is correct?",
        options: [
          "Two VMs in one Availability Set behind a Basic Load Balancer",
          "VMSS or VMs across Availability Zones behind a Standard Load Balancer",
          "One large VM with Premium SSDs",
          "VMs across two subnets with no load balancer"
        ],
        correct: [1],
        explanation: "Zone redundancy + Standard Load Balancer achieves 99.99% for the load-balanced endpoint.",
        learn: "https://learn.microsoft.com/azure/load-balancer/load-balancer-standard-overview#zone-redundancy"
      },
      {
        id: 2202, type: "single",
        prompt: "You want JIT OS updates with automatic health-gated rollouts on a VM Scale Set. What should you enable?",
        options: [
          "Automatic OS upgrades with health probes/extensions and rolling policy",
          "Manual updates and serial instance drain",
          "Availability Sets",
          "Spot eviction policy"
        ],
        correct: [0],
        explanation: "Automatic OS upgrades with health signals roll forward safely and can pause on unhealthy instances.",
        learn: "https://learn.microsoft.com/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-automatic-upgrade"
      },
      {
        id: 2203, type: "single",
        prompt: "A stateless processing tier needs sub-minute instance creation and no persistence. Best OS disk choice?",
        options: ["Standard HDD","Premium SSD","Ephemeral OS disk","Ultra Disk"],
        correct: [2],
        explanation: "Ephemeral OS disks are local and quick to provision; changes don’t persist.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/ephemeral-os-disks"
      },
      {
        id: 2204, type: "single",
        prompt: "You need consistent images across regions with RBAC-controlled sharing and versioning. What should you use?",
        options: [
          "Unmanaged VHDs in a storage account",
          "Azure Compute Gallery (Shared Image Gallery) with image versions",
          "Snapshots copied between subscriptions",
          "Only ARM templates"
        ],
        correct: [1],
        explanation: "Compute Gallery provides definitions, versions, replication, and RBAC sharing.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/shared-image-galleries"
      },
      {
        id: 2205, type: "single",
        prompt: "RDP access to a Windows VM was blocked by guest firewall. Fastest native recovery?",
        options: [
          "Rebuild the VM",
          "Run Command/VMAccess extension to add firewall rule",
          "Detach OS disk; edit offline",
          "Create a new NIC"
        ],
        correct: [1],
        explanation: "Run Command/VMAccess lets you modify the guest from the host agent without rebuild.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/windows/run-command"
      },
      {
        id: 2206, type: "single",
        prompt: "Which disk type is recommended for most production data disks needing high IOPS and low latency?",
        options: ["Standard HDD","Standard SSD","Premium SSD","Ultra Disk"],
        correct: [2],
        explanation: "Premium SSD fits most production performance needs; Ultra targets extreme workloads.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/disks-types#premium-ssd"
      },
      {
        id: 2207, type: "single",
        prompt: "You must place a multi-tier app for lowest latency between tiers. What Azure construct should you use?",
        options: [
          "Proximity Placement Group (PPG)",
          "Resource Group",
          "Update domain pinning",
          "Availability Set only"
        ],
        correct: [0],
        explanation: "PPGs co-locate resources physically to minimize network latency.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/co-location#proximity-placement-groups"
      },
      {
        id: 2208, type: "single",
        prompt: "Linux VMSS serving bursty traffic runs out of CPU and restarts slowly after scaling. Which improvement helps boot speed most?",
        options: [
          "Switch to ephemeral OS disks",
          "Attach Ultra Disks for OS",
          "Use Basic Load Balancer",
          "Decrease health probe interval"
        ],
        correct: [0],
        explanation: "Ephemeral OS disks drastically reduce instance provisioning/boot time for stateless nodes.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/ephemeral-os-disks"
      }
    ]
  },
  {
    section: "Identity",
    questions: [
      {
        id: 2301, type: "single",
        prompt: "Limit standing privileges for Global Admins; require approvals and MFA before use. What should you configure?",
        options: [
          "Assign Global Admin permanently",
          "Privileged Identity Management with eligible assignment, approval, and MFA",
          "Access reviews only",
          "Security defaults"
        ],
        correct: [1],
        explanation: "PIM provides eligible roles with approval/MFA/time-bound activation for least privilege.",
        learn: "https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-configure"
      },
      {
        id: 2302, type: "single",
        prompt: "Require MFA only when sign-in risk is Medium or above. What’s the correct control?",
        options: [
          "Conditional Access policy using Sign-in risk condition + Require MFA",
          "Per-user MFA",
          "Named locations with block",
          "User risk policy only"
        ],
        correct: [0],
        explanation: "Use Conditional Access with the Sign-in risk signal and grant 'Require MFA'.",
        learn: "https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-sign-in-risk"
      },
      {
        id: 2303, type: "single",
        prompt: "Helpdesk should reset passwords but not manage RBAC/roles. Best built-in role?",
        options: ["Global Administrator","User Administrator","Password Administrator","Security Administrator"],
        correct: [2],
        explanation: "Password Administrator can reset most user passwords without broad directory permissions.",
        learn: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference#password-administrator"
      },
      {
        id: 2304, type: "single",
        prompt: "An internal app must read profile info on behalf of the signed-in user. Which Microsoft Graph permission?",
        options: [
          "Application: Directory.Read.All",
          "Delegated: User.Read",
          "Application: User.Read.All",
          "offline_access only"
        ],
        correct: [1],
        explanation: "Delegated User.Read allows reading the signed-in user’s basic profile via delegated consent.",
        learn: "https://learn.microsoft.com/graph/permissions-reference#user-permissions"
      },
      {
        id: 2305, type: "multi",
        prompt: "You want to auto-assign Microsoft 365 licenses to new hires based on department. Choose the best approach.",
        options: [
          "Group-based licensing applied to a dynamic group (department attribute)",
          "Assign licenses per user via PowerShell only",
          "Access package without groups",
          "Conditional Access"
        ],
        correct: [0],
        explanation: "Group-based licensing + dynamic membership automates assignment/removal by attribute.",
        learn: "https://learn.microsoft.com/entra/identity/users/licensing-groups-assign"
      },
      {
        id: 2306, type: "single",
        prompt: "You need break-glass accounts that bypass Conditional Access. What is a recommended control?",
        options: [
          "Exclude the accounts from all CA policies and store long, strong credentials; monitor sign-in",
          "Grant Global Admin + disable password expiration",
          "Make them guest users",
          "Assign them to all access packages"
        ],
        correct: [0],
        explanation: "Emergency accounts should be excluded from CA, have strong credentials, and be monitored with alerts/limited use.",
        learn: "https://learn.microsoft.com/entra/identity/roles/security-emergency-access"
      },
      {
        id: 2307, type: "single",
        prompt: "A team needs to start/stop VMs across RGs but not delete them. Which is the least-privileged combination?",
        options: [
          "Virtual Machine Contributor at subscription scope",
          "Virtual Machine Operator on target RGs + RG 'CanNotDelete' lock",
          "Contributor on target RGs",
          "Owner on target RGs"
        ],
        correct: [1],
        explanation: "VM Operator supports start/stop without delete; adding a CanNotDelete lock protects the RG from accidental deletions.",
        learn: "https://learn.microsoft.com/azure/role-based-access-control/built-in-roles#virtual-machine-operator"
      },
      {
        id: 2308, type: "single",
        prompt: "You must validate access periodically for a group with privileged roles. What feature helps enforce review?",
        options: [
          "Access reviews in Entra ID",
          "Privileged access groups (PAG) disabled",
          "Conditional Access session control",
          "MFA registration policy"
        ],
        correct: [0],
        explanation: "Access reviews prompt resource owners to confirm continued need and remove stale access.",
        learn: "https://learn.microsoft.com/entra/id-governance/access-reviews-overview"
      }
    ]
  },
  {
    section: "Security",
    questions: [
      {
        id: 2401, type: "single",
        prompt: "You want time-bound inbound management (RDP/SSH) to VMs with no public IPs and audit of requests. Best feature?",
        options: [
          "Defender for Cloud Just-in-Time VM access",
          "Azure DDoS Network Protection",
          "NSG only",
          "ExpressRoute"
        ],
        correct: [0],
        explanation: "JIT opens management ports temporarily for approved IPs and logs requests; combine with Bastion for no public IPs.",
        learn: "https://learn.microsoft.com/azure/defender-for-cloud/just-in-time-access-overview"
      },
      {
        id: 2402, type: "multi",
        prompt: "Secure Key Vault access to private networks only; clients run in multiple VNets/subscriptions. Choose all required.",
        options: [
          "Disable public network access on KV",
          "Create Private Endpoint(s) in client VNets",
          "Link privatelink.vaultcore.azure.net Private DNS to the client VNets",
          "Add KV public IP to NSG allowlist"
        ],
        correct: [0, 1, 2],
        explanation: "Private Endpoints + Private DNS linking and public network disabled ensure private-only access.",
        learn: "https://learn.microsoft.com/azure/key-vault/general/private-link-service?tabs=azure-portal"
      },
      {
        id: 2403, type: "single",
        prompt: "You need platform-managed deployment of security agents to all new and existing VMs with centralized alerts. What plan/config should you enable?",
        options: [
          "Defender for Servers plan with auto-provisioning",
          "Azure Monitor only",
          "DDoS Standard",
          "Nothing; agents deploy by default"
        ],
        correct: [0],
        explanation: "Defender for Servers supports auto-provisioning of required agents and central security analytics.",
        learn: "https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers-introduction"
      },
      {
        id: 2404, type: "single",
        prompt: "An App Service must use a customer-managed certificate stored in Key Vault with controlled rotation. Which integration is correct?",
        options: [
          "Upload PFX to App Service only",
          "Key Vault certificate with access via Managed Identity",
          "Self-signed cert on a VMSS",
          "Store the cert as plain text in app settings"
        ],
        correct: [1],
        explanation: "Use Key Vault certificates and grant the app’s Managed Identity access to pull/auto-rotate.",
        learn: "https://learn.microsoft.com/azure/app-service/configure-ssl-certificate#use-a-certificate-from-azure-key-vault"
      },
      {
        id: 2405, type: "multi",
        prompt: "Azure Firewall will secure outbound traffic with FQDN rules and inbound DNAT. What subnet and rule requirements apply?",
        options: [
          "Deploy to a subnet named AzureFirewallSubnet with /26 or larger",
          "Use Application rules for FQDN filtering and DNAT rules for inbound",
          "Use only Network rules for all L7 filtering",
          "Place a public IP on each backend VM"
        ],
        correct: [0, 1],
        explanation: "Firewall must sit in AzureFirewallSubnet; Application rules do FQDN filtering; DNAT handles inbound; backends keep private IPs.",
        learn: "https://learn.microsoft.com/azure/firewall/overview"
      },
      {
        id: 2406, type: "single",
        prompt: "Disks must use CMK with centralized key lifecycle and rotation. What should you deploy?",
        options: [
          "Platform-managed keys",
          "BitLocker inside guest",
          "Disk Encryption Set linked to a Key Vault key",
          "Store keys in a config file"
        ],
        correct: [2],
        explanation: "A Disk Encryption Set references your KV key and applies CMK to managed disks.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/windows/disks-enable-customer-managed-keys-portal"
      },
      {
        id: 2407, type: "single",
        prompt: "You need to block risky legacy protocols (e.g., basic auth) across the tenant. Primary control?",
        options: [
          "Conditional Access policies blocking legacy authentication",
          "Per-user MFA",
          "Azure Policy",
          "NSG denies"
        ],
        correct: [0],
        explanation: "Conditional Access can block legacy/basic auth and require modern authentication.",
        learn: "https://learn.microsoft.com/entra/identity/conditional-access/block-legacy-authentication"
      },
      {
        id: 2408, type: "single",
        prompt: "A VM with public IP is under credential-stuffing attempts on 3389. Minimal-change mitigation?",
        options: [
          "Enable JIT and remove the public RDP exposure (use Bastion/JIT)",
          "Open 3389 to corporate IPs only and keep public IP on VM",
          "Increase NSG priority of allow-RDP",
          "Add Azure DDoS Standard"
        ],
        correct: [0],
        explanation: "Remove standing public RDP; use JIT + Bastion or restrict severely; DDoS doesn’t fix credential attacks.",
        learn: "https://learn.microsoft.com/azure/bastion/bastion-overview"
      }
    ]
  },
  {
    section: "Governance",
    questions: [
      {
        id: 2501, type: "single",
        prompt: "Enforce that resources are deployed only in 'centralus' and 'eastus2'. What should you use?",
        options: [
          "Azure Policy 'Allowed locations' with effect Deny",
          "Tags + naming convention",
          "Resource Graph query",
          "Budget alert"
        ],
        correct: [0],
        explanation: "Use a Deny policy to block deployments outside the approved regions.",
        learn: "https://learn.microsoft.com/azure/governance/policy/samples/allowed-locations"
      },
      {
        id: 2502, type: "single",
        prompt: "Prevent accidental deletion of a production resource group while allowing updates. Best control?",
        options: ["ReadOnly lock","CanNotDelete lock","Audit policy","Blueprint"],
        correct: [1],
        explanation: "A CanNotDelete lock blocks delete while allowing writes/updates.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/management/lock-resources"
      },
      {
        id: 2503, type: "single",
        prompt: "You need to version and share ARM/Bicep templates as first-class Azure resources across subscriptions.",
        options: [
          "Template Specs",
          "Email ZIPs",
          "Store in Tags",
          "Resource Graph"
        ],
        correct: [0],
        explanation: "Template Specs store and version templates with RBAC-controlled sharing.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/templates/template-specs"
      },
      {
        id: 2504, type: "multi",
        prompt: "You want a required 'CostCenter' tag at create time and an email when 80% of a $50k subscription budget is reached. Choose the controls.",
        options: [
          "Azure Policy 'Require a tag' with effect Deny",
          "Azure Policy 'Append' to add missing tags silently",
          "Cost Management > Budget at subscription with 80% alert",
          "Azure Monitor metric alert on CostCenter tag"
        ],
        correct: [0, 2],
        explanation: "Use Deny policy to enforce tag on create; create a subscription budget with threshold alert.",
        learn: "https://learn.microsoft.com/azure/governance/policy/samples/require-tag"
      },
      {
        id: 2505, type: "single",
        prompt: "You must exclude a single RG from an otherwise tenant-wide Policy initiative for a temporary exception. Correct approach?",
        options: [
          "Create a Policy exemption scoped to the RG with an expiration",
          "Remove the policy assignment from the management group",
          "Delete the policy definition",
          "Use tags to bypass policy"
        ],
        correct: [0],
        explanation: "Use Exemptions at the RG scope with justification/expiration to manage exceptions without removing the assignment.",
        learn: "https://learn.microsoft.com/azure/governance/policy/concepts/exemption"
      },
      {
        id: 2506, type: "single",
        prompt: "Ops wants a cross-tenant team to manage a subscription using their own identities. What’s the right service?",
        options: [
          "Azure Lighthouse",
          "Azure Bastion",
          "Azure Blueprints",
          "Azure DevTest Labs"
        ],
        correct: [0],
        explanation: "Azure Lighthouse enables cross-tenant delegated management using their identities and roles.",
        learn: "https://learn.microsoft.com/azure/lighthouse/overview"
      },
      {
        id: 2507, type: "single",
        prompt: "Which statement about inheritance is true?",
        options: [
          "RBAC and Policy assignments inherit down the scope hierarchy; deny cannot be overridden below",
          "Only tags inherit",
          "RGs inherit from subscriptions but not from management groups",
          "Deny assignments can be overridden with Owner role"
        ],
        correct: [0],
        explanation: "Assignments flow MG→subscription→RG→resource; deny is authoritative.",
        learn: "https://learn.microsoft.com/azure/role-based-access-control/overview#scope"
      },
      {
        id: 2508, type: "single",
        prompt: "You need inventory and query across subscriptions for all public IPs and their SKUs. Which tool is best?",
        options: [
          "Azure Resource Graph",
          "Azure Policy",
          "Azure Monitor Metrics",
          "Activity Log"
        ],
        correct: [0],
        explanation: "Resource Graph provides fast, at-scale inventory and query across subscriptions/tenants.",
        learn: "https://learn.microsoft.com/azure/governance/resource-graph/overview"
      }
    ]
  }
];
