// Topic 3 — Deploy and manage Azure compute resources (20–25%)
// Format consumed by your site: window.QUESTION_BANK = [{ section, questions: [...] }]

window.QUESTION_BANK = [
  {
    section: "Automate deployment (ARM templates & Bicep)",
    questions: [
      {
        id: 13001, type: "single",
        prompt: "Your team commits a Bicep file that deploys a VM and a NIC. During review, you see the NIC isn’t explicitly depended on by the VM. The VM intermittently fails with 'NIC not found'. What’s the best fix?",
        options: [
          "Add a retry loop in the deployment script",
          "Add an explicit dependsOn from the VM to the NIC in Bicep",
          "Switch to ARM JSON to get stronger dependency resolution",
          "Deploy the NIC in a separate template"
        ],
        correct: [1],
        explanation: "Although Bicep infers many dependencies, referencing a resource ID built with string interpolation can break implicit detection. An explicit `dependsOn` guarantees ordering.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/resource-dependencies"
      },
      {
        id: 13002, type: "single",
        prompt: "You need to review what a Bicep deployment will send to Azure for change control. What should you generate?",
        options: [
          "A 'what-if' result followed by the exported template",
          "A manual list of resources from the portal",
          "A DSC configuration",
          "A resource graph query"
        ],
        correct: [0],
        explanation: "`what-if` previews changes and exporting the compiled ARM JSON (via `bicep build`) shows the exact payload for approval.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/deploy-what-if"
      },
      {
        id: 13003, type: "multi",
        prompt: "A partner shared an ARM template you must deploy across three subscriptions with different tags and SKUs. Choose the TWO most maintainable approaches.",
        options: [
          "Parameterize tags and SKU; pass parameter files per subscription",
          "Copy the template thrice and hardcode values",
          "Decompile the JSON to Bicep and use modules with per-env parameter files",
          "Embed PowerShell inline to mutate the JSON pre-deployment"
        ],
        correct: [0, 2],
        explanation: "Parameterization + per-env parameter files or modular Bicep provides clean reuse without duplicating templates.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/modules"
      },
      {
        id: 13004, type: "single",
        prompt: "You must convert an existing ARM JSON template to Bicep for maintainability. What command should you use?",
        options: [
          "az bicep transpile",
          "bicep decompile <template.json>",
          "az deployment group export",
          "az bicep export"
        ],
        correct: [1],
        explanation: "`bicep decompile` converts ARM JSON to Bicep for easier authoring.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/decompile"
      },
      {
        id: 13005, type: "single",
        prompt: "A deployment of a VM extension fails with 'UserAssignedIdentity not found'. The extension references a UAMI declared in another module. What is the simplest fix?",
        options: [
          "Add a cross-subscription role assignment",
          "Expose the UAMI resourceId output from its module and use it as an input; add an implicit dependency via that output",
          "Switch to System-Assigned identity",
          "Deploy the extension manually post-deployment"
        ],
        correct: [1],
        explanation: "Passing the UAMI ID from the producing module to the consuming module establishes a data dependency and ordering.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/modules#module-outputs"
      }
    ]
  },
  {
    section: "Create and configure virtual machines",
    questions: [
      {
        id: 13006, type: "single",
        prompt: "A stateless API must scale quickly; you want < 1 minute instance creation and no OS persistence. Best OS disk option?",
        options: [
          "Standard HDD managed disk",
          "Premium SSD managed disk",
          "Ephemeral OS disk",
          "Ultra Disk for OS"
        ],
        correct: [2],
        explanation: "Ephemeral OS disks live on the host cache/local storage, reduce provisioning time, and are ideal for stateless instances.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/ephemeral-os-disks"
      },
      {
        id: 13007, type: "multi",
        prompt: "You must achieve 99.99% availability for the public web tier in a single region. Pick the TWO requirements.",
        options: [
          "Standard Load Balancer or Application Gateway in front of instances",
          "Place VMs across Availability Zones",
          "Use Basic Load Balancer",
          "Use Availability Sets only"
        ],
        correct: [0, 1],
        explanation: "Zone redundancy plus a Standard LB/App Gateway gives the SLA. Basic LB and AS without zones won’t meet 99.99%.",
        learn: "https://learn.microsoft.com/azure/load-balancer/load-balancer-standard-overview#zone-redundancy"
      },
      {
        id: 13008, type: "single",
        prompt: "You need to recover RDP access blocked by a guest firewall rule without redeploying the VM. Fastest native option?",
        options: [
          "Use Run Command (VMAccess) to add a firewall rule",
          "Detach the OS disk and edit offline",
          "Enable Azure Bastion",
          "Reset the NIC"
        ],
        correct: [0],
        explanation: "Run Command/VMAccess can change guest config through the agent without rebuilding.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/windows/run-command"
      }
    ]
  },
  {
    section: "Manage VM sizes and disks",
    questions: [
      {
        id: 13009, type: "single",
        prompt: "A database VM needs high IOPS and predictable latency but not the extreme performance of Ultra Disk. Which disk type fits most production cases?",
        options: ["Standard HDD","Standard SSD","Premium SSD","Ultra Disk"],
        correct: [2],
        explanation: "Premium SSD generally suits production latency/IOPS needs; Ultra targets extreme workloads.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/disks-types#premium-ssd"
      },
      {
        id: 13010, type: "single",
        prompt: "You plan to resize a VM to a size that doesn’t support accelerated networking. What happens to the NIC if it was enabled previously?",
        options: [
          "Deployment fails",
          "Accelerated networking is silently disabled on resize",
          "NIC is deleted and recreated",
          "VM must be redeployed"
        ],
        correct: [1],
        explanation: "If the chosen size doesn’t support it, accelerated networking is disabled on that NIC.",
        learn: "https://learn.microsoft.com/azure/virtual-network/accelerated-networking-overview"
      }
    ]
  },
  {
    section: "Disk encryption & security",
    questions: [
      {
        id: 13011, type: "single",
        prompt: "Compliance asks for at-rest encryption with your own keys on managed disks. What should you deploy?",
        options: [
          "Azure Disk Encryption (inside-guest BitLocker/DM-Crypt)",
          "Encryption at host only",
          "Disk Encryption Set referencing a Key Vault key (CMK)",
          "Customer-managed keys on the storage account"
        ],
        correct: [2],
        explanation: "CMK for managed disks is configured via a Disk Encryption Set that references a Key Vault key.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/disks-enable-customer-managed-keys-portal"
      },
      {
        id: 13012, type: "single",
        prompt: "You enable 'Encryption at host' for a VMSS. What does it encrypt?",
        options: [
          "Only the OS disk",
          "OS and data disks via host-based encryption, including temp disks",
          "Only Azure Backup traffic",
          "Only the boot diagnostics account"
        ],
        correct: [1],
        explanation: "Encryption at host encrypts data at the host layer for OS, data, and temp disks.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/disks-enable-host-based-encryption-portal"
      }
    ]
  },
  {
    section: "Move VMs, regions, and resource groups",
    questions: [
      {
        id: 13013, type: "single",
        prompt: "You need to move a VM to a different subscription in the same tenant. What is a key prerequisite?",
        options: [
          "Both subscriptions must trust the same Key Vault",
          "Both subscriptions must be in the same tenant and the resource types must support move",
          "The VM must be Premium size",
          "Disable RBAC at source"
        ],
        correct: [1],
        explanation: "Cross-subscription moves require same tenant and move-supported resource types.",
        learn: "https://learn.microsoft.com/azure/azure-resource-manager/management/move-resource-group-and-subscription"
      },
      {
        id: 13014, type: "single",
        prompt: "You must move a set of VMs and networking to another region with minimal downtime and dependency ordering. Best Azure service?",
        options: [
          "Manual export/import templates",
          "Azure Resource Mover",
          "Azure Migrate Server Migration",
          "ASR test failover"
        ],
        correct: [1],
        explanation: "Resource Mover orchestrates region-to-region moves for Azure resources with dependency awareness.",
        learn: "https://learn.microsoft.com/azure/resource-mover/overview"
      }
    ]
  },
  {
    section: "Availability sets & zones; scale sets",
    questions: [
      {
        id: 13015, type: "single",
        prompt: "You’re designing a VMSS for a bursty API. Provisioning is too slow. Which change most directly improves boot/provision time?",
        options: [
          "Switch to ephemeral OS disks",
          "Use Basic Load Balancer",
          "Increase health probe interval",
          "Enable boot diagnostics"
        ],
        correct: [0],
        explanation: "Ephemeral OS disks significantly reduce instance provisioning time for stateless workloads.",
        learn: "https://learn.microsoft.com/azure/virtual-machines/ephemeral-os-disks"
      },
      {
        id: 13016, type: "single",
        prompt: "You need safe, health-gated OS image rollouts to a VMSS. What feature should you enable?",
        options: [
          "Manual upgrades",
          "Automatic OS upgrades with health probes and automatic rolling",
          "Scale-in policy",
          "Availability Sets"
        ],
        correct: [1],
        explanation: "Automatic OS upgrades evaluate health and roll forward safely across the scale set.",
        learn: "https://learn.microsoft.com/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-automatic-upgrade"
      }
    ]
  },
  {
    section: "Containers: ACR, ACI, ACA",
    questions: [
      {
        id: 13017, type: "multi",
        prompt: "You need to restrict image pulls to private networks and rotate credentials centrally for AKS and ACI. Choose TWO controls.",
        options: [
          "Use ACR Private Endpoints and link Private DNS to client VNets",
          "Enable anonymous pull on ACR",
          "Use Managed Identity for pulls where supported",
          "Expose ACR over public IP with firewall allowlist only"
        ],
        correct: [0, 2],
        explanation: "Private Endpoints ensure private reachability; Managed Identity avoids secrets. Anonymous/public access is not recommended.",
        learn: "https://learn.microsoft.com/azure/container-registry/container-registry-private-link"
      },
      {
        id: 13018, type: "single",
        prompt: "You must run a container for a daily batch for 20 minutes with minimal control plane overhead. Best service?",
        options: [
          "Azure Container Instances",
          "Azure Container Apps",
          "AKS",
          "App Service"
        ],
        correct: [0],
        explanation: "ACI is ideal for short-lived, simple container runs without long-lived control planes.",
        learn: "https://learn.microsoft.com/azure/container-instances/container-instances-overview"
      },
      {
        id: 13019, type: "single",
        prompt: "You need Dapr, autoscaling by queue depth, and revision-based traffic splitting for HTTP microservices. Best choice?",
        options: [
          "ACI with cron",
          "Container Apps",
          "AKS with Virtual Nodes",
          "App Service Linux"
        ],
        correct: [1],
        explanation: "Azure Container Apps natively supports Dapr, KEDA autoscaling, and traffic splitting across revisions.",
        learn: "https://learn.microsoft.com/azure/container-apps/overview"
      }
    ]
  },
  {
    section: "App Service plans & apps",
    questions: [
      {
        id: 13020, type: "single",
        prompt: "You host multiple APIs; some are CPU-heavy at night, others spike during the day. You want independent scaling and cost control. What should you do?",
        options: [
          "Put all apps into one large App Service plan",
          "Use separate App Service plans per workload pattern",
          "Use deployment slots for scaling",
          "Use Free tier for all and scale out"
        ],
        correct: [1],
        explanation: "Apps in the same plan share compute; separate plans allow independent scaling and isolation.",
        learn: "https://learn.microsoft.com/azure/app-service/overview-hosting-plans"
      },
      {
        id: 13021, type: "single",
        prompt: "You need automated HTTPS with managed certs and no downtime deployments. Which features apply?",
        options: [
          "Managed certificates + deployment slots",
          "Private endpoint only",
          "Self-signed certificates",
          "WebJobs"
        ],
        correct: [0],
        explanation: "Managed certs simplify TLS and slots enable staged deployments with zero-downtime swaps.",
        learn: "https://learn.microsoft.com/azure/app-service/configure-ssl-certificate"
      },
      {
        id: 13022, type: "multi",
        prompt: "An internal API on App Service must be private-only to a hub VNet, while admins manage via public portal. Choose two.",
        options: [
          "Enable Private Endpoint for the app",
          "Disable public network access entirely",
          "Use Access Restrictions to allow only Azure Portal IPs",
          "Integrate with VNet (outbound) and use Private DNS zone"
        ],
        correct: [0, 3],
        explanation: "Private Endpoint + Private DNS offers private ingress; VNet integration enables private outbound. You don’t need to fully disable public access if you rely on PE.",
        learn: "https://learn.microsoft.com/azure/app-service/networking/private-endpoint"
      },
      {
        id: 13023, type: "single",
        prompt: "You mapped a custom domain to an App Service but HTTPS fails with certificate mismatch. What likely step is missing?",
        options: [
          "A TXT record for domain verification",
          "A CAA record",
          "A DNS A or CNAME pointing to the app and a bound certificate for the host name",
          "A PTR record"
        ],
        correct: [2],
        explanation: "Custom domains require DNS mapping and binding a cert for that host name in App Service.",
        learn: "https://learn.microsoft.com/azure/app-service/app-service-web-tutorial-custom-domain"
      },
      {
        id: 13024, type: "single",
        prompt: "Backups for App Service must include database connection strings. Where do you configure this?",
        options: [
          "In Backup center only",
          "In the app’s Backup blade and include storage/DB settings",
          "In Azure Monitor",
          "On the App Service plan"
        ],
        correct: [1],
        explanation: "App Service has a native backup feature that includes app content and selected settings.",
        learn: "https://learn.microsoft.com/azure/app-service/manage-backup"
      }
    ]
  }
];

