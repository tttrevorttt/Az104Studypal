// Topic 4 — Implement and manage virtual networking (15–20%)

window.QUESTION_BANK = [
  {
    section: "Create and configure VNets and subnets",
    questions: [
      {
        id: 14001, type: "single",
        prompt: "You plan IP ranges for a hub-and-spoke. Which choice reduces future overlap risks with partners the most?",
        options: [
          "Use 10.0.0.0/8 everywhere; it’s largest",
          "Allocate non-overlapping /16s per environment and derive /24 subnets",
          "Use /24 per VNet; add more later",
          "Use 192.168.0.0/16 only; it’s more private"
        ],
        correct: [1],
        explanation: "Plan larger, non-overlapping ranges per environment with room for growth and peering.",
        learn: "https://learn.microsoft.com/azure/virtual-network/manage-virtual-network"
      },
      {
        id: 14002, type: "single",
        prompt: "A subnet needs to host Azure Firewall. What constraint applies?",
        options: [
          "Subnet must be named AzureFirewallSubnet and be /28 or larger",
          "Any name and /29 is fine",
          "Must be in a separate VNet",
          "Requires two subnets"
        ],
        correct: [0],
        explanation: "Azure Firewall requires a dedicated subnet named AzureFirewallSubnet with sufficient address space.",
        learn: "https://learn.microsoft.com/azure/firewall/deploy-firewall"
      }
    ]
  },
  {
    section: "Virtual network peering",
    questions: [
      {
        id: 14003, type: "single",
        prompt: "Two VNets are peered. VNetB should use VNetA’s VPN gateway for on-prem. Traffic fails. Likely missing setting?",
        options: [
          "VNetB 'Use remote gateways' and VNetA 'Allow gateway transit'",
          "Service endpoints",
          "Global VNet peering",
          "DDoS Standard on the gateway"
        ],
        correct: [0],
        explanation: "Gateway transit requires 'Allow gateway transit' on the gateway VNet and 'Use remote gateways' on the spoke.",
        learn: "https://learn.microsoft.com/azure/virtual-network/virtual-network-peering-overview#use-gateway-transit"
      },
      {
        id: 14004, type: "single",
        prompt: "You enable peering but can’t resolve names across VNets. What’s the correct fix?",
        options: [
          "Enable DNS forwarding or share Private DNS zones via links",
          "Peering automatically shares DNS",
          "Use UDRs",
          "Use Application Gateway"
        ],
        correct: [0],
        explanation: "Peering doesn’t share DNS. Use Azure DNS Private Resolver or link Private DNS zones across VNets.",
        learn: "https://learn.microsoft.com/azure/dns/private-dns-virtual-network-links"
      }
    ]
  },
  {
    section: "Public IP addresses",
    questions: [
      {
        id: 14005, type: "single",
        prompt: "You need static routing consistency to a known public IP for egress. Best choice?",
        options: [
          "Assign a public IP to each VM",
          "Use NAT Gateway on the subnet",
          "Use Basic Load Balancer",
          "Use a standard outbound rule on the VM’s NIC"
        ],
        correct: [1],
        explanation: "NAT Gateway centralizes egress, scales SNAT ports, and provides consistent public IP(s).",
        learn: "https://learn.microsoft.com/azure/nat-gateway/nat-overview"
      }
    ]
  },
  {
    section: "User-defined routes (UDR) & troubleshooting",
    questions: [
      {
        id: 14006, type: "single",
        prompt: "VMs in a spoke use 0.0.0.0/0 → NVA. A storage Private Endpoint in the spoke stops working. Best fix?",
        options: [
          "Change default route to Internet",
          "Add a /32 route for the PE IP with next hop None",
          "Enable service endpoints",
          "Add BGP on the NVA"
        ],
        correct: [1],
        explanation: "Private Endpoint traffic should stay local; a more specific /32 with next hop None bypasses the NVA hairpin.",
        learn: "https://learn.microsoft.com/azure/virtual-network/virtual-networks-udr-overview"
      },
      {
        id: 14007, type: "single",
        prompt: "Connectivity fails. 'Effective routes' shows 'Virtual appliance' as next hop. Where is the likely deny?",
        options: [
          "In NSG only",
          "On the NVA or its policies",
          "In route tables only",
          "In DNS"
        ],
        correct: [1],
        explanation: "If traffic is steered to an NVA, its policy can block the session even if NSG allows.",
        learn: "https://learn.microsoft.com/azure/network-watcher/network-watcher-next-hop-overview"
      }
    ]
  },
  {
    section: "Secure access: NSGs & ASGs",
    questions: [
      {
        id: 14008, type: "multi",
        prompt: "You want to simplify NSG rules for microservices by grouping NICs. Pick TWO correct statements.",
        options: [
          "Application Security Groups (ASGs) let you reference groups of NICs in NSG rules",
          "ASGs can be used across VNets if peered",
          "ASGs must be in the same VNet as the NICs",
          "ASGs replace NSGs"
        ],
        correct: [0, 2],
        explanation: "ASGs are referenced by NSGs and must reside in the same VNet as the NICs they group.",
        learn: "https://learn.microsoft.com/azure/virtual-network/application-security-groups"
      },
      {
        id: 14009, type: "single",
        prompt: "An NSG is attached to a subnet and NIC with conflicting rules. Which 'Effective security rules' are evaluated?",
        options: [
          "Subnet NSG only",
          "NIC NSG only",
          "A merge of both NSGs with the most specific denies/permits applied",
          "Whichever NSG was created last"
        ],
        correct: [2],
        explanation: "Effective rules combine subnet and NIC NSG rules with precedence.",
        learn: "https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview#nsg-evaluation"
      }
    ]
  },
  {
    section: "Bastion & secure management",
    questions: [
      {
        id: 14010, type: "single",
        prompt: "You must remove public RDP and still allow audited access on demand. Best native combo?",
        options: [
          "Azure Bastion + Defender for Cloud JIT",
          "NSG allow to Internet",
          "ExpressRoute only",
          "Run Command only"
        ],
        correct: [0],
        explanation: "Bastion provides browser-based access without public IPs; JIT opens access time-bound with auditing.",
        learn: "https://learn.microsoft.com/azure/bastion/bastion-overview"
      }
    ]
  },
  {
    section: "Service endpoints & Private Endpoints",
    questions: [
      {
        id: 14011, type: "single",
        prompt: "Which statement is TRUE?",
        options: [
          "Service endpoints and Private Endpoints can both be enabled simultaneously for the same storage container to combine benefits",
          "Private Endpoints map a service to a private IP in your VNet and are preferred for private-only access",
          "Service endpoints provide private IPs to resources",
          "Private Endpoints require public network access enabled on the service"
        ],
        correct: [1],
        explanation: "Private Endpoints provide private IPs via Private Link; service endpoints don’t change addressing and aren’t combined for the same endpoint.",
        learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview"
      },
      {
        id: 14012, type: "multi",
        prompt: "Private Endpoint to Key Vault is created, but clients in a peered VNet can’t resolve it. Select likely fixes.",
        options: [
          "Link the privatelink.vaultcore.azure.net zone to the client VNet",
          "Create a UDR 0.0.0.0/0 → Internet",
          "Ensure the request path stays in-VNet (avoid NVA SNAT) using /32 next hop None if needed",
          "Enable service endpoints for Microsoft.KeyVault"
        ],
        correct: [0, 2],
        explanation: "Private DNS linking and routing that avoids SNAT/hairpin are the typical blockers.",
        learn: "https://learn.microsoft.com/azure/key-vault/general/private-link-service"
      }
    ]
  },
  {
    section: "Name resolution & DNS",
    questions: [
      {
        id: 14013, type: "single",
        prompt: "You need cross-VNet name resolution for Private Endpoints without manual zone links per VNet. Best architecture?",
        options: [
          "Per-VNet private DNS zones",
          "Central hub with Azure DNS Private Resolver + shared private DNS zones linked to spokes",
          "Public DNS only",
          "Hosts file on VMs"
        ],
        correct: [1],
        explanation: "A shared Private DNS zone linked from a hub and Private Resolver provides scalable name resolution across spokes.",
        learn: "https://learn.microsoft.com/azure/dns/dns-private-resolver-overview"
      }
    ]
  },
  {
    section: "Load balancing (internal/public) & troubleshooting",
    questions: [
      {
        id: 14014, type: "single",
        prompt: "A Standard Load Balancer with HA ports distributes traffic across two zones. Occasionally, outbound connections fail from backend VMs. First place to check?",
        options: [
          "Health probe interval",
          "SNAT port allocation/outbound rules or NAT Gateway",
          "NSG inbound rules",
          "DNS TTL"
        ],
        correct: [1],
        explanation: "Outbound connections via SLB use SNAT; you may need outbound rules or NAT Gateway to scale SNAT ports.",
        learn: "https://learn.microsoft.com/azure/load-balancer/load-balancer-outbound-connections"
      },
      {
        id: 14015, type: "multi",
        prompt: "HTTP probes show healthy, but users see 502s sporadically. Choose TWO good troubleshooting steps.",
        options: [
          "Check backend app logs for connection limits/keep-alive handling",
          "Switch to Basic Load Balancer",
          "Verify session affinity/timeout behavior at L7 (if using App Gateway) or HTTP probe path correctness",
          "Disable NSGs"
        ],
        correct: [0, 2],
        explanation: "502s often come from backend issues or probe path mismatches. Basic LB removal and NSG disables are not targeted fixes.",
        learn: "https://learn.microsoft.com/azure/application-gateway/application-gateway-troubleshooting-502"
      }
    ]
  }
];

