window.QUESTION_BANK = [
  {
    section: "Templates & Bicep",
    questions: [
      {
        id: 23001, type: "single",
        prompt: "Definition: A declarative file that describes Azure resources for deployment.",
        options: ["ARM template/Bicep", "Custom script", "NSG rule", "Policy assignment"],
        correct: [0],
        explanation: "ARM/Bicep define resources in code.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/overview",
        learnTitle: "ARM templates overview"
      },
      {
        id: 23002, type: "single",
        prompt: "Fill in the blank: Bicep is a ______ language that compiles to ARM JSON.",
        options: ["procedural", "declarative", "scripting", "imperative"],
        correct: [1],
        explanation: "Bicep is declarative by design.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview",
        learnTitle: "What is Bicep? (declarative syntax)"
      },
      {
        id: 23003, type: "single",
        prompt: "Which command deploys a Bicep file with Azure CLI?",
        options: ["az bicep build", "az deployment group create", "az vm create --bicep", "az policy create"],
        correct: [1],
        explanation: "Use the deployment command at the appropriate scope.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-resource-group",
        learnTitle: "Deploy Bicep with Azure CLI (resource group scope)"
      },
      {
        id: 23004, type: "single",
        prompt: "Definition: Exporting an existing resource configuration to ARM JSON.",
        options: ["Drift", "Export template", "Snapshot", "Azure Advisor"],
        correct: [1],
        explanation: "You can export a template from resource groups.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal",
        learnTitle: "Export a template in the Azure portal"
      }
    ]
  },
  {
    section: "Virtual Machines (Basics)",
    questions: [
      {
        id: 23005, type: "single",
        prompt: "Fill in the blank: A VM's OS disk is a managed disk containing the ______.",
        options: ["kernel only", "page file only", "operating system and boot files", "diagnostics only"],
        correct: [2],
        explanation: "The OS disk holds the OS image/boot files.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview",
        learnTitle: "Managed disks overview"
      },
      {
        id: 23006, type: "single",
        prompt: "Which size setting primarily controls CPU and memory for a VM?",
        options: ["Instance size (SKU)", "Availability zone", "Disk caching", "Proximity placement group"],
        correct: [0],
        explanation: "VM series/SKU defines cores and RAM.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/overview",
        learnTitle: "Sizes for virtual machines in Azure"
      },
      {
        id: 23007, type: "single",
        prompt: "Definition: Distributing VMs across multiple racks to reduce single-point failures.",
        options: ["Availability set", "Availability zone", "Scale set", "ASG"],
        correct: [0],
        explanation: "Availability sets provide fault/update domains.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview",
        learnTitle: "Availability sets overview"
      },
      {
        id: 23008, type: "single",
        prompt: "Which feature auto-scales identical VM instances based on metrics?",
        options: ["Availability set", "Scale set (VMSS)", "Dedicated host", "Run command"],
        correct: [1],
        explanation: "VMSS manages a group of VMs with scaling rules.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/overview",
        learnTitle: "Virtual Machine Scale Sets overview"
      }
    ]
  },
  {
    section: "Security & Disks",
    questions: [
      {
        id: 23009, type: "single",
        prompt: "Definition: Encryption where Azure encrypts your VM disks at the storage layer by default.",
        options: ["Azure Disk Encryption (in-guest)", "Server-side encryption (SSE)", "TLS", "BitLocker only"],
        correct: [1],
        explanation: "SSE is enabled by default on managed disks.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption-overview",
        learnTitle: "Managed disk encryption options (SSE default)"
      },
      {
        id: 23010, type: "single",
        prompt: "Fill in the blank: For using your own keys with managed disks, configure a Disk ______ Set.",
        options: ["Protection", "Encryption", "Performance", "Metrics"],
        correct: [1],
        explanation: "A Disk Encryption Set references a Key Vault key (CMK).",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-customer-managed-keys-portal",
        learnTitle: "Enable customer-managed keys with Disk Encryption Set"
      },
      {
        id: 23011, type: "single",
        prompt: "Moving a VM to another resource group typically requires which action?",
        options: ["Stop/deallocate VM first", "Delete and recreate NSG", "Change tenant", "Reimage the VM"],
        correct: [0],
        explanation: "Many VM move scenarios involve downtime and deallocation; review move limitations for your case.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription",
        learnTitle: "Move resources to a new resource group or subscription"
      },
      {
        id: 23012, type: "single",
        prompt: "Which disk type offers highest throughput/IOPS for production databases?",
        options: ["Standard HDD", "Standard SSD", "Premium SSD", "Archive"],
        correct: [2],
        explanation: "Premium SSD provides high performance and low latency.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types",
        learnTitle: "Azure managed disk types (Premium SSD)"
      }
    ]
  },
  {
    section: "Containers & App Services",
    questions: [
      {
        id: 23013, type: "single",
        prompt: "Definition: A private Docker image registry hosted in Azure.",
        options: ["ACR", "ACI", "AKS", "App Service"],
        correct: [0],
        explanation: "Azure Container Registry stores container images.",
        learn: "https://learn.microsoft.com/en-us/azure/container-registry/",
        learnTitle: "Azure Container Registry documentation"
      },
      {
        id: 23014, type: "single",
        prompt: "Which service runs a single container quickly without managing servers?",
        options: ["AKS", "ACI", "Functions", "Arc"],
        correct: [1],
        explanation: "Azure Container Instances run containers on demand.",
        learn: "https://learn.microsoft.com/en-us/azure/container-instances/",
        learnTitle: "Azure Container Instances overview"
      },
      {
        id: 23015, type: "single",
        prompt: "Fill in the blank: An App Service Plan defines the compute ______ for your web apps.",
        options: ["region only", "quota", "SKU and scale", "DNS zone"],
        correct: [2],
        explanation: "Plan SKU/size controls CPU/memory/scale options.",
        learn: "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans",
        learnTitle: "App Service plans overview"
      },
      {
        id: 23016, type: "single",
        prompt: "Which App Service feature lets you swap a staged version into production?",
        options: ["Slots", "Managed certificates", "Backup", "Kudu Console"],
        correct: [0],
        explanation: "Deployment slots support testing and zero-downtime swaps.",
        learn: "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots",
        learnTitle: "Set up deployment slots and swap"
      }
    ]
  },
  {
    section: "Odds & Ends",
    questions: [
      {
        id: 23017, type: "single",
        prompt: "Definition: A public key certificate used to secure HTTPS for your App Service.",
        options: ["TLS/SSL certificate", "SSH key", "AAD token", "Managed identity"],
        correct: [0],
        explanation: "HTTPS relies on TLS/SSL certificates.",
        learn: "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate",
        learnTitle: "Add and manage TLS/SSL certificates in App Service"
      },
      {
        id: 23018, type: "single",
        prompt: "Which portal blade do you use to map a custom domain to App Service?",
        options: ["Networking", "Deployment Center", "Data", "Identity Governance"],
        correct: [0],
        explanation: "Custom domains and bindings are under Networking.",
        learn: "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain",
        learnTitle: "Set up an existing custom domain"
      },
      {
        id: 23019, type: "single",
        prompt: "Fill in the blank: VM scale sets can distribute instances across ______ for higher availability.",
        options: ["tags", "zones", "NSGs", "policies"],
        correct: [1],
        explanation: "Use zones for cross-datacenter resilience.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-use-availability-zones",
        learnTitle: "Use Availability Zones with VM scale sets"
      },
      {
        id: 23020, type: "single",
        prompt: "Which tool runs quick commands inside a VM via the Azure control plane?",
        options: ["Run command", "SSH Bastion", "Custom Script Extension only", "Serial console only"],
        correct: [0],
        explanation: "Run command executes scripts without direct network access.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/run-command-overview",
        learnTitle: "Run Command for Azure VMs (overview)"
      }
    ]
  }
];

