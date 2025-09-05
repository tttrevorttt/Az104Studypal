window.QUESTION_BANK = [
  {
    section: "Azure Monitor Basics",
    questions: [
      {
        id: 25001, type: "single",
        prompt: "Definition: Numeric measurements of a resource's health and performance over time.",
        options: ["Logs", "Metrics", "Activity", "Workbooks"],
        correct: [1],
        explanation: "Metrics are time-series values like CPU, IOPS, latency.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/data-platform-metrics",
        learnTitle: "Metrics in Azure Monitor"
      },
      {
        id: 25002, type: "single",
        prompt: "Fill in the blank: Diagnostic settings send platform logs/metrics to destinations like Log Analytics or ______.",
        options: ["Key Vault", "Storage accounts", "App Service", "NSGs"],
        correct: [1],
        explanation: "You can archive to Storage, stream to Event Hub, or send to LA.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings",
        learnTitle: "Create diagnostic settings to send platform logs and metrics"
      },
      {
        id: 25003, type: "single",
        prompt: "Which language do you use to query Log Analytics?",
        options: ["SQL", "KQL", "PowerShell", "Bicep"],
        correct: [1],
        explanation: "Kusto Query Language is used in Logs.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/kusto-query-language",
        learnTitle: "Kusto Query Language (KQL) in Azure Monitor Logs"
      },
      {
        id: 25004, type: "single",
        prompt: "Definition: A rule that triggers notifications/actions when a condition is met.",
        options: ["Action group", "Alert rule", "Workbook", "Solution"],
        correct: [1],
        explanation: "Alerts evaluate signals and trigger actions.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview",
        learnTitle: "Alerts in Azure Monitor"
      }
    ]
  },
  {
    section: "Alerts & Action Groups",
    questions: [
      {
        id: 25005, type: "single",
        prompt: "Fill in the blank: An ______ group defines who/what to notify (email, webhook, ITSM).",
        options: ["action", "activity", "operations", "advisor"],
        correct: [0],
        explanation: "Action groups connect alerts to actions.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups",
        learnTitle: "Create and manage action groups"
      },
      {
        id: 25006, type: "single",
        prompt: "Which alert type is best for 'CPU > 80% for 5 minutes'?",
        options: ["Activity log alert", "Metric alert", "Log search alert", "Service Health alert"],
        correct: [1],
        explanation: "Use metric alerts for numeric telemetry.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-metric-overview",
        learnTitle: "Metric alerts in Azure Monitor"
      },
      {
        id: 25007, type: "single",
        prompt: "Definition: Suppressing or routing alerts during maintenance windows.",
        options: ["Alert processing rules", "Autoscale profile", "Budget", "Scale set policy"],
        correct: [0],
        explanation: "Processing rules modify alert behavior.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules",
        learnTitle: "Alert processing rules"
      },
      {
        id: 25008, type: "single",
        prompt: "Which alert type notifies you when Azure posts a service incident impacting your subscription?",
        options: ["Activity log alert", "Service Health alert", "Metric alert", "Log alert"],
        correct: [1],
        explanation: "Service Health alerts track Azure advisories/incidents.",
        learn: "https://learn.microsoft.com/en-us/azure/service-health/alerts-activity-log-service-notifications",
        learnTitle: "Create activity log alerts for service health notifications"
      }
    ]
  },
  {
    section: "Insights & Network Watcher",
    questions: [
      {
        id: 25009, type: "single",
        prompt: "Definition: Prebuilt monitoring experiences for VMs, storage accounts, and networks.",
        options: ["Dashboards", "Insights", "Solutions", "Workbooks"],
        correct: [1],
        explanation: "Azure Monitor Insights give deep views per resource type.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/insights/insights-overview",
        learnTitle: "Insights in Azure Monitor"
      },
      {
        id: 25010, type: "single",
        prompt: "Fill in the blank: Connection Monitor tests connectivity from a ______ to a destination.",
        options: ["source endpoint", "workbook", "tag", "policy"],
        correct: [0],
        explanation: "Define sources/targets to monitor paths.",
        learn: "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview",
        learnTitle: "Connection monitor overview"
      },
      {
        id: 25011, type: "single",
        prompt: "Which feature shows packet loss and latency between two endpoints?",
        options: ["NSG flow logs", "Connection Monitor", "Activity log", "Metrics chart only"],
        correct: [1],
        explanation: "Connection Monitor measures end-to-end reachability.",
        learn: "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview",
        learnTitle: "Connection monitor overview"
      },
      {
        id: 25012, type: "single",
        prompt: "Definition: A visual, customizable canvas for charts and tables in Azure Monitor.",
        options: ["Workbook", "Action group", "Budget", "Policy initiative"],
        correct: [0],
        explanation: "Workbooks present interactive visualizations.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/visualize/workbooks-overview",
        learnTitle: "Azure Workbooks overview"
      }
    ]
  },
  {
    section: "Backup & Site Recovery",
    questions: [
      {
        id: 25013, type: "single",
        prompt: "Fill in the blank: A Recovery Services ______ stores backup items and policies.",
        options: ["workspace", "vault", "group", "zone"],
        correct: [1],
        explanation: "Backups are organized in Recovery Services vaults.",
        learn: "https://learn.microsoft.com/en-us/azure/backup/backup-azure-recovery-services-vault-overview",
        learnTitle: "About Recovery Services vaults"
      },
      {
        id: 25014, type: "single",
        prompt: "Which policy setting controls how long restore points are kept?",
        options: ["Retention", "Replication", "Throughput", "Tiering"],
        correct: [0],
        explanation: "Retention determines how long backups persist.",
        learn: "https://learn.microsoft.com/en-us/azure/backup/backup-azure-manage-vms#modify-a-backup-policy",
        learnTitle: "Manage Azure VM backups (modify a backup policy)"
      },
      {
        id: 25015, type: "single",
        prompt: "Definition: Replicating VMs to another region to enable failover.",
        options: ["Azure Site Recovery (ASR)", "Autoscale", "Front Door", "Archive tier"],
        correct: [0],
        explanation: "ASR handles replication/failover/failback.",
        learn: "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview",
        learnTitle: "What is Azure Site Recovery?"
      },
      {
        id: 25016, type: "single",
        prompt: "Which action initiates running workloads in the DR region during an outage?",
        options: ["Backup restore", "Failover", "Scale up", "Peering"],
        correct: [1],
        explanation: "Failover brings up replicas in the target region.",
        learn: "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-failover",
        learnTitle: "Run a failover in Azure Site Recovery"
      }
    ]
  },
  {
    section: "Activity Logs & Cost",
    questions: [
      {
        id: 25017, type: "single",
        prompt: "Definition: A log of control-plane operations like create/update/delete.",
        options: ["Activity log", "Metric log", "NSG flow log", "KQL table"],
        correct: [0],
        explanation: "Activity log records management operations.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/activity-log",
        learnTitle: "Azure Activity Log"
      },
      {
        id: 25018, type: "single",
        prompt: "Fill in the blank: Use ______ to set spending thresholds and get notified.",
        options: ["Budgets", "Tags", "Initiatives", "Policy effects"],
        correct: [0],
        explanation: "Budgets produce alerts based on forecast/current cost.",
        learn: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
        learnTitle: "Tutorial: Create and manage budgets"
      },
      {
        id: 25019, type: "single",
        prompt: "Which tool gives recommendations to reduce cost and improve reliability?",
        options: ["Azure Advisor", "Network Watcher", "ARM", "NSG"],
        correct: [0],
        explanation: "Advisor surfaces optimization tips.",
        learn: "https://learn.microsoft.com/en-us/azure/advisor/advisor-overview",
        learnTitle: "Introduction to Azure Advisor"
      },
      {
        id: 25020, type: "single",
        prompt: "Definition: A saved KQL statement you can run again to analyze logs.",
        options: ["Query", "Workbook", "Alert", "Policy assignment"],
        correct: [0],
        explanation: "You can save queries in Log Analytics.",
        learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/save-query",
        learnTitle: "Save queries in Azure Monitor"
      }
    ]
  }
];

