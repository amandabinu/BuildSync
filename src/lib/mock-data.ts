// ============================================================
// BuildSync — Mock Data (Premium Light Theme Edition)
// All mock data isolated here for easy editing.
// ============================================================

export type SyncStatus = "Success" | "Failed" | "Pending" | "Retrying";
export type RecordType = "Invoice" | "Vendor" | "Project" | "Purchase Order";
export type Priority = "Critical" | "High" | "Medium" | "Low";
export type InsightCategory = "Validation" | "Mapping" | "Retry" | "UX";

export interface SyncRecord {
  id: string;
  recordType: RecordType;
  sourceSystem: string;
  destinationSystem: string;
  status: SyncStatus;
  failureReason: string | null;
  retryCount: number;
  owner: string;
  priority: Priority;
  lastUpdated: string;
  sourcePayload: Record<string, unknown>;
  destinationPayload: Record<string, unknown>;
  errorDiagnosis: string | null;
  errorField: string | null;
  validationChecks: ValidationCheck[];
  syncTimeline: TimelineEvent[];
  analystNotes: string | null;
  suggestedFix: string | null;
}

export interface ValidationCheck {
  field: string;
  rule: string;
  status: "pass" | "fail" | "warn";
  message: string;
}

export interface TimelineEvent {
  timestamp: string;
  action: string;
  status: "success" | "error" | "info" | "warning";
  detail: string;
}

export interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeDirection: "up" | "down" | "neutral";
  icon: string;
}

export interface FailureCategory {
  category: string;
  count: number;
  percentage: number;
  severity: Priority;
  color: string;
}

export interface Recommendation {
  title: string;
  description: string;
  impact: Priority;
  category: InsightCategory;
  owner?: string;
}

export interface Insight {
  priority: Priority;
  title: string;
  description: string;
  recommendation: string;
  percentageImpact: string;
}

// --------------- Summary Metrics ---------------
export const metricCards: MetricCard[] = [
  { title: "Total Records", value: "12,450", change: "+842 this week", changeDirection: "up", icon: "database" },
  { title: "Successful Syncs", value: "11,998", change: "+798 this week", changeDirection: "up", icon: "check-circle" },
  { title: "Failed Syncs", value: "142", change: "+12 since yesterday", changeDirection: "down", icon: "alert-triangle" },
  { title: "Pending / Retrying", value: "310", change: "54 in queue", changeDirection: "neutral", icon: "clock" },
  { title: "Success Rate", value: "96.4%", change: "+0.3% from last week", changeDirection: "up", icon: "trending-up" },
];

// --------------- Failure Categories ---------------
export const failureCategories: FailureCategory[] = [
  { category: "Vendor Not Mapped", count: 57, percentage: 40, severity: "Critical", color: "#ef4444" },
  { category: "Project Missing in ERP", count: 28, percentage: 20, severity: "High", color: "#f97316" },
  { category: "Duplicate Invoice", count: 21, percentage: 15, severity: "High", color: "#eab308" },
  { category: "Cost Code Mismatch", count: 14, percentage: 10, severity: "Medium", color: "#3b82f6" },
  { category: "Missing Required Fields", count: 11, percentage: 8, severity: "Medium", color: "#8b5cf6" },
  { category: "API Timeout", count: 7, percentage: 5, severity: "Low", color: "#6b7280" },
  { category: "Unauthorized Request", count: 4, percentage: 2, severity: "Low", color: "#9ca3af" },
];

// --------------- Recommendations ---------------
export const recommendations: Recommendation[] = [
  {
    title: "Add Pre-Sync Validation Layer",
    description: "Validate all required fields, format constraints, and mapping existence before attempting sync. This would prevent 65% of current failures from ever reaching the destination system.",
    impact: "Critical",
    category: "Validation",
    owner: "Platform Team",
  },
  {
    title: "Implement Auto-Mapping Suggestions",
    description: "When a vendor or project is not mapped, use fuzzy matching on Tax ID and name to suggest possible matches in the ERP system for one-click approval.",
    impact: "High",
    category: "Mapping",
    owner: "Integration Team",
  },
  {
    title: "Add Exponential Back-Off Retry Queue",
    description: "Replace the fixed-interval retry with exponential back-off. Add a circuit-breaker pattern that pauses sync when the ERP reports degraded status.",
    impact: "Medium",
    category: "Retry",
    owner: "Platform Team",
  },
  {
    title: "Improve Error Messaging for Operators",
    description: "Translate raw API error codes into actionable, human-readable triage steps with specific field references and suggested resolutions.",
    impact: "High",
    category: "UX",
    owner: "Product Team",
  },
  {
    title: "Create Self-Service Troubleshooting Docs",
    description: "Build a searchable knowledge base of common sync failures with step-by-step resolution guides, reducing dependency on engineering for triage.",
    impact: "Medium",
    category: "UX",
    owner: "Technical Writing",
  },
];

