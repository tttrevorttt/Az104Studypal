window.QUESTION_BANK = [
  {
    section: "VNet & Subnets",
    questions: [
      {
        id: 24001, type: "single",
        prompt: "Definition: A logically isolated network in Azure where your resources live.",
        options: ["Resource group", "Virtual network (VNet)", "Route table", "DNS zone"],
        correct: [1],
        explanation: "VNets are your private network in Azure.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview",
        learnTitle: "What is Azure Virtual Network?"
      },
      {
        id: 24002, type: "single",
        prompt: "Fill in the blank: A VNet's address space is defined with ______ notation.",
        options: ["CIDR", "FQDN", "GUID", "ASN"],
        correct: [0],
        explanation: "CIDR ranges define IP spaces.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/manage-virtual-network",
        learnTitle: "Create, change, or delete a virtual network (CIDR address space)"
      },
      {
        id: 24003, type: "single",
        prompt: "Which object segments a VNet into smaller IP ranges?",
        options: ["Subnet", "NSG", "UDR", "Gateway"],
        correct: [0],
        explanation: "Subnets split VNets into ranges for resources.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-subnet",
        learnTitle: "Add, change, or delete a virtual network subnet"
      },
      {
        id: 24004, type: "single",
        prompt: "Definition: Connecting two VNets so resources can talk privately using Azure backbone.",
        options: ["Peering", "Public IP", "Private Endpoint", "NAT Gateway"],
        correct: [0],
        explanation: "VNet peering links VNets together.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview",
        learnTitle: "Virtual network peering overview"
      }
    ]
  },
  {
    section: "Security (NSG/ASG/Bastion)",
    questions: [
      {
        id: 24005, type: "single",
        prompt: "Fill in the blank: An NSG contains inbound and outbound ______ that allow or deny traffic.",
        options: ["policies", "roles", "rules", "records"],
        correct: [2],
        explanation: "NSG rules filter traffic using 5-tuple.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview",
        learnTitle: "Azure network security groups overview"
      },
      {
        id: 24006, type: "single",
        prompt: "Definition: A logical grouping of NICs to reference them in NSG rules.",
        options: ["ASG", "UDR", "PIP", "NVA"],
        correct: [0],
        explanation: "Application Security Groups simplify rules by app tiers.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups",
        learnTitle: "Application security groups"
      },
      {
        id: 24007, type: "single",
        prompt: "Which service provides browser-based RDP/SSH without public IPs on VMs?",
        options: ["Bastion", "NAT Gateway", "Private Link", "VPN Gateway"],
        correct: [0],
        explanation: "Azure Bastion connects over TLS via portal.",
        learn: "https://learn.microsoft.com/en-us/azure/bastion/bastion-overview",
        learnTitle: "What is Azure Bastion?"
      },
      {
        id: 24008, type: "single",
        prompt: "Fill in the blank: The effective security rules are the combination of NSG rules at the NIC and ______.",
        options: ["resource group", "subnet", "management group", "policy"],
        correct: [1],
        explanation: "Rules applied on subnet and NIC both affect flow.",
        learn: "https://learn.microsoft.com/en-us/azure/network-watcher/effective-security-rules-overview",
        learnTitle: "Effective security rules overview"
      }
    ]
  },
  {
    section: "Routing & Endpoints",
    questions: [
      {
        id: 24009, type: "single",
        prompt: "Definition: A table that lets you override system routes with your own next hops.",
        options: ["UDR (route table)", "NSG", "BGP community", "Alias record"],
        correct: [0],
        explanation: "User-defined routes customize traffic paths.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview",
        learnTitle: "Virtual network traffic routing (UDR overview)"
      },
      {
        id: 24010, type: "single",
        prompt: "Which service gives private access to a PaaS resource via a private IP?",
        options: ["Service endpoint", "Private Endpoint (Private Link)", "Public IP", "VNet peering"],
        correct: [1],
        explanation: "Private Endpoint uses a NIC in your subnet.",
        learn: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
        learnTitle: "What is a private endpoint? (Private Link)"
      },
      {
        id: 24011, type: "single",
        prompt: "Fill in the blank: A service ______ extends your VNet identity to a PaaS service over the backbone, but still uses public endpoints.",
        options: ["endpoint", "gateway", "link", "tag"],
        correct: [0],
        explanation: "Service endpoints secure traffic to specific services.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview",
        learnTitle: "Virtual network service endpoints overview"
      },
      {
        id: 24012, type: "single",
        prompt: "Which resource provides outbound SNAT for private subnets?",
        options: ["NAT Gateway", "NSG", "ASG", "DNS zone"],
        correct: [0],
        explanation: "NAT Gateway offers scalable outbound connectivity.",
        learn: "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview",
        learnTitle: "What is Azure NAT Gateway?"
      }
    ]
  },
  {
    section: "DNS & Load Balancing",
    questions: [
      {
        id: 24013, type: "single",
        prompt: "Definition: A DNS hosting service for your public or private zones in Azure.",
        options: ["Azure DNS", "Private Link", "Traffic Manager", "Front Door"],
        correct: [0],
        explanation: "Azure DNS manages DNS records.",
        learn: "https://learn.microsoft.com/en-us/azure/dns/dns-overview",
        learnTitle: "Azure DNS overview"
      },
      {
        id: 24014, type: "single",
        prompt: "Which load balancer type is for L4 (TCP/UDP) within a VNet?",
        options: ["Traffic Manager", "Front Door", "Azure Load Balancer", "Application Gateway"],
        correct: [2],
        explanation: "Azure Load Balancer is L4 and can be internal or public.",
        learn: "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview",
        learnTitle: "What is Azure Load Balancer?"
      },
      {
        id: 24015, type: "single",
        prompt: "Fill in the blank: Application Gateway operates at Layer ______.",
        options: ["3", "4", "7", "2"],
        correct: [2],
        explanation: "App Gateway is an HTTP/HTTPS L7 load balancer/WAF.",
        learn: "https://learn.microsoft.com/en-us/azure/application-gateway/overview",
        learnTitle: "What is Azure Application Gateway?"
      },
      {
        id: 24016, type: "single",
        prompt: "Which service provides DNS-based global traffic distribution (no packet proxying)?",
        options: ["Traffic Manager", "Front Door", "Load Balancer", "NAT Gateway"],
        correct: [0],
        explanation: "Traffic Manager uses DNS for endpoint selection.",
        learn: "https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview",
        learnTitle: "Azure Traffic Manager overview"
      }
    ]
  },
  {
    section: "Troubleshooting",
    questions: [
      {
        id: 24017, type: "single",
        prompt: "Which tool captures IP flow to show whether NSG rules allow or deny traffic?",
        options: ["NSG flow logs", "Change Analysis", "Service Health", "Workbooks"],
        correct: [0],
        explanation: "NSG flow logs record accepted/denied flows.",
        learn: "https://learn.microsoft.com/en-us/azure/network-watcher/nsg-flow-logs-overview",
        learnTitle: "NSG flow logs overview"
      },
      {
        id: 24018, type: "single",
        prompt: "Fill in the blank: Connection Monitor in Network Watcher tests connectivity between ______.",
        options: ["subscriptions and tenants", "source and destination endpoints", "regions and zones", "RBAC roles"],
        correct: [1],
        explanation: "It checks end-to-end connectivity.",
        learn: "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview",
        learnTitle: "Connection monitor overview"
      },
      {
        id: 24019, type: "single",
        prompt: "Which command quickly tests DNS name resolution from a VM?",
        options: ["nslookup", "vmss list", "az login", "ipconfig /release"],
        correct: [0],
        explanation: "nslookup verifies DNS resolution.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-name-resolution-for-vms-and-role-instances",
        learnTitle: "Configure DNS name resolution for Azure virtual networks"
      },
      {
        id: 24020, type: "single",
        prompt: "What should you verify first when two peered VNets can't talk?",
        options: ["That peering is 'Connected' and 'Allow forwarded traffic' is set appropriately", "That all VMs are Gen2", "That budgets are under limit", "That the RG name matches"],
        correct: [0],
        explanation: "Peering settings control VNet-to-VNet traffic.",
        learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-troubleshoot-peering-issues",
        learnTitle: "Troubleshoot virtual network peering issues"
      }
    ]
  }
];