// Additional practice questions (easy) for Topic 3
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 23021, type: "single",
      prompt: "Definition: A group of identical VMs that can scale automatically.",
      options: ["Availability set", "Scale set (VMSS)", "ASG", "Dedicated host"],
      correct: [1],
      explanation: "VMSS manages multiple VM instances as a set.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/overview",
      learnTitle: "VM scale sets overview"
    },
    {
      id: 23022, type: "single",
      prompt: "Which feature distributes VMs across racks to reduce single failure impact?",
      options: ["Availability set", "DNS zone", "Run command", "NSG"],
      correct: [0],
      explanation: "Availability sets provide fault/update domains.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview",
      learnTitle: "Availability sets"
    },
    {
      id: 23023, type: "single",
      prompt: "Fill in the blank: A Bicep file is a ______ template language for Azure.",
      options: ["declarative", "imperative", "procedural", "compiled only"],
      correct: [0],
      explanation: "Bicep uses declarative syntax to describe resources.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview",
      learnTitle: "What is Bicep?"
    },
    {
      id: 23024, type: "single",
      prompt: "Which disk type is recommended for production workloads needing low latency?",
      options: ["Standard HDD", "Standard SSD", "Premium SSD", "Archive"],
      correct: [2],
      explanation: "Premium SSD provides higher IOPS/throughput and lower latency.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types",
      learnTitle: "Managed disk types"
    },
    {
      id: 23025, type: "single",
      prompt: "Definition: A private container image registry in Azure.",
      options: ["ACR", "AKS", "ACI", "App Service"],
      correct: [0],
      explanation: "Azure Container Registry stores Docker images.",
      learn: "https://learn.microsoft.com/en-us/azure/container-registry/",
      learnTitle: "Azure Container Registry"
    },
    {
      id: 23026, type: "single",
      prompt: "Which service is best for running a single container on demand with minimal setup?",
      options: ["AKS", "ACI", "Functions", "Arc"],
      correct: [1],
      explanation: "Azure Container Instances run containers without managing servers.",
      learn: "https://learn.microsoft.com/en-us/azure/container-instances/",
      learnTitle: "Azure Container Instances overview"
    },
    {
      id: 23027, type: "single",
      prompt: "Fill in the blank: An App Service Plan defines the compute ______ for web apps.",
      options: ["SKU and scale", "region only", "DNS", "image"],
      correct: [0],
      explanation: "Plan size/sku controls CPU, memory, and scaling options.",
      learn: "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans",
      learnTitle: "App Service plans"
    },
    {
      id: 23028, type: "single",
      prompt: "Which feature lets you swap a tested web app version into production?",
      options: ["Deployment slots", "Backup", "Kudu", "Managed identity"],
      correct: [0],
      explanation: "Slots support zero-downtime swaps.",
      learn: "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots",
      learnTitle: "Deployment slots"
    },
    {
      id: 23029, type: "single",
      prompt: "Definition: An identity assigned to a resource so it can access other Azure services without secrets.",
      options: ["Managed identity", "Guest user", "Global admin", "SSH"],
      correct: [0],
      explanation: "Managed identities remove the need to store credentials.",
      learn: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
      learnTitle: "Managed identities"
    },
    {
      id: 23030, type: "single",
      prompt: "Which CLI command family deploys a Bicep file to a resource group?",
      options: ["az deployment group", "az bicep build", "az vm create", "az role assignment"],
      correct: [0],
      explanation: "Use az deployment group create with the Bicep file.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-resource-group",
      learnTitle: "Deploy Bicep with Azure CLI"
    },
    {
      id: 23031, type: "single",
      prompt: "Definition: A quick way to run a script on a VM through the Azure portal without network access.",
      options: ["Run command", "Bastion", "Serial console only", "DSC"],
      correct: [0],
      explanation: "Run command executes scripts via the VM agent.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/run-command-overview",
      learnTitle: "Run Command overview"
    },
    {
      id: 23032, type: "single",
      prompt: "Which caching is commonly used on OS disks to speed up boot and reads?",
      options: ["None", "ReadOnly", "ReadWrite", "WriteOnly"],
      correct: [1],
      explanation: "ReadOnly caching improves OS read performance.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-performance#disk-caching",
      learnTitle: "Disk caching"
    },
    {
      id: 23033, type: "single",
      prompt: "Fill in the blank: A NAT Gateway gives a subnet consistent public ______ for outbound traffic.",
      options: ["policy", "IP", "DNS label", "region"],
      correct: [1],
      explanation: "NAT Gateway centralizes egress IP and increases SNAT ports.",
      learn: "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview",
      learnTitle: "NAT Gateway overview"
    },
    {
      id: 23034, type: "single",
      prompt: "Which App Service feature provides free TLS/SSL certificates?",
      options: ["Managed certificates", "Bring your own only", "Kudu", "Slots"],
      correct: [0],
      explanation: "App Service can issue and renew free managed certs for custom domains.",
      learn: "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate",
      learnTitle: "Managed certificates"
    },
    {
      id: 23035, type: "single",
      prompt: "Definition: A JSON export of resources to capture their configuration.",
      options: ["Export template", "Policy", "KQL", "NSG"],
      correct: [0],
      explanation: "You can export a template from a resource group.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal",
      learnTitle: "Export a template"
    },
    {
      id: 23036, type: "single",
      prompt: "Which VM action moves a VM to a new host while keeping disks and settings?",
      options: ["Redeploy", "Reimage", "Delete", "Scale"],
      correct: [0],
      explanation: "Redeploy keeps disks and configuration intact.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machines/redeploy-to-new-node",
      learnTitle: "Redeploy a VM"
    },
    {
      id: 23037, type: "single",
      prompt: "Which service is best for microservices with autoscaling and Dapr support?",
      options: ["Container Apps", "ACI", "AKS only", "Functions"],
      correct: [0],
      explanation: "Container Apps supports Dapr, KEDA autoscaling, and revisions.",
      learn: "https://learn.microsoft.com/en-us/azure/container-apps/overview",
      learnTitle: "Azure Container Apps overview"
    },
    {
      id: 23038, type: "single",
      prompt: "Which feature helps ensure a VMSS gets new OS updates safely with health checks?",
      options: ["Automatic OS upgrades", "Manual only", "Reimage", "Export template"],
      correct: [0],
      explanation: "Automatic OS upgrades roll instances while checking health.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-automatic-upgrade",
      learnTitle: "Automatic OS upgrades"
    },
    {
      id: 23039, type: "single",
      prompt: "Definition: A logical package of repeated resources for reuse in Bicep.",
      options: ["Module", "Slot", "Script", "Zone"],
      correct: [0],
      explanation: "Modules let you organize and reuse code.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/modules",
      learnTitle: "Bicep modules"
    },
    {
      id: 23040, type: "single",
      prompt: "Which option gives a predictable outbound IP for a scale set?",
      options: ["NAT Gateway", "Private Endpoint", "Soft delete", "Tags"],
      correct: [0],
      explanation: "NAT Gateway provides a fixed egress IP and more SNAT ports.",
      learn: "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview",
      learnTitle: "NAT Gateway overview"
    }
  ]
});