// --------------- Sync Records ---------------
export const syncRecords: SyncRecord[] = [
  {
    id: "SYN-8492",
    recordType: "Vendor",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Failed",
    failureReason: "Character limit overflow on vendor_name (max 15 chars)",
    retryCount: 0,
    owner: "Sarah Chen",
    priority: "High",
    lastUpdated: "2026-03-25T09:14:22Z",
    sourcePayload: { vendor_name: "Acme Construction Services LLC", tax_id: "82-1234567", address: "1400 Industrial Blvd, Suite 200, Denver CO 80202", contact_email: "ap@acmeconstruction.com" },
    destinationPayload: { VNDR_NM: "Acme Constructi...", TAX_ID: "82-1234567", _error: "ERROR: Max 15 chars limit reached on VNDR_NM" },
    errorDiagnosis: 'Destination ERP rejected payload due to character limit overflow on `vendor_name`. The source field contains 30 characters but the destination schema `VNDR_NM` enforces a maximum of 15 characters.',
    errorField: "vendor_name → VNDR_NM",
    validationChecks: [
      { field: "vendor_name", rule: "Max length ≤ 15", status: "fail", message: "30 chars exceeds 15 char limit" },
      { field: "tax_id", rule: "Format XX-XXXXXXX", status: "pass", message: "Valid format" },
      { field: "contact_email", rule: "Valid email", status: "pass", message: "Valid format" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:14:00Z", action: "Sync initiated", status: "info", detail: "Record queued for sync" },
      { timestamp: "2026-03-25T09:14:10Z", action: "Validation started", status: "info", detail: "Running field-level validation" },
      { timestamp: "2026-03-25T09:14:15Z", action: "Validation failed", status: "error", detail: "vendor_name exceeds max length" },
      { timestamp: "2026-03-25T09:14:22Z", action: "Sync rejected", status: "error", detail: "ERP returned 422: field constraint violation" },
    ],
    analystNotes: "This is a recurring issue with long vendor names from the field system. Recommend implementing auto-truncation with a warning, or increasing the ERP field limit.",
    suggestedFix: "Truncate vendor_name to 15 chars or request ERP schema update to support longer names.",
  },
  {
    id: "SYN-8491",
    recordType: "Invoice",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Failed",
    failureReason: "Duplicate invoice number — idempotency violation",
    retryCount: 1,
    owner: "Marcus Johnson",
    priority: "Critical",
    lastUpdated: "2026-03-25T09:12:05Z",
    sourcePayload: { invoice_number: "INV-2026-03-0042", vendor_id: "VND-1192", amount: 24750.0, currency: "USD", line_items: 3 },
    destinationPayload: { INV_NO: "INV-2026-03-0042", VNDR_CD: "VND-1192", AMT: 24750.0, _error: "ERROR: Duplicate key — INV_NO already exists in GL_INVOICES" },
    errorDiagnosis: "A record with invoice number `INV-2026-03-0042` already exists in the destination ledger table `GL_INVOICES`. This is an idempotency violation — the same invoice was likely synced in a previous batch.",
    errorField: "invoice_number → INV_NO",
    validationChecks: [
      { field: "invoice_number", rule: "Unique constraint", status: "fail", message: "Duplicate detected in destination" },
      { field: "amount", rule: "Positive number", status: "pass", message: "Valid" },
      { field: "vendor_id", rule: "Exists in mapping", status: "pass", message: "Mapped to VND-1192" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:11:00Z", action: "Sync initiated", status: "info", detail: "Record queued for sync" },
      { timestamp: "2026-03-25T09:11:30Z", action: "Payload sent", status: "info", detail: "POST to ERP endpoint" },
      { timestamp: "2026-03-25T09:11:45Z", action: "ERP rejected", status: "error", detail: "409 Conflict: duplicate key" },
      { timestamp: "2026-03-25T09:12:05Z", action: "Retry failed", status: "error", detail: "Same error on retry attempt #1" },
    ],
    analystNotes: "Double-payment risk. This invoice was synced 3 hours ago in batch #4401. The retry logic should check for existing records before re-sending.",
    suggestedFix: "Add pre-sync duplicate check using invoice_number + vendor_id composite key.",
  },
  {
    id: "SYN-8490",
    recordType: "Purchase Order",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Success",
    failureReason: null,
    retryCount: 0,
    owner: "Lisa Park",
    priority: "Low",
    lastUpdated: "2026-03-25T09:10:44Z",
    sourcePayload: { po_number: "PO-2026-0155", project_id: "PRJ-0087", vendor_id: "VND-0887", total: 18500.0, line_items: 4 },
    destinationPayload: { PO_NO: "PO-2026-0155", PRJ_CD: "PRJ-0087", VNDR_CD: "VND-0887", TOT: 18500.0, LN_CT: 4 },
    errorDiagnosis: null,
    errorField: null,
    validationChecks: [
      { field: "po_number", rule: "Unique constraint", status: "pass", message: "No duplicates" },
      { field: "project_id", rule: "Exists in ERP", status: "pass", message: "Mapped" },
      { field: "vendor_id", rule: "Exists in ERP", status: "pass", message: "Mapped" },
      { field: "total", rule: "Positive number", status: "pass", message: "Valid" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:10:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T09:10:30Z", action: "Validation passed", status: "success", detail: "All checks passed" },
      { timestamp: "2026-03-25T09:10:44Z", action: "Sync completed", status: "success", detail: "Record created in ERP" },
    ],
    analystNotes: null,
    suggestedFix: null,
  },
  {
    id: "SYN-8489",
    recordType: "Project",
    sourceSystem: "ERP Financials",
    destinationSystem: "Field Operations",
    status: "Retrying",
    failureReason: "API timeout — destination unresponsive after 30s",
    retryCount: 3,
    owner: "James Rivera",
    priority: "Medium",
    lastUpdated: "2026-03-25T09:08:30Z",
    sourcePayload: { project_id: "PRJ-0092", project_name: "Highway 7 Overpass Rehabilitation", budget: 1250000, status: "Active" },
    destinationPayload: { _error: "TIMEOUT: No response within 30000ms" },
    errorDiagnosis: "The destination system failed to respond within the 30-second timeout window. This correlates with the current elevated load during morning batch processing.",
    errorField: null,
    validationChecks: [
      { field: "project_id", rule: "Valid format", status: "pass", message: "Valid" },
      { field: "project_name", rule: "Max length ≤ 50", status: "pass", message: "34 chars" },
      { field: "budget", rule: "Positive number", status: "pass", message: "Valid" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:07:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T09:07:30Z", action: "Request sent", status: "info", detail: "POST to Field Ops API" },
      { timestamp: "2026-03-25T09:08:00Z", action: "Timeout", status: "warning", detail: "No response after 30s" },
      { timestamp: "2026-03-25T09:08:15Z", action: "Retry #3 queued", status: "warning", detail: "Exponential back-off: next retry in 8 min" },
    ],
    analystNotes: "Consistent timeouts during 8:45–9:15 AM window. Correlates with morning cron jobs. Consider staggering batch submissions.",
    suggestedFix: "Implement exponential back-off and stagger morning batch over 45 min window.",
  },
  {
    id: "SYN-8488",
    recordType: "Vendor",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Failed",
    failureReason: "Vendor not mapped — no matching Tax ID in ERP",
    retryCount: 0,
    owner: "Sarah Chen",
    priority: "Critical",
    lastUpdated: "2026-03-25T09:05:11Z",
    sourcePayload: { vendor_name: "Summit Electrical Co.", tax_id: "91-7654321", vendor_type: "Subcontractor" },
    destinationPayload: { _error: "ERROR: No vendor mapping found for TAX_ID 91-7654321" },
    errorDiagnosis: "The vendor `Summit Electrical Co.` has no corresponding record in the ERP vendor master table. A mapping rule must be created before this record can sync.",
    errorField: "tax_id → VNDR_MASTER.TAX_ID",
    validationChecks: [
      { field: "vendor_name", rule: "Max length ≤ 15", status: "pass", message: "21 chars — within limit after planned extension" },
      { field: "tax_id", rule: "Exists in ERP mapping", status: "fail", message: "No mapping found" },
      { field: "vendor_type", rule: "Valid type", status: "pass", message: "Subcontractor is valid" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:05:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T09:05:05Z", action: "Mapping lookup failed", status: "error", detail: "No ERP vendor for TAX_ID 91-7654321" },
      { timestamp: "2026-03-25T09:05:11Z", action: "Sync failed", status: "error", detail: "Missing mapping — requires manual creation" },
    ],
    analystNotes: "This is the most common failure type (40% of all failures). New subcontractors are onboarded in the field system without ERP mapping.",
    suggestedFix: "Implement auto-mapping suggestions UI using fuzzy Tax ID matching.",
  },
  {
    id: "SYN-8487",
    recordType: "Invoice",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Success",
    failureReason: null,
    retryCount: 0,
    owner: "Marcus Johnson",
    priority: "Low",
    lastUpdated: "2026-03-25T09:03:45Z",
    sourcePayload: { invoice_number: "INV-2026-03-0041", vendor_id: "VND-0887", amount: 8340.0, currency: "USD" },
    destinationPayload: { INV_NO: "INV-2026-03-0041", VNDR_CD: "VND-0887", AMT: 8340.0, CUR: "USD" },
    errorDiagnosis: null,
    errorField: null,
    validationChecks: [
      { field: "invoice_number", rule: "Unique", status: "pass", message: "No duplicates" },
      { field: "vendor_id", rule: "Mapped", status: "pass", message: "Mapped" },
      { field: "amount", rule: "Positive", status: "pass", message: "Valid" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:03:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T09:03:30Z", action: "Validation passed", status: "success", detail: "All checks passed" },
      { timestamp: "2026-03-25T09:03:45Z", action: "Sync completed", status: "success", detail: "Created in GL_INVOICES" },
    ],
    analystNotes: null,
    suggestedFix: null,
  },
  {
    id: "SYN-8486",
    recordType: "Invoice",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Failed",
    failureReason: "Cost code format mismatch — expected XXXX-XXX",
    retryCount: 0,
    owner: "Lisa Park",
    priority: "Medium",
    lastUpdated: "2026-03-25T09:01:22Z",
    sourcePayload: { employee_id: "EMP-2210", project_code: "PRJ-0065", cost_code: "LABOR-100", hours: 10.0 },
    destinationPayload: { EMP_CD: "EMP-2210", PRJ_CD: "PRJ-0065", CST_CD: "LABOR-100", _error: "ERROR: CST_CD format invalid — expected XXXX-XXX" },
    errorDiagnosis: "The cost code `LABOR-100` does not match the ERP's required format `XXXX-XXX`. The source system uses a different naming convention.",
    errorField: "cost_code → CST_CD",
    validationChecks: [
      { field: "cost_code", rule: "Format XXXX-XXX", status: "fail", message: "LABOR-100 doesn't match pattern" },
      { field: "employee_id", rule: "Exists", status: "pass", message: "Valid" },
      { field: "project_code", rule: "Mapped", status: "pass", message: "Mapped" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T09:01:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T09:01:10Z", action: "Validation failed", status: "error", detail: "Cost code format mismatch" },
      { timestamp: "2026-03-25T09:01:22Z", action: "Sync rejected", status: "error", detail: "ERP returned 422" },
    ],
    analystNotes: "8% of failures stem from cost code format differences between systems. A transformation rule would fix this.",
    suggestedFix: "Create bidirectional cost code transformation rule in mapping engine.",
  },
  {
    id: "SYN-8485",
    recordType: "Project",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Success",
    failureReason: null,
    retryCount: 0,
    owner: "James Rivera",
    priority: "Low",
    lastUpdated: "2026-03-25T08:58:10Z",
    sourcePayload: { project_id: "PRJ-0091", project_name: "Metro Station B Expansion", budget: 3400000 },
    destinationPayload: { PRJ_CD: "PRJ-0091", PRJ_NM: "Metro Station B", BDGT: 3400000 },
    errorDiagnosis: null,
    errorField: null,
    validationChecks: [
      { field: "project_id", rule: "Unique", status: "pass", message: "Valid" },
      { field: "project_name", rule: "Max length", status: "pass", message: "Valid" },
      { field: "budget", rule: "Positive", status: "pass", message: "Valid" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T08:57:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T08:57:40Z", action: "Validation passed", status: "success", detail: "All checks passed" },
      { timestamp: "2026-03-25T08:58:10Z", action: "Sync completed", status: "success", detail: "Created in ERP" },
    ],
    analystNotes: null,
    suggestedFix: null,
  },
  {
    id: "SYN-8484",
    recordType: "Vendor",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Failed",
    failureReason: "Vendor not mapped — no matching Tax ID in ERP",
    retryCount: 0,
    owner: "Sarah Chen",
    priority: "Critical",
    lastUpdated: "2026-03-25T08:55:30Z",
    sourcePayload: { vendor_name: "Ironclad Foundations Inc.", tax_id: "45-9988776", vendor_type: "Subcontractor" },
    destinationPayload: { _error: "ERROR: No vendor mapping found for TAX_ID 45-9988776" },
    errorDiagnosis: "The vendor `Ironclad Foundations Inc.` has no corresponding record in the ERP vendor master. Mapping required.",
    errorField: "tax_id → VNDR_MASTER.TAX_ID",
    validationChecks: [
      { field: "tax_id", rule: "Exists in ERP", status: "fail", message: "No mapping found" },
      { field: "vendor_name", rule: "Max length", status: "pass", message: "Valid" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T08:55:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T08:55:20Z", action: "Mapping lookup failed", status: "error", detail: "No match" },
      { timestamp: "2026-03-25T08:55:30Z", action: "Sync failed", status: "error", detail: "Missing mapping" },
    ],
    analystNotes: "Same pattern as SYN-8488. New subcontractor onboarding gap.",
    suggestedFix: "Auto-mapping suggestions UI.",
  },
  {
    id: "SYN-8483",
    recordType: "Invoice",
    sourceSystem: "ERP Financials",
    destinationSystem: "Field Operations",
    status: "Pending",
    failureReason: null,
    retryCount: 0,
    owner: "Marcus Johnson",
    priority: "Medium",
    lastUpdated: "2026-03-25T08:52:18Z",
    sourcePayload: { invoice_number: "INV-2026-03-0039", vendor_id: "VND-0654", amount: 15200.0 },
    destinationPayload: {},
    errorDiagnosis: null,
    errorField: null,
    validationChecks: [
      { field: "invoice_number", rule: "Unique", status: "pass", message: "No duplicates" },
      { field: "vendor_id", rule: "Mapped", status: "pass", message: "Mapped" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T08:52:00Z", action: "Sync initiated", status: "info", detail: "Record queued" },
      { timestamp: "2026-03-25T08:52:18Z", action: "Waiting in queue", status: "info", detail: "Position #12 in batch queue" },
    ],
    analystNotes: null,
    suggestedFix: null,
  },
  {
    id: "SYN-8482",
    recordType: "Purchase Order",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Success",
    failureReason: null,
    retryCount: 0,
    owner: "Lisa Park",
    priority: "Low",
    lastUpdated: "2026-03-25T08:49:55Z",
    sourcePayload: { po_number: "PO-2026-0154", project_id: "PRJ-0091", vendor_id: "VND-1105", total: 7200.0 },
    destinationPayload: { PO_NO: "PO-2026-0154", PRJ_CD: "PRJ-0091", VNDR_CD: "VND-1105", TOT: 7200.0 },
    errorDiagnosis: null,
    errorField: null,
    validationChecks: [
      { field: "po_number", rule: "Unique", status: "pass", message: "Valid" },
      { field: "project_id", rule: "Mapped", status: "pass", message: "Mapped" },
      { field: "vendor_id", rule: "Mapped", status: "pass", message: "Mapped" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T08:49:00Z", action: "Sync initiated", status: "info", detail: "Queued" },
      { timestamp: "2026-03-25T08:49:40Z", action: "Validation passed", status: "success", detail: "All checks passed" },
      { timestamp: "2026-03-25T08:49:55Z", action: "Sync completed", status: "success", detail: "Created in ERP" },
    ],
    analystNotes: null,
    suggestedFix: null,
  },
  {
    id: "SYN-8481",
    recordType: "Vendor",
    sourceSystem: "Field Operations",
    destinationSystem: "ERP Financials",
    status: "Failed",
    failureReason: "Vendor not mapped — no matching Tax ID in ERP",
    retryCount: 0,
    owner: "Sarah Chen",
    priority: "High",
    lastUpdated: "2026-03-25T08:46:40Z",
    sourcePayload: { vendor_name: "Pacific Plumbing Partners", tax_id: "33-1122334", vendor_type: "Subcontractor" },
    destinationPayload: { _error: "ERROR: No vendor mapping found for TAX_ID 33-1122334" },
    errorDiagnosis: "Missing vendor mapping for Pacific Plumbing Partners.",
    errorField: "tax_id → VNDR_MASTER.TAX_ID",
    validationChecks: [
      { field: "tax_id", rule: "Exists in ERP", status: "fail", message: "No mapping found" },
    ],
    syncTimeline: [
      { timestamp: "2026-03-25T08:46:00Z", action: "Sync initiated", status: "info", detail: "Queued" },
      { timestamp: "2026-03-25T08:46:30Z", action: "Mapping lookup failed", status: "error", detail: "No match" },
      { timestamp: "2026-03-25T08:46:40Z", action: "Sync failed", status: "error", detail: "Missing mapping" },
    ],
    analystNotes: "Third vendor mapping failure this hour.",
    suggestedFix: "Auto-mapping suggestions UI.",
  },
];

// --------------- Product Insights ---------------
export const insights: Insight[] = [
  {
    priority: "Critical",
    title: "Vendor Not Mapped — Recurring Failure Pattern",
    description: "40% of all sync failures this week originate from unmapped vendor records. New vendors are added in the field system but lack a corresponding ERP entry.",
    recommendation: "Implement an auto-mapping suggestions UI based on Tax ID matching with one-click approval.",
    percentageImpact: "40%",
  },
  {
    priority: "High",
    title: "Morning API Timeout Spike",
    description: "Consistent spike in timeouts between 8:45–9:15 AM PST correlating with morning batch submissions.",
    recommendation: "Implement exponential back-off retry queue and stagger batch submissions over 45-minute window.",
    percentageImpact: "25%",
  },
  {
    priority: "Medium",
    title: "Cost Code Format Inconsistency",
    description: "8% of failures caused by cost code format mismatches between source (LABEL-NUM) and destination (NUM-LABEL) systems.",
    recommendation: "Create bidirectional cost code transformation rule with audit logging.",
    percentageImpact: "8%",
  },
];

// --------------- Case Study Data ---------------
export const caseStudy = {
  problem: "In large construction operations, financial and operational data must move between field management systems and accounting ERPs. These systems operate independently with different schemas, validation rules, and data formats — leading to sync failures that are difficult to detect, debug, and resolve.",
  workflow: [
    { step: 1, title: "Data Entry", description: "Field teams enter invoices, vendors, and project data in the field operations system." },
    { step: 2, title: "Sync Trigger", description: "Automated batch jobs or real-time webhooks trigger data sync to the ERP system." },
    { step: 3, title: "Validation", description: "BuildSync validates payloads against destination schema before transmission." },
    { step: 4, title: "Transmission", description: "Validated records are sent to the ERP API with idempotency safeguards." },
    { step: 5, title: "Monitoring", description: "Real-time monitoring tracks sync health, failures, and retry status." },
    { step: 6, title: "Resolution", description: "Failed records are triaged with actionable diagnosis and suggested fixes." },
  ],
  edgeCases: [
    { title: "Character Limit Overflow", description: "Source vendor names exceed ERP field length limits, causing silent truncation or rejection." },
    { title: "Duplicate Invoice Detection", description: "Same invoice submitted in multiple batches creates double-payment risk." },
    { title: "Unmapped Vendors", description: "New subcontractors onboarded in field system without ERP vendor master entry." },
    { title: "Format Mismatches", description: "Cost codes, date formats, and currency codes differ between systems." },
    { title: "API Rate Limiting", description: "Morning batch bursts exceed ERP API rate limits, causing cascading timeouts." },
    { title: "Schema Drift", description: "ERP schema updates break existing field mappings without warning." },
  ],
  metrics: [
    { label: "Failure Rate Reduction", value: "62%", description: "After implementing pre-sync validation" },
    { label: "Resolution Time", value: "14 → 4 min", description: "With actionable error diagnosis" },
    { label: "Auto-Resolution Rate", value: "35%", description: "Via automated mapping suggestions" },
    { label: "Duplicate Prevention", value: "100%", description: "With idempotency key checking" },
  ],
};