// Additional practice questions (easy) for Topic 4
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 24021, type: "single",
      prompt: "Definition: A private IP to access a PaaS service in your subnet.",
      options: ["Private Endpoint", "Public IP", "Service endpoint", "Traffic Manager"],
      correct: [0],
      explanation: "Private Endpoints map PaaS endpoints to your VNet.",
      learn: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
      learnTitle: "Private Endpoints overview"
    },
    {
      id: 24022, type: "single",
      prompt: "Which resource gives outbound internet for a private subnet?",
      options: ["NAT Gateway", "NSG", "Bastion", "ASG"],
      correct: [0],
      explanation: "NAT Gateway provides scalable outbound SNAT.",
      learn: "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview",
      learnTitle: "What is Azure NAT Gateway?"
    },
    {
      id: 24023, type: "single",
      prompt: "Fill in the blank: VNet ______ connects two VNets over Azure backbone.",
      options: ["peering", "tagging", "locking", "budgeting"],
      correct: [0],
      explanation: "Peering links VNets for private communication.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview",
      learnTitle: "VNet peering"
    },
    {
      id: 24024, type: "single",
      prompt: "Which object applies allow/deny rules at subnet or NIC level?",
      options: ["NSG", "UDR", "PIP", "DNS zone"],
      correct: [0],
      explanation: "Network Security Groups filter traffic.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview",
      learnTitle: "NSG overview"
    },
    {
      id: 24025, type: "single",
      prompt: "Definition: A table of custom routes that override system routes.",
      options: ["UDR (route table)", "NSG", "ASG", "DNS"],
      correct: [0],
      explanation: "User-defined routes change next hops.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview",
      learnTitle: "Virtual network traffic routing"
    },
    {
      id: 24026, type: "single",
      prompt: "Which DNS option resolves Private Endpoints from client VNets?",
      options: ["Private DNS zone linked to VNets", "Public zone only", "Hosts file only", "MX record"],
      correct: [0],
      explanation: "Link privatelink.* zones to your VNets.",
      learn: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns",
      learnTitle: "DNS for Private Endpoints"
    },
    {
      id: 24027, type: "single",
      prompt: "Which service does L7 load balancing and WAF for web apps?",
      options: ["Application Gateway", "Load Balancer", "Traffic Manager", "NAT Gateway"],
      correct: [0],
      explanation: "App Gateway operates at HTTP/HTTPS with optional WAF.",
      learn: "https://learn.microsoft.com/en-us/azure/application-gateway/overview",
      learnTitle: "Application Gateway overview"
    },
    {
      id: 24028, type: "single",
      prompt: "Fill in the blank: Azure Load Balancer operates at Layer ______.",
      options: ["4", "7", "2", "1"],
      correct: [0],
      explanation: "ALB is a TCP/UDP (L4) load balancer.",
      learn: "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview",
      learnTitle: "Azure Load Balancer overview"
    },
    {
      id: 24029, type: "single",
      prompt: "Which service routes users to the closest endpoint using DNS, not a proxy?",
      options: ["Traffic Manager", "Front Door", "Load Balancer", "Bastion"],
      correct: [0],
      explanation: "Traffic Manager is DNS-based global routing.",
      learn: "https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview",
      learnTitle: "Traffic Manager overview"
    },
    {
      id: 24030, type: "single",
      prompt: "Definition: A logical group of NICs you can reference in NSG rules.",
      options: ["ASG", "UDR", "PIP", "Zone"],
      correct: [0],
      explanation: "Application Security Groups simplify NSG rules.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups",
      learnTitle: "Application security groups"
    },
    {
      id: 24031, type: "single",
      prompt: "Which service gives RDP/SSH in the portal without public IPs?",
      options: ["Bastion", "NAT", "DNS", "Front Door"],
      correct: [0],
      explanation: "Bastion provides browser-based access over TLS.",
      learn: "https://learn.microsoft.com/en-us/azure/bastion/bastion-overview",
      learnTitle: "Azure Bastion"
    },
    {
      id: 24032, type: "single",
      prompt: "Fill in the blank: A service ______ keeps traffic on the Azure backbone but does not give a private IP.",
      options: ["endpoint", "gateway", "link", "tag"],
      correct: [0],
      explanation: "Service endpoints extend VNet identity to services.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview",
      learnTitle: "Service endpoints"
    },
    {
      id: 24033, type: "single",
      prompt: "Which route forces all traffic from a subnet to an NVA?",
      options: ["0.0.0.0/0 next hop Virtual appliance", "RFC1918 only", "None", "Local"],
      correct: [0],
      explanation: "A default route to the appliance steers all egress/ingress.",
      learn: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview",
      learnTitle: "User-defined routes"
    },
    {
      id: 24034, type: "single",
      prompt: "Which resource helps fix SNAT exhaustion for outbound flows?",
      options: ["NAT Gateway", "NSG", "Private Endpoint", "DNS zone"],
      correct: [0],
      explanation: "NAT Gateway increases available SNAT ports.",
      learn: "https://learn.microsoft.com/en-us/azure/nat-gateway/nat-gateway-resource",
      learnTitle: "NAT Gateway resource"
    },
    {
      id: 24035, type: "single",
      prompt: "Definition: DNS hosting for records in Azure.",
      options: ["Azure DNS", "NSG", "UDR", "NVA"],
      correct: [0],
      explanation: "Azure DNS manages your DNS zones and records.",
      learn: "https://learn.microsoft.com/en-us/azure/dns/dns-overview",
      learnTitle: "Azure DNS overview"
    },
    {
      id: 24036, type: "single",
      prompt: "Which load balancer is best for HTTP with WAF?",
      options: ["Application Gateway", "Load Balancer", "Traffic Manager", "NAT"],
      correct: [0],
      explanation: "Application Gateway is L7 with optional WAF.",
      learn: "https://learn.microsoft.com/en-us/azure/application-gateway/overview",
      learnTitle: "Application Gateway overview"
    },
    {
      id: 24037, type: "single",
      prompt: "Definition: A network security tool in the portal that shows effective routes or rules.",
      options: ["Network Watcher", "Key Vault", "Cost Management", "Advisor"],
      correct: [0],
      explanation: "Network Watcher provides troubleshooting tools like Next hop and Effective security rules.",
      learn: "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-monitoring-overview",
      learnTitle: "Azure Network Watcher overview"
    },
    {
      id: 24038, type: "single",
      prompt: "Which service balances TCP/UDP traffic across VMs?",
      options: ["Azure Load Balancer", "Application Gateway", "Traffic Manager", "Front Door"],
      correct: [0],
      explanation: "Azure Load Balancer operates at Layer 4.",
      learn: "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview",
      learnTitle: "Azure Load Balancer"
    },
    {
      id: 24039, type: "single",
      prompt: "Fill in the blank: Bastion provides RDP/SSH through your web ______.",
      options: ["browser", "server", "NIC", "route"],
      correct: [0],
      explanation: "Bastion connects over TLS in the browser.",
      learn: "https://learn.microsoft.com/en-us/azure/bastion/bastion-overview",
      learnTitle: "Azure Bastion overview"
    },
    {
      id: 24040, type: "single",
      prompt: "Which option gives private access to storage without public endpoints?",
      options: ["Private Endpoint", "Service endpoint", "Public IP", "DNS only"],
      correct: [0],
      explanation: "Private Endpoints assign a private IP to the service inside your VNet.",
      learn: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
      learnTitle: "Private Endpoints overview"
    }
  ]
});
