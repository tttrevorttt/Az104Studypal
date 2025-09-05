// Topic 5 — Monitor and maintain Azure resources (10–15%)

window.QUESTION_BANK = [
  {
    section: "Azure Monitor: metrics & logs",
    questions: [
      {
        id: 15001, type: "single",
        prompt: "You need near-real-time CPU charts for a VM with 1-minute granularity and no Log Analytics ingestion cost. What should you use?",
        options: [
          "Metrics in Azure Monitor",
          "Log Analytics with AMA",
          "Activity Log",
          "Resource Graph"
        ],
        correct: [0],
        explanation: "Metrics provide platform metrics at low latency without log ingestion costs.",
        learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/data-platform-metrics"
      },
      {
        id: 15002, type: "single",
        prompt: "You must query guest Windows event logs and IIS logs across VMs. What’s required?",
        options: [
          "Enable diagnostic settings to send platform logs to Storage",
          "Install Azure Monitor Agent (AMA) with a Data Collection Rule to Log Analytics",
          "Enable Metrics only",
          "Use the Activity Log"
        ],
        correct: [1],
        explanation: "Guest-level logs require the agent (AMA) and a DCR to route to Log Analytics.",
        learn: "https://learn.microsoft.com/azure/azure-monitor/agents/agents-overview"
      }
    ]
  },
  {
    section: "Diagnostic settings & data routing",
    questions: [
      {
        id: 15003, type: "multi",
        prompt: "A storage account must send logs to both Log Analytics and an archive Storage account. Choose the correct approach.",
        options: [
          "Create a diagnostic setting with multiple destinations",
          "Use a single destination; duplication isn’t supported",
          "Use Azure Monitor Data Collection Endpoint only",
          "Stream to Event Hub and export back to Storage"
        ],
        correct: [0],
        explanation: "Diagnostic settings can send to up to three destinations simultaneously (Log Analytics, Storage, Event Hub).",
        learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/diagnostic-settings"
      }
    ]
  },
  {
    section: "Log Analytics / KQL analysis",
    questions: [
      {
        id: 15004, type: "single",
        prompt: "You want to find the top 10 IPs calling an App Service in the last hour from access logs. Which KQL concept is essential?",
        options: [
          "summarize by and top-n",
          "join kind=innerunique",
          "make-series",
          "serialize"
        ],
        correct: [0],
        explanation: "Use `summarize count()` by client IP with `top` or `order by desc` to get hot IPs.",
        learn: "https://learn.microsoft.com/azure/data-explorer/kusto/query/summarizeoperator"
      },
      {
        id: 15005, type: "single",
        prompt: "You must correlate VM heartbeat loss with a platform maintenance event. Where do you query platform events?",
        options: [
          "AzureActivity table in Log Analytics",
          "Perf table in Log Analytics",
          "InsightsMetrics table",
          "Alert table"
        ],
        correct: [0],
        explanation: "AzureActivity contains the Activity Log data; maintenance events appear under administrative or service health signals (when routed).",
        learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/activity-log"
      }
    ]
  },
  {
    section: "Alerts, Action Groups, and processing rules",
    questions: [
      {
        id: 15006, type: "multi",
        prompt: "You need a single email/SMS destination for multiple alert rules and want to suppress alerts during a maintenance window. Choose TWO features.",
        options: [
          "Action Group for common notification targets",
          "Alert processing rule to temporarily suppress notifications",
          "Metric alert multi-resource targeting",
          "Diagnostic settings"
        ],
        correct: [0, 1],
        explanation: "Action Groups centralize receivers; processing rules can suppress/route alerts for windows or conditions.",
        learn: "https://learn.microsoft.com/azure/azure-monitor/alerts/action-groups"
      },
      {
        id: 15007, type: "single",
        prompt: "A metric alert on CPU must trigger when average > 80% for 15 minutes across all instances of a scale set. Which configuration is required?",
        options: [
          "Static threshold on 'Percentage CPU' with aggregation = Average, dimension = 'Instance', evaluation period 15 minutes, and 'Across all instances'",
          "Log alert on Perf table",
          "Activity log alert",
          "Near real-time alert (preview) on Guest metrics"
        ],
        correct: [0],
        explanation: "Metric alerts support dimensions and aggregation across instances for scale sets.",
        learn: "https://learn.microsoft.com/azure/azure-monitor/alerts/alerts-metric"
      }
    ]
  },
  {
    section: "Insights for VMs, Storage, Network",
    questions: [
      {
        id: 15008, type: "single",
        prompt: "You enable VM Insights but see no guest data. Likely missing step?",
        options: [
          "Attach a Data Collection Rule (DCR) targeting the VM and types of data",
          "Create an Activity Log alert",
          "Enable Azure Backup",
          "Configure App Insights"
        ],
        correct: [0],
        explanation: "VM Insights with AMA requires a DCR to specify what to collect and where to send it.",
        learn: "https://learn.microsoft.com/azure/azure-monitor/vm/vminsights-enable-overview"
      },
      {
        id: 15009, type: "single",
        prompt: "Storage Insights shows high latency on a storage account. Which two data sources underpin Storage Insights?",
        options: [
          "Metrics and diagnostic logs",
          "Only logs",
          "Only metrics",
          "Activity log only"
        ],
        correct: [0],
        explanation: "Insights experiences generally combine metrics and logs for richer views.",
        learn: "https://learn.microsoft.com/azure/azure-monitor/insights/storage-insights-overview"
      },
      {
        id: 15010, type: "single",
        prompt: "Network Insights indicates SNAT port exhaustion for outbound flows. Which Azure component typically resolves this at scale?",
        options: [
          "Basic Load Balancer",
          "NAT Gateway attached to the subnet",
          "More NSG rules",
          "Private Endpoint"
        ],
        correct: [1],
        explanation: "NAT Gateway provides scalable outbound SNAT ports and consistent egress IPs.",
        learn: "https://learn.microsoft.com/azure/nat-gateway/nat-gateway-resource"
      }
    ]
  },
  {
    section: "Network Watcher & Connection Monitor",
    questions: [
      {
        id: 15011, type: "single",
        prompt: "You must capture packets from a production VM for 10 minutes without reboot. What should you use?",
        options: [
          "Install Wireshark",
          "Network Watcher packet capture via extension",
          "NSG flow logs",
          "Traffic Analytics"
        ],
        correct: [1],
        explanation: "Packet capture via the VM extension collects pcaps with low overhead and no reboot.",
        learn: "https://learn.microsoft.com/azure/network-watcher/network-watcher-packet-capture-overview"
      },
      {
        id: 15012, type: "single",
        prompt: "Connectivity from a VM in West Europe to a private endpoint in North Europe is flaky. You need hop-by-hop loss and latency. Best tool?",
        options: [
          "Connection Monitor (Network Watcher)",
          "Ping",
          "Activity Log",
          "Resource Graph"
        ],
        correct: [0],
        explanation: "Connection Monitor provides end-to-end network monitoring with latency/loss visualization.",
        learn: "https://learn.microsoft.com/azure/network-watcher/connection-monitor-overview"
      }
    ]
  },
  {
    section: "Backup: Recovery Services vault & Backup vault",
    questions: [
      {
        id: 15013, type: "single",
        prompt: "You must back up Azure VMs and enable application-consistent backups with pre/post scripts. Which vault type should you use?",
        options: [
          "Recovery Services vault",
          "Backup vault only",
          "Storage account",
          "Key Vault"
        ],
        correct: [0],
        explanation: "Azure VM backups use Recovery Services vault; it supports app-consistent snapshots and pre/post scripts.",
        learn: "https://learn.microsoft.com/azure/backup/backup-overview"
      },
      {
        id: 15014, type: "single",
        prompt: "You need operational backup for Azure Blobs with soft delete and point-in-time restore. Which service?",
        options: [
          "Recovery Services vault",
          "Backup vault (Azure Backup for blobs / operational backup)",
          "Azure Site Recovery",
          "Azure Files snapshots"
        ],
        correct: [1],
        explanation: "Operational backup for blobs uses Backup vault with policy-based protection.",
        learn: "https://learn.microsoft.com/azure/backup/blob-backup-overview"
      },
      {
        id: 15015, type: "multi",
        prompt: "A VM backup job fails with 'Snapshot taken but transfer failed'. You want to minimize impact and retry later. Two good actions?",
        options: [
          "Ensure backup uses crash-consistent snapshots if app-consistent fails",
          "Increase the staging storage throughput or network; verify throttling",
          "Disable soft delete on the vault",
          "Delete the snapshot immediately"
        ],
        correct: [0, 1],
        explanation: "Backups snapshot first; transfer can fail due to throughput. Crash-consistent snapshots are acceptable when app-consistent is not possible.",
        learn: "https://learn.microsoft.com/azure/backup/backup-azure-troubleshoot-vm-backup-fails-snapshot-timeout"
      }
    ]
  },
  {
    section: "Backup policy, restore, and reporting",
    questions: [
      {
        id: 15016, type: "single",
        prompt: "You must retain daily VM backups for 30 days and monthly for 12 months. Where do you express this?",
        options: [
          "In the Azure Policy assignment",
          "In a backup policy on the Recovery Services vault",
          "In an Alert processing rule",
          "In App Service Backup"
        ],
        correct: [1],
        explanation: "Retention schedules are defined in the vault’s backup policy.",
        learn: "https://learn.microsoft.com/azure/backup/backup-azure-vms-first-look-arm#backup-policy"
      },
      {
        id: 15017, type: "single",
        prompt: "To test DR, you want to restore a VM to an isolated VNet without overwriting the original. Which restore type?",
        options: [
          "Replace disks on original VM",
          "Create new VM",
          "Restore as unmanaged VHDs only",
          "File restore"
        ],
        correct: [1],
        explanation: "‘Create new VM’ restores into a target RG/VNet without touching the original.",
        learn: "https://learn.microsoft.com/azure/backup/backup-azure-arm-restore-vms"
      },
      {
        id: 15018, type: "single",
        prompt: "Compliance needs monthly backup success rates emailed. What’s the simplest native path?",
        options: [
          "Backup center report (Azure monitor workbook) + scheduled email link or export",
          "Export data to Power BI only",
          "Activity Log alert",
          "Manual screenshots"
        ],
        correct: [0],
        explanation: "Backup center surfaces workbooks for reporting that can be shared/exported periodically.",
        learn: "https://learn.microsoft.com/azure/backup/backup-center-overview"
      }
    ]
  },
  {
    section: "Site Recovery (ASR) & failover",
    questions: [
      {
        id: 15019, type: "single",
        prompt: "You must replicate Azure VMs from East US to West US with app-consistent recovery points and test failovers monthly. What should you deploy?",
        options: [
          "Azure Site Recovery with a Recovery Services vault",
          "ARM template export",
          "Azure Resource Mover",
          "Operational backup for blobs"
        ],
        correct: [0],
        explanation: "ASR provides replication, app-consistent recovery points, test failover and planned failover.",
        learn: "https://learn.microsoft.com/azure/site-recovery/azure-to-azure-quickstart"
      },
      {
        id: 15020, type: "multi",
        prompt: "A planned failover to the secondary region must preserve IP addresses where possible and re-map private endpoints. Two key tasks?",
        options: [
          "Pre-create networking (VNets/subnets/PE DNS) in the target region with matching address space",
          "Use public IPs only to avoid DNS updates",
          "Update private DNS links/records as part of the recovery plan",
          "Disable NSGs during failover"
        ],
        correct: [0, 2],
        explanation: "Networking parity and DNS updates for PEs are essential to minimize change; disabling NSGs is not required.",
        learn: "https://learn.microsoft.com/azure/site-recovery/azure-to-azure-networking"
      },
      {
        id: 15021, type: "single",
        prompt: "Test failover succeeds but app cannot reach a database PE. Connection Monitor shows routing to an NVA with SNAT. Fix?",
        options: [
          "Add a more specific /32 UDR with next hop None for the DB PE",
          "Increase VM size",
          "Use service endpoints",
          "Switch LB SKU"
        ],
        correct: [0],
        explanation: "Private Endpoint traffic should remain local; bypass the NVA via specific UDRs.",
        learn: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview"
      }
    ]
  }
];

