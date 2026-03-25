"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { syncRecords as baseRecords, type SyncRecord, type SyncStatus, type RecordType, type Priority } from "@/lib/mock-data";

interface LiveSyncContextValue {
  records: SyncRecord[];
  totalProcessed: number;
  successCount: number;
  failedCount: number;
  pendingCount: number;
  successRate: number;
}

const LiveSyncContext = createContext<LiveSyncContextValue | null>(null);

const templates: { recordType: RecordType; source: string; dest: string; owner: string; priority: Priority }[] = [
  { recordType: "Invoice", source: "Field Operations", dest: "ERP Financials", owner: "Marcus Johnson", priority: "Low" },
  { recordType: "Vendor", source: "Field Operations", dest: "ERP Financials", owner: "Sarah Chen", priority: "Medium" },
  { recordType: "Purchase Order", source: "Field Operations", dest: "ERP Financials", owner: "Lisa Park", priority: "Low" },
  { recordType: "Project", source: "ERP Financials", dest: "Field Operations", owner: "James Rivera", priority: "Medium" },
  { recordType: "Invoice", source: "Field Operations", dest: "ERP Financials", owner: "Lisa Park", priority: "Low" },
  { recordType: "Vendor", source: "Field Operations", dest: "ERP Financials", owner: "Sarah Chen", priority: "High" },
];

const statusWeights: SyncStatus[] = ["Success", "Success", "Success", "Success", "Failed", "Pending"];

function makeRecord(seq: number): SyncRecord {
  const t = templates[seq % templates.length];
  const status = statusWeights[Math.floor(Math.random() * statusWeights.length)];
  const now = new Date().toISOString();
  return {
    id: `SYN-${8493 + seq}`,
    recordType: t.recordType,
    sourceSystem: t.source,
    destinationSystem: t.dest,
    status,
    failureReason: status === "Failed" ? "Vendor not mapped — no matching Tax ID in ERP" : null,
    retryCount: 0,
    owner: t.owner,
    priority: status === "Failed" ? "High" : t.priority,
    lastUpdated: now,
    sourcePayload: { auto: true, seq },
    destinationPayload: status === "Failed" ? { _error: "Mapping not found" } : { synced: true },
    errorDiagnosis: status === "Failed" ? "Automated sync detected an unmapped record." : null,
    errorField: null,
    validationChecks: [{ field: "record_id", rule: "Unique", status: status === "Failed" ? "fail" as const : "pass" as const, message: status === "Failed" ? "Mapping missing" : "Valid" }],
    syncTimeline: [
      { timestamp: now, action: "Sync initiated", status: "info" as const, detail: "Queued" },
      { timestamp: now, action: status === "Success" ? "Completed" : "Failed", status: status === "Success" ? "success" as const : "error" as const, detail: status === "Success" ? "Created" : "Error" },
    ],
    analystNotes: null,
    suggestedFix: status === "Failed" ? "Review mapping rules" : null,
  };
}

export function LiveSyncProvider({ children }: { children: ReactNode }) {
  const [live, setLive] = useState<SyncRecord[]>([]);

  useEffect(() => {
    const iv = setInterval(() => {
      setLive((prev) => {
        const count = Math.random() > 0.5 ? 2 : 1;
        const next = prev.length;
        const recs = Array.from({ length: count }, (_, i) => makeRecord(next + i));
        return [...recs, ...prev].slice(0, 30);
      });
    }, 4000);
    return () => clearInterval(iv);
  }, []);

  const all = [...live, ...baseRecords];
  const sc = all.filter((r) => r.status === "Success").length;
  const fc = all.filter((r) => r.status === "Failed").length;
  const pc = all.filter((r) => r.status === "Pending" || r.status === "Retrying").length;
  const rate = all.length > 0 ? Math.min(99.9, Math.max(80, (sc / all.length) * 100)) : 0;

  return (
    <LiveSyncContext.Provider value={{ records: all, totalProcessed: all.length, successCount: sc, failedCount: fc, pendingCount: pc, successRate: rate }}>
      {children}
    </LiveSyncContext.Provider>
  );
}

export function useLiveSync() {
  const ctx = useContext(LiveSyncContext);
  if (!ctx) throw new Error("useLiveSync must be used within LiveSyncProvider");
  return ctx;
}