// Additional practice questions appended for Topic 3
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 13025, type: "single",
      prompt: "You need to preview resource changes for a Bicep deployment to a resource group. Which command helps validate without applying?",
      options: [
        "az deployment group validate",
        "az monitor metrics list",
        "az role assignment list",
        "az vm run-command invoke"
      ],
      correct: [0],
      explanation: "Validation and what-if help preview changes pre-deployment.",
      learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/deploy-what-if"
    },
    {
      id: 13026, type: "single",
      prompt: "A web app requires zero-downtime rollouts. Which App Service feature allows testing a new version before swapping?",
      options: ["Deployment slots","Scale-out","Run Command","Always On"],
      correct: [0],
      explanation: "Slots enable staged deployments and smooth swaps.",
      learn: "https://learn.microsoft.com/azure/app-service/deploy-staging-slots"
    },
    {
      id: 13027, type: "multi",
      prompt: "You want private ingress to an internal App Service app and private egress to a DB. Choose TWO features.",
      options: [
        "Private Endpoint for inbound",
        "VNet integration for outbound",
        "Public IP with access restrictions",
        "Basic Load Balancer"
      ],
      correct: [0, 1],
      explanation: "Private Endpoint secures inbound; VNet integration enables private outbound to resources like DBs.",
      learn: "https://learn.microsoft.com/azure/app-service/networking/private-endpoint"
    },
    {
      id: 13028, type: "single",
      prompt: "A VMSS must safely roll out OS updates with health checks. Which setting?",
      options: ["Automatic OS upgrades","Upgrade policy: Manual only","Basic LB","Dedicated host"],
      correct: [0],
      explanation: "Automatic OS upgrades can gate on health and roll forward.",
      learn: "https://learn.microsoft.com/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-automatic-upgrade"
    },
    {
      id: 13029, type: "single",
      prompt: "A VM lost RDP due to NSG changes. You need immediate recovery. Best native action?",
      options: ["Use Azure Bastion","Use Run command to add a firewall rule","Redeploy VM","Reimage VM"],
      correct: [1],
      explanation: "Run command can apply quick in-guest fixes via the agent.",
      learn: "https://learn.microsoft.com/azure/virtual-machines/windows/run-command"
    },
    {
      id: 13030, type: "multi",
      prompt: "You want higher disk performance for a database VM without Ultra Disk. Choose TWO actions.",
      options: [
        "Use Premium SSD and enable Read/Write caching appropriately",
        "Put OS and data on the same disk",
        "Stripe multiple data disks",
        "Disable accelerated networking"
      ],
      correct: [0, 2],
      explanation: "Premium SSD with correct caching and striping improves throughput/IOPS.",
      learn: "https://learn.microsoft.com/azure/virtual-machines/disks-performance"
    },
    {
      id: 13031, type: "single",
      prompt: "You need to deploy the same VM module to three RGs with different parameters. Cleanest approach?",
      options: [
        "Copy/paste the module three times",
        "Use Bicep modules with per-environment parameter files",
        "Manual portal deployment",
        "Switch to Classic templates"
      ],
      correct: [1],
      explanation: "Modules + parameter files enable reuse with environment-specific values.",
      learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/modules"
    },
    {
      id: 13032, type: "single",
      prompt: "You plan to reimage a VMSS instance. What is the impact?",
      options: [
        "OS disk is reset from image; ephemeral data is lost",
        "No change",
        "Data disks are deleted",
        "Scale set is deleted"
      ],
      correct: [0],
      explanation: "Reimage restores OS to original image; ephemeral OS/data lost, persistent data disks remain.",
      learn: "https://learn.microsoft.com/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-maintenance"
    },
    {
      id: 13033, type: "single",
      prompt: "You need predictable outbound IP and more SNAT ports for a VMSS. Best solution?",
      options: ["NAT Gateway","Basic Load Balancer","Public IP per VM","Application Gateway"],
      correct: [0],
      explanation: "NAT Gateway provides scalable outbound with fixed public IPs.",
      learn: "https://learn.microsoft.com/azure/nat-gateway/nat-overview"
    },
    {
      id: 13034, type: "multi",
      prompt: "You want to secure image pulls from ACR for AKS. Choose TWO recommended controls.",
      options: [
        "Private Endpoints for ACR",
        "Anonymous pull enabled",
        "Managed identity for AKS pulls",
        "Public network access only"
      ],
      correct: [0, 2],
      explanation: "Private access + identity-based pulls avoid static secrets and public exposure.",
      learn: "https://learn.microsoft.com/azure/container-registry/container-registry-private-link"
    },
    {
      id: 13035, type: "single",
      prompt: "You must move an App Service app to another region with minimal manual steps. Which service helps orchestrate dependencies?",
      options: ["Resource Mover","ASR","Manual ARM export","Traffic Manager"],
      correct: [0],
      explanation: "Resource Mover coordinates region-to-region moves with dependency awareness.",
      learn: "https://learn.microsoft.com/azure/resource-mover/overview"
    },
    {
      id: 13036, type: "single",
      prompt: "A stateful app VM needs to preserve data disks during troubleshooting. Which action is safest?",
      options: ["Redeploy VM","Reimage VM","Delete and recreate","Stop/Start only"],
      correct: [0],
      explanation: "Redeploy moves the VM to a new host while preserving disks and configuration.",
      learn: "https://learn.microsoft.com/azure/virtual-machines/redeploy-to-new-node"
    },
    {
      id: 13037, type: "single",
      prompt: "You need to authorize a VM to read from a Storage container without keys. Which role is required?",
      options: [
        "Storage Blob Data Reader on the container to the VM's managed identity",
        "Owner on the subscription",
        "Contributor on the storage account",
        "User Access Administrator on the resource group"
      ],
      correct: [0],
      explanation: "Assign the data-plane role to the managed identity at the narrowest scope.",
      learn: "https://learn.microsoft.com/azure/storage/blobs/assign-azure-role-data-access"
    },
    {
      id: 13038, type: "single",
      prompt: "Which disk caching is recommended for OS disks to speed up boot and reads?",
      options: ["None","ReadOnly","ReadWrite","WriteOnly"],
      correct: [1],
      explanation: "ReadOnly caching typically improves OS boot/read performance.",
      learn: "https://learn.microsoft.com/azure/virtual-machines/disks-performance#disk-caching"
    },
    {
      id: 13039, type: "multi",
      prompt: "You must run a container daily for 30 minutes with private egress to a database. Choose TWO services/settings.",
      options: [
        "Azure Container Instances with VNet injection",
        "AKS with multiple node pools",
        "Public egress only",
        "ACI + Private DNS/UDR as needed"
      ],
      correct: [0, 3],
      explanation: "ACI with VNet integration can access private resources; DNS/UDR may be required for resolution/routing.",
      learn: "https://learn.microsoft.com/azure/container-instances/container-instances-vnet"
    },
    {
      id: 13040, type: "single",
      prompt: "A Bicep deployment fails because the VM extension expects the UAMI to exist first. How do you enforce ordering across modules?",
      options: [
        "Use module outputs (resourceId) to create an implicit dependency",
        "Add retries",
        "Place in a loop",
        "Switch to CLI"
      ],
      correct: [0],
      explanation: "Using module outputs wires a dependency so the consumer waits on the producer.",
      learn: "https://learn.microsoft.com/azure/azure-resource-manager/bicep/modules#module-outputs"
    }
  ]
});