// Additional practice questions appended for Topic 5
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 15022, type: "single",
      prompt: "You need platform metrics for a storage account with 1-minute granularity and no log ingestion. Where do you view this?",
      options: ["Azure Monitor Metrics","Log Analytics","Activity Log","Traffic Analytics"],
      correct: [0],
      explanation: "Metrics provide low-latency charts without ingestion costs.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/data-platform-metrics"
    },
    {
      id: 15023, type: "single",
      prompt: "You must collect Windows event logs from VMs into Log Analytics. What is required?",
      options: [
        "Enable Azure Monitor Agent with a Data Collection Rule",
        "Enable diagnostics to Storage only",
        "Enable metrics",
        "Use Resource Graph"
      ],
      correct: [0],
      explanation: "AMA + DCR defines what to collect and where to send it.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/agents/agents-overview"
    },
    {
      id: 15024, type: "multi",
      prompt: "You need to send Key Vault logs to both Log Analytics and Event Hub. Select TWO steps.",
      options: [
        "Create a diagnostic setting with both destinations",
        "Enable InsightMetrics table",
        "Export Activity Log only",
        "Create two separate diagnostic settings if needed"
      ],
      correct: [0, 3],
      explanation: "Diagnostic settings can have multiple destinations; you may use one or more settings to cover categories.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      id: 15025, type: "single",
      prompt: "A metric alert should trigger when average CPU > 80% for 10 minutes across all instances. Which alert type?",
      options: ["Metric alert with dimension across instances","Activity Log alert","Log alert","Near real-time logs"],
      correct: [0],
      explanation: "Metric alerts support dimensions/aggregation across scale set instances.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/alerts/alerts-metric"
    },
    {
      id: 15026, type: "single",
      prompt: "You need to temporarily suppress alert notifications during a maintenance window. What should you use?",
      options: ["Alert processing rules","Disable all alerts","Delete action groups","Remove diagnostic settings"],
      correct: [0],
      explanation: "Processing rules can suppress notifications while leaving alerts intact.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/alerts/alerts-processing-rules"
    },
    {
      id: 15027, type: "single",
      prompt: "You enabled VM Insights but no data appears. Likely missing step?",
      options: [
        "Attach a DCR to the VM",
        "Enable Activity Log",
        "Add a public IP",
        "Resize the VM"
      ],
      correct: [0],
      explanation: "A DCR specifies data collection targets and destination.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/vm/vminsights-enable-overview"
    },
    {
      id: 15028, type: "single",
      prompt: "You need to capture packets from a VM for 5 minutes without reboot. Which tool?",
      options: ["Network Watcher packet capture","NSG flow logs","Traffic Analytics","Wireshark"],
      correct: [0],
      explanation: "Packet capture can be triggered on-demand through Azure.",
      learn: "https://learn.microsoft.com/azure/network-watcher/network-watcher-packet-capture-overview"
    },
    {
      id: 15029, type: "multi",
      prompt: "You must back up Azure VMs with app-consistent snapshots and run pre/post scripts. Choose TWO.",
      options: [
        "Use Recovery Services vault with VM backup",
        "Use Backup vault only",
        "Use Azure Site Recovery instead",
        "Configure application-consistent settings and scripts in policy"
      ],
      correct: [0, 3],
      explanation: "VM backups use RSV; policies support app-consistent backups and scripts.",
      learn: "https://learn.microsoft.com/azure/backup/backup-overview"
    },
    {
      id: 15030, type: "single",
      prompt: "You need to restore a VM to a test VNet without impacting production. Which restore option?",
      options: ["Create new VM","Replace disks","File-level restore","Export to VHD only"],
      correct: [0],
      explanation: "Create new VM restores to a new RG/VNet for testing.",
      learn: "https://learn.microsoft.com/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      id: 15031, type: "single",
      prompt: "You need to replicate Azure VMs across regions with test failover. Which service?",
      options: ["Azure Site Recovery","Backup vault","Resource Mover","Traffic Manager"],
      correct: [0],
      explanation: "ASR supports replication and test failover.",
      learn: "https://learn.microsoft.com/azure/site-recovery/azure-to-azure-quickstart"
    },
    {
      id: 15032, type: "single",
      prompt: "Storage account metrics show 503 throttling. First place to investigate?",
      options: ["Requests/sec vs. scalability targets","NSG rules","DNS latency","Activity Log"],
      correct: [0],
      explanation: "Compare usage to published scalability targets to identify throttling.",
      learn: "https://learn.microsoft.com/azure/storage/common/scalability-targets-standard-account"
    },
    {
      id: 15033, type: "multi",
      prompt: "You need to route platform logs to a central SIEM via Event Hub while keeping local analytics. Choose TWO.",
      options: [
        "Diagnostic settings to both Log Analytics and Event Hub",
        "Activity log alerts only",
        "NSG flow logs only",
        "Export from Log Analytics via Logic Apps only"
      ],
      correct: [0, 2],
      explanation: "Diagnostic settings support multiple sinks; NSG flow logs can be enabled but still require routing via diag settings for most resources.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      id: 15034, type: "single",
      prompt: "A budget must notify stakeholders when 80% of spend is reached. Where is this configured?",
      options: ["Cost Management + Billing → Budgets","Azure Policy","Advisor","Activity Log"],
      correct: [0],
      explanation: "Budgets create threshold alerts per scope.",
      learn: "https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
    },
    {
      id: 15035, type: "single",
      prompt: "You need to correlate VM restart events with user actions. Which table stores control plane activity?",
      options: ["AzureActivity","Perf","InsightsMetrics","Heartbeat"],
      correct: [0],
      explanation: "AzureActivity contains subscription Activity Log events in Log Analytics.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/activity-log"
    },
    {
      id: 15036, type: "single",
      prompt: "To reduce noise, you want one Action Group reused across many alerts. Where do you create it?",
      options: ["Azure Monitor → Alerts → Action groups","Per-alert only","In the resource group IAM","In Cost Management"],
      correct: [0],
      explanation: "Action Groups are reusable notification objects in Azure Monitor.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/alerts/action-groups"
    },
    {
      id: 15037, type: "multi",
      prompt: "A VM backup job shows 'Snapshot created, transfer failed'. Choose TWO mitigations.",
      options: [
        "Increase backup concurrency/storage throughput",
        "Switch to crash-consistent if app-consistent fails",
        "Disable soft delete",
        "Delete the VM"
      ],
      correct: [0, 1],
      explanation: "Transfer failures often relate to throughput; crash-consistent backups can proceed when app-consistent fails.",
      learn: "https://learn.microsoft.com/azure/backup/backup-azure-troubleshoot-vm-backup-fails-snapshot-timeout"
    },
    {
      id: 15038, type: "single",
      prompt: "You need near real-time log analysis across multiple workspaces. Which feature helps?",
      options: ["Cross-workspace queries in KQL","Activity Log only","Metrics only","Azure Policy"],
      correct: [0],
      explanation: "KQL supports union/join across workspaces for central analysis.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/logs/cross-workspace-query"
    },
    {
      id: 15039, type: "single",
      prompt: "Network Insights flags SNAT port exhaustion. What’s the recommended fix at subnet level?",
      options: ["Attach a NAT Gateway","Add more NSG rules","Add a public IP to each NIC","Disable health probes"],
      correct: [0],
      explanation: "NAT Gateway scales outbound SNAT capacity per subnet.",
      learn: "https://learn.microsoft.com/azure/nat-gateway/nat-gateway-resource"
    },
    {
      id: 15040, type: "single",
      prompt: "You must continuously export Activity Log to Log Analytics for KQL analysis. What configuration is needed?",
      options: ["Activity Log diagnostic setting to Log Analytics","Azure Policy export","Advisor","Backup report"],
      correct: [0],
      explanation: "Use a diagnostic setting at the subscription scope to route Activity Log to Log Analytics.",
      learn: "https://learn.microsoft.com/azure/azure-monitor/essentials/activity-log#send-to-log-analytics-workspace"
    }
  ]
});