// Additional practice questions (easy) for Topic 5
window.QUESTION_BANK.push({
  section: "Additional practice",
  questions: [
    {
      id: 25021, type: "single",
      prompt: "Definition: A reusable set of notification targets used by alert rules.",
      options: ["Action group", "Policy", "Workbook", "Budget"],
      correct: [0],
      explanation: "Action groups define who/what gets notified.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups",
      learnTitle: "Action groups"
    },
    {
      id: 25022, type: "single",
      prompt: "Which alert type checks numeric signals like CPU or latency?",
      options: ["Metric alert", "Activity log alert", "Service Health alert", "Log search alert"],
      correct: [0],
      explanation: "Metric alerts trigger on time-series metrics.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-metric-overview",
      learnTitle: "Metric alerts overview"
    },
    {
      id: 25023, type: "single",
      prompt: "Fill in the blank: The ______ log records create/update/delete actions on Azure resources.",
      options: ["Activity", "Perf", "InsightsMetrics", "Heartbeat"],
      correct: [0],
      explanation: "Activity Log is the control-plane log for your subscription.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/activity-log",
      learnTitle: "Azure Activity Log"
    },
    {
      id: 25024, type: "single",
      prompt: "Which agent is recommended to collect logs/metrics to Log Analytics?",
      options: ["Azure Monitor Agent (AMA)", "Legacy MMA", "No agent", "DSC"],
      correct: [0],
      explanation: "AMA + Data Collection Rules replaces legacy MMA.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/agents-overview",
      learnTitle: "Agents in Azure Monitor"
    },
    {
      id: 25025, type: "single",
      prompt: "Definition: A canvas to build custom dashboards with charts, grids, and parameters.",
      options: ["Workbook", "Budget", "Policy", "Template"],
      correct: [0],
      explanation: "Workbooks are interactive visualizations in Azure Monitor.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/visualize/workbooks-overview",
      learnTitle: "Azure Workbooks"
    },
    {
      id: 25026, type: "single",
      prompt: "Which feature suppresses alert notifications during known maintenance windows?",
      options: ["Alert processing rules", "Disable subscription", "Delete alert", "Remove action group"],
      correct: [0],
      explanation: "Processing rules can temporarily suppress or route alerts.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules",
      learnTitle: "Alert processing rules"
    },
    {
      id: 25027, type: "single",
      prompt: "Fill in the blank: KQL is the query language used in Azure Monitor ______.",
      options: ["Logs", "Metrics", "Budgets", "Policy"],
      correct: [0],
      explanation: "Use KQL to query Log Analytics tables.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/kusto-query-language",
      learnTitle: "KQL in Azure Monitor Logs"
    },
    {
      id: 25028, type: "single",
      prompt: "Where do you configure budgets to get email alerts at thresholds?",
      options: ["Cost Management + Billing", "Azure Monitor Metrics", "Activity Log", "NSG"],
      correct: [0],
      explanation: "Budgets live in Cost Management + Billing.",
      learn: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
      learnTitle: "Create and manage budgets"
    },
    {
      id: 25029, type: "single",
      prompt: "Definition: Replicating VMs to another region to continue running during outages.",
      options: ["Azure Site Recovery", "Azure Backup", "Traffic Manager", "Front Door"],
      correct: [0],
      explanation: "ASR handles VM replication and failover.",
      learn: "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview",
      learnTitle: "Azure Site Recovery overview"
    },
    {
      id: 25030, type: "single",
      prompt: "Which vault type stores Azure VM backups and policies?",
      options: ["Recovery Services vault", "Backup vault only", "Key Vault", "Storage account"],
      correct: [0],
      explanation: "VM backups are managed via Recovery Services vaults.",
      learn: "https://learn.microsoft.com/en-us/azure/backup/backup-azure-recovery-services-vault-overview",
      learnTitle: "Recovery Services vaults"
    },
    {
      id: 25031, type: "single",
      prompt: "Which alert type notifies you of Azure incidents affecting your services?",
      options: ["Service Health alert", "Metric alert", "Log alert", "Activity log alert only"],
      correct: [0],
      explanation: "Service Health alerts monitor Azure service issues.",
      learn: "https://learn.microsoft.com/en-us/azure/service-health/alerts-activity-log-service-notifications",
      learnTitle: "Service Health alerts"
    },
    {
      id: 25032, type: "single",
      prompt: "Definition: The agent recommended to send logs/metrics to Log Analytics.",
      options: ["Azure Monitor Agent", "MMA", "No agent", "OMS GW only"],
      correct: [0],
      explanation: "AMA is the current agent with DCRs.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/agents-overview",
      learnTitle: "Azure Monitor Agent"
    },
    {
      id: 25033, type: "single",
      prompt: "Which tool captures packets from a VM without installing Wireshark?",
      options: ["Network Watcher packet capture", "NSG flow logs", "Activity log", "Metrics"],
      correct: [0],
      explanation: "Packet capture uses a VM extension and Network Watcher.",
      learn: "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-packet-capture-overview",
      learnTitle: "Packet capture overview"
    },
    {
      id: 25034, type: "single",
      prompt: "Where can you see CPU charts without ingesting logs?",
      options: ["Metrics", "Logs", "Activity log", "Workbooks only"],
      correct: [0],
      explanation: "Metrics show near real-time values.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/metrics-overview",
      learnTitle: "Metrics overview"
    },
    {
      id: 25035, type: "single",
      prompt: "Definition: A query language for analyzing data in Log Analytics.",
      options: ["KQL", "SQL", "Bash", "PowerShell"],
      correct: [0],
      explanation: "KQL is used to query tables like AzureActivity, Perf, and more.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/kusto-query-language",
      learnTitle: "Kusto Query Language"
    },
    {
      id: 25036, type: "single",
      prompt: "Which feature can temporarily suppress alert notifications?",
      options: ["Alert processing rules", "Delete the alert", "Disable the subscription", "Turn off metrics"],
      correct: [0],
      explanation: "Processing rules adjust notifications without changing alert logic.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules",
      learnTitle: "Processing rules"
    },
    {
      id: 25037, type: "single",
      prompt: "Which backup restore option creates a new VM without touching the original?",
      options: ["Create new VM", "Replace disks", "File restore", "Export only"],
      correct: [0],
      explanation: "Create new VM is commonly used for DR testing.",
      learn: "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms",
      learnTitle: "Restore VMs in Azure"
    },
    {
      id: 25038, type: "single",
      prompt: "Definition: A tool for detailed network monitoring and diagnostics in Azure.",
      options: ["Network Watcher", "Advisor", "Cost Management", "DSC"],
      correct: [0],
      explanation: "Network Watcher provides Connection Monitor, packet capture, and more.",
      learn: "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-monitoring-overview",
      learnTitle: "Azure Network Watcher"
    },
    {
      id: 25039, type: "single",
      prompt: "Where do you configure a budget to email when 80% of spend is reached?",
      options: ["Cost Management + Billing", "Azure Monitor Logs", "Activity Log", "Policy"],
      correct: [0],
      explanation: "Budgets trigger alerts for spend thresholds.",
      learn: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
      learnTitle: "Create and manage budgets"
    },
    {
      id: 25040, type: "single",
      prompt: "Which alert type evaluates queries on log data?",
      options: ["Log search alert", "Metric alert", "Service Health alert", "Activity log alert"],
      correct: [0],
      explanation: "Log alerts run KQL on Log Analytics data.",
      learn: "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-log",
      learnTitle: "Log alerts in Azure Monitor"
    }
  ]
});