// Additional practice questions appended for Topic 4
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 14016, type: "single",
      prompt: "You need consistent egress IP and more SNAT ports for workloads in a subnet. Best approach?",
      options: ["Assign public IPs to each VM","Add a NAT Gateway to the subnet","Use Basic Load Balancer outbound rules","Use service endpoints"],
      correct: [1],
      explanation: "NAT Gateway scales SNAT and centralizes egress IPs.",
      learn: "https://learn.microsoft.com/azure/nat-gateway/nat-overview"
    },
    {
      id: 14017, type: "single",
      prompt: "Two VNets are peered across regions. Traffic flows but DNS names for Private Endpoints do not resolve. What’s missing?",
      options: [
        "NSG rules",
        "Private DNS zone links to both VNets or a shared hub",
        "UDR to Internet",
        "Service endpoints"
      ],
      correct: [1],
      explanation: "Private DNS zone links are required for name resolution to Private Endpoints across VNets.",
      learn: "https://learn.microsoft.com/azure/dns/private-dns-virtual-network-links"
    },
    {
      id: 14018, type: "multi",
      prompt: "A subnet steers 0.0.0.0/0 to an NVA. Private Endpoint to a storage account stops working. Choose TWO fixes.",
      options: [
        "Add a /32 route to the PE IP with next hop None",
        "Switch to service endpoints",
        "Add a more specific RFC1918 route to NVA",
        "Ensure DNS resolves to the PE IP via Private DNS"
      ],
      correct: [0, 3],
      explanation: "Correct DNS and routing ensure traffic stays local and avoids SNAT/hairpin at the NVA.",
      learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview#dns-configuration"
    },
    {
      id: 14019, type: "single",
      prompt: "Which statement about ASGs is TRUE?",
      options: [
        "ASGs can group NICs across different VNets",
        "ASGs must be in the same VNet as the NICs they reference",
        "ASGs replace NSGs",
        "ASGs provide routing"
      ],
      correct: [1],
      explanation: "ASGs are scoped to a VNet and referenced in NSG rules.",
      learn: "https://learn.microsoft.com/azure/virtual-network/application-security-groups"
    },
    {
      id: 14020, type: "single",
      prompt: "You want to publish an internal web app privately with TLS inspection and WAF. Which combo fits?",
      options: [
        "App Gateway (WAF) in private mode + Private Endpoint to the app",
        "Basic Load Balancer",
        "Public Application Gateway only",
        "Traffic Manager"
      ],
      correct: [0],
      explanation: "Private App Gateway with WAF can front private endpoints for internal apps.",
      learn: "https://learn.microsoft.com/azure/application-gateway/private-link-overview"
    },
    {
      id: 14021, type: "single",
      prompt: "A VM cannot reach the internet after attaching a NAT Gateway to its subnet. Likely cause?",
      options: [
        "NSG denies outbound 80/443",
        "A UDR routes 0.0.0.0/0 to a virtual appliance instead of Internet",
        "Missing public IP on NIC",
        "Wrong DNS server"
      ],
      correct: [1],
      explanation: "A UDR to an NVA can override NAT Gateway outbound; adjust routing accordingly.",
      learn: "https://learn.microsoft.com/azure/nat-gateway/troubleshoot-nat-gateway-snat"
    },
    {
      id: 14022, type: "multi",
      prompt: "You need to share a Private DNS zone to multiple subscriptions with hub/spoke. Choose TWO approaches.",
      options: [
        "Create VNet links from the zone to each spoke VNet",
        "Enable zone replication globally",
        "Use DNS Private Resolver in the hub and link spokes",
        "Use public DNS instead"
      ],
      correct: [0, 2],
      explanation: "Linking or using Private Resolver patterns scales name resolution across spokes.",
      learn: "https://learn.microsoft.com/azure/dns/dns-private-resolver-overview"
    },
    {
      id: 14023, type: "single",
      prompt: "Which load balancer SKU supports zone redundancy and outbound rules?",
      options: ["Basic","Standard","Classic","Internal only"],
      correct: [1],
      explanation: "Standard Load Balancer supports zone redundancy and outbound rules.",
      learn: "https://learn.microsoft.com/azure/load-balancer/load-balancer-standard-overview"
    },
    {
      id: 14024, type: "single",
      prompt: "You must force all traffic from a spoke VNet to an on-prem firewall. What control ensures this?",
      options: [
        "Peering only",
        "UDR default route (0.0.0.0/0) to VPN/ExpressRoute gateway or NVA",
        "Enable DDoS Standard",
        "Private DNS zone"
      ],
      correct: [1],
      explanation: "User-defined routes steer traffic to a gateway/NVA for centralized inspection.",
      learn: "https://learn.microsoft.com/azure/virtual-network/virtual-networks-udr-overview"
    },
    {
      id: 14025, type: "multi",
      prompt: "A Private Endpoint to Key Vault is created but clients resolve the public endpoint. Select TWO fixes.",
      options: [
        "Link privatelink.vaultcore.azure.net to the client VNets",
        "Add a 0.0.0.0/0 UDR to Internet",
        "Clear DNS caches/ensure resolver order",
        "Delete the Private Endpoint"
      ],
      correct: [0, 2],
      explanation: "Proper Private DNS linking and cache/ordering ensures resolution to the PE.",
      learn: "https://learn.microsoft.com/azure/key-vault/general/private-link-service"
    },
    {
      id: 14026, type: "single",
      prompt: "You must capture packets from a VM without installing third-party tools. Which Azure feature helps?",
      options: ["Network Watcher packet capture","NSG Flow logs","Traffic Analytics","Activity Log"],
      correct: [0],
      explanation: "Packet capture via Azure extension collects pcaps for troubleshooting.",
      learn: "https://learn.microsoft.com/azure/network-watcher/network-watcher-packet-capture-overview"
    },
    {
      id: 14027, type: "multi",
      prompt: "Spoke-to-spoke traffic must traverse an NVA in the hub. Select TWO required settings besides UDRs to the NVA.",
      options: [
        "Enable 'Allow forwarded traffic' on hub–spoke peerings",
        "Enable 'Use remote gateways' on all spokes",
        "Enable 'Allow gateway transit' on the hub",
        "Disable BGP on the hub gateway"
      ],
      correct: [0, 2],
      explanation: "Forwarded traffic must be allowed on peerings; when a hub has a gateway and you want spokes to use it (or transit), enable gateway transit.",
      learn: "https://learn.microsoft.com/azure/virtual-network/virtual-network-peering-overview#gateways-and-on-premises-connectivity"
    },
    {
      id: 14028, type: "single",
      prompt: "You need to resolve Private Endpoint names across many spokes without linking zones to each spoke. Best service to centralize?",
      options: ["Azure DNS Private Resolver in hub","Public DNS","Host files on VMs","Custom script"],
      correct: [0],
      explanation: "Private Resolver centralizes inbound/outbound DNS forwarding and works with shared private DNS zones.",
      learn: "https://learn.microsoft.com/azure/dns/dns-private-resolver-overview"
    },
    {
      id: 14029, type: "single",
      prompt: "An internal web app should be exposed privately with WAF and no public listener. What’s the correct frontend on Application Gateway?",
      options: ["Private frontend IP only","Public frontend IP only","Both public and private are required","No frontend needed"],
      correct: [0],
      explanation: "Use a private frontend IP to keep traffic internal while applying WAF policies.",
      learn: "https://learn.microsoft.com/azure/application-gateway/configuration-overview"
    },
    {
      id: 14030, type: "single",
      prompt: "A Standard Load Balancer health probe shows Unhealthy. Backends respond on port 8080 but probe is set to 80. What fixes it?",
      options: [
        "Change probe port to 8080",
        "Increase SNAT ports",
        "Add a NAT rule",
        "Enable DDoS Standard"
      ],
      correct: [0],
      explanation: "The probe must match the backend port/path to mark instances healthy.",
      learn: "https://learn.microsoft.com/azure/load-balancer/load-balancer-troubleshoot-health-probe"
    },
    {
      id: 14031, type: "single",
      prompt: "ExpressRoute with private peering advertises routes to your hub. Spokes have 0.0.0.0/0 UDRs to the hub NVA. Internet-bound traffic is blackholed. Fix?",
      options: [
        "Add a specific default route to NAT Gateway on spokes",
        "Disable ExpressRoute",
        "Remove all UDRs",
        "Enable service endpoints"
      ],
      correct: [0],
      explanation: "Use NAT Gateway or proper route design for internet egress to avoid blackholing via ER. Alternatively, advertise only needed prefixes via BGP.",
      learn: "https://learn.microsoft.com/azure/architecture/networking/guide/egress-control-azure"
    },
    {
      id: 14032, type: "single",
      prompt: "Which statement about Basic vs Standard Load Balancer is TRUE?",
      options: [
        "Basic supports zone redundancy",
        "Standard supports availability zones and secure by default",
        "Both support outbound rules",
        "Basic offers larger SNAT port allocation"
      ],
      correct: [1],
      explanation: "Standard LB integrates with zones, has closed by default access, and supports outbound rules; Basic lacks these features.",
      learn: "https://learn.microsoft.com/azure/load-balancer/skus"
    },
    {
      id: 14033, type: "single",
      prompt: "DDoS Standard is enabled at which scope and protects what?",
      options: [
        "Resource group; protects only VMs",
        "Virtual network; protects public IP resources in that VNet",
        "Subscription; protects all private IPs",
        "Tenant; protects all regions"
      ],
      correct: [1],
      explanation: "DDoS Standard is enabled on a VNet and applies to public IP resources within that VNet.",
      learn: "https://learn.microsoft.com/azure/ddos-protection/ddos-protection-overview"
    },
    {
      id: 14034, type: "single",
      prompt: "Service endpoints vs Private Endpoints: which is TRUE?",
      options: [
        "Service endpoints assign a private IP to the service",
        "Private Endpoints map the service into your VNet with a private IP",
        "Both eliminate data exfil risk to any public endpoint",
        "Service endpoints require Private DNS zones"
      ],
      correct: [1],
      explanation: "Private Endpoints provide private IPs; service endpoints keep public IPs but secure traffic over the backbone.",
      learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview"
    },
    {
      id: 14035, type: "single",
      prompt: "A hub-and-spoke uses a central Azure Firewall. Which subnet name and size requirement applies?",
      options: [
        "AzureFirewallSubnet with at least /28",
        "FirewallSubnet any size",
        "GatewaySubnet /29",
        "AzureBastionSubnet /30"
      ],
      correct: [0],
      explanation: "Azure Firewall requires a dedicated subnet named AzureFirewallSubnet sized /26–/28 depending on features; /28 is the minimum.",
      learn: "https://learn.microsoft.com/azure/firewall/deploy-firewall"
    }
    ,
    {
      id: 14036, type: "single",
      prompt: "You use ExpressRoute private peering. For a specific subnet you must prefer a default route to a NAT Gateway and avoid inherited on-prem routes. What should you configure on the subnet's route table?",
      options: [
        "Disable virtual network gateway route propagation",
        "Enable service endpoints",
        "Attach a Basic Load Balancer",
        "Add an NSG with 'Allow Internet'"
      ],
      correct: [0],
      explanation: "Disabling gateway (BGP) route propagation on the route table prevents learned ER/VPN routes from overriding your custom UDRs.",
      learn: "https://learn.microsoft.com/azure/virtual-network/manage-route-table#disable-bgp-route-propagation"
    },
    {
      id: 14037, type: "single",
      prompt: "You plan VNet-to-VNet connections and point-to-site VPN for developers. Which VPN gateway type is required?",
      options: ["PolicyBased","RouteBased","ExpressRoute","Virtual WAN only"],
      correct: [1],
      explanation: "RouteBased (dynamic routing) is required for VNet-to-VNet and P2S configurations.",
      learn: "https://learn.microsoft.com/azure/vpn-gateway/vpn-gateway-about-vpngateways"
    },
    {
      id: 14038, type: "single",
      prompt: "You deployed Azure Bastion in a hub VNet and want to RDP to a VM in a peered spoke without deploying another Bastion. What is required?",
      options: [
        "Use Bastion Standard SKU with IP-based connection to the VM's private IP and allow TCP/443",
        "Use Bastion Basic and open RDP to Internet",
        "Assign a public IP to the VM",
        "Deploy Application Gateway"
      ],
      correct: [0],
      explanation: "Cross-VNet connections via Bastion require Standard SKU using IP-based connect; traffic flows over peering on 443.",
      learn: "https://learn.microsoft.com/azure/bastion/bastion-vnet-peering"
    },
    {
      id: 14039, type: "single",
      prompt: "A spoke VNet currently has a local VPN gateway. You also want to use the hub's VPN gateway via peering ('Use remote gateways'). Is this supported?",
      options: [
        "No. A VNet can't have both a local gateway and 'Use remote gateways' simultaneously",
        "Yes, if both are RouteBased",
        "Yes, if you enable BGP",
        "Yes, when DDoS Standard is enabled"
      ],
      correct: [0],
      explanation: "A single VNet cannot use a local gateway and remote gateway at the same time; choose one.",
      learn: "https://learn.microsoft.com/azure/virtual-network/virtual-network-peering-overview#gateways-and-on-premises-connectivity"
    },
    {
      id: 14040, type: "single",
      prompt: "Load Balancer health probes show Unhealthy due to NSG deny. Which service tag should be allowed inbound to backend NICs/subnets for probes to succeed?",
      options: ["AzureLoadBalancer","Internet","VirtualNetwork","GatewayManager"],
      correct: [0],
      explanation: "Allow the AzureLoadBalancer service tag to permit probe traffic from the platform to your backends.",
      learn: "https://learn.microsoft.com/azure/load-balancer/load-balancer-troubleshoot-health-probe#allow-probe-source"
    }
  ]
});
