"use client";

import { useState, useMemo } from "react";
import { type SyncRecord } from "@/lib/mock-data";
import { useLiveSync } from "./live-sync-context";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { RecordDetailPanel } from "./record-detail-panel";
import { FadeIn } from "./motion-wrappers";
import {
  Search, Filter, ExternalLink, ChevronDown, ArrowUpDown,
} from "lucide-react";

const statusStyle: Record<string, string> = {
  Success: "bg-emerald-100 text-emerald-700 border-emerald-200/60",
  Failed: "bg-red-100 text-red-700 border-red-200/60",
  Pending: "bg-amber-100 text-amber-700 border-amber-200/60",
  Retrying: "bg-blue-100 text-blue-700 border-blue-200/60",
};

const priorityStyle: Record<string, string> = {
  Critical: "bg-red-100 text-red-700 border-red-200/60",
  High: "bg-orange-100 text-orange-700 border-orange-200/60",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200/60",
  Low: "bg-slate-100 text-slate-500 border-slate-200/60",
};

function formatTimestamp(ts: string): string {
  return new Date(ts).toLocaleString("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: true,
  });
}

export function SyncTable() {
  const { records: syncRecords } = useLiveSync();
  const [selected, setSelected] = useState<SyncRecord | null>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<"lastUpdated" | "priority">("lastUpdated");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = useMemo(() => {
    let data = [...syncRecords];
    if (search) {
      const s = search.toLowerCase();
      data = data.filter(
        (r) =>
          r.id.toLowerCase().includes(s) ||
          r.recordType.toLowerCase().includes(s) ||
          r.owner.toLowerCase().includes(s) ||
          (r.failureReason && r.failureReason.toLowerCase().includes(s))
      );
    }
    if (statusFilter !== "all") data = data.filter((r) => r.status === statusFilter);
    if (typeFilter !== "all") data = data.filter((r) => r.recordType === typeFilter);

    const priorityOrder: Record<string, number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };
    data.sort((a, b) => {
      if (sortKey === "priority") {
        const diff = (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3);
        return sortDir === "asc" ? diff : -diff;
      }
      const diff = new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime();
      return sortDir === "asc" ? diff : -diff;
    });
    return data;
  }, [syncRecords, search, statusFilter, typeFilter, sortKey, sortDir]);

  const toggleSort = (key: "lastUpdated" | "priority") => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const handleRowClick = (r: SyncRecord) => { setSelected(r); setOpen(true); };

  return (
    <FadeIn delay={0.2}>
      {/* Toolbar */}
      <div className="mb-3 sm:mb-4 flex flex-col gap-2 sm:gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search records, owners, errors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-white/80 border-slate-200/70 rounded-xl shadow-sm text-sm h-9 sm:h-10"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
            <Filter className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Filters:</span>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-8 sm:h-9 rounded-lg border border-slate-200/70 bg-white/80 px-2 sm:px-3 text-[11px] sm:text-xs text-slate-700 shadow-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="all">All Status</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
            <option value="Pending">Pending</option>
            <option value="Retrying">Retrying</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-8 sm:h-9 rounded-lg border border-slate-200/70 bg-white/80 px-2 sm:px-3 text-[11px] sm:text-xs text-slate-700 shadow-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="all">All Types</option>
            <option value="Invoice">Invoice</option>
            <option value="Vendor">Vendor</option>
            <option value="Project">Project</option>
            <option value="Purchase Order">Purchase Order</option>
          </select>
        </div>
      </div>

      {/* Micro-copy */}
      <div className="mb-2 sm:mb-3 flex items-center justify-between text-[11px] sm:text-xs text-slate-500">
        <span>Last synced 2 mins ago · {filtered.length} records</span>
        <span className="text-red-500 font-medium">3 issues require attention</span>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/80 shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-200/50 bg-slate-100/50 hover:bg-slate-100/50">
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 pl-4 sm:pl-5">Record ID</TableHead>
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3">Type</TableHead>
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 hidden md:table-cell">Source → Dest</TableHead>
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3">Status</TableHead>
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 min-w-[180px] hidden sm:table-cell">Failure Reason</TableHead>
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 hidden lg:table-cell">Retries</TableHead>
                <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 hidden lg:table-cell">Owner</TableHead>
                <TableHead
                  className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 cursor-pointer select-none hidden sm:table-cell"
                  onClick={() => toggleSort("priority")}
                >
                  <span className="flex items-center gap-1">Priority <ArrowUpDown className="h-3 w-3" /></span>
                </TableHead>
                <TableHead
                  className="text-[11px] font-bold uppercase tracking-widest text-slate-500 py-3 pr-4 sm:pr-5 cursor-pointer select-none"
                  onClick={() => toggleSort("lastUpdated")}
                >
                  <span className="flex items-center gap-1">Updated <ArrowUpDown className="h-3 w-3" /></span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((record, i) => (
                <TableRow
                  key={record.id}
                  className={`group cursor-pointer border-slate-200/40 transition-colors duration-150 hover:bg-indigo-50/40 ${i % 2 === 1 ? "bg-slate-50/30" : ""}`}
                  onClick={() => handleRowClick(record)}
                >
                  <TableCell className="pl-4 sm:pl-5 py-2.5 sm:py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[12px] sm:text-[13px] font-semibold text-slate-800">{record.id}</span>
                      <ExternalLink className="h-3 w-3 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100 hidden sm:block" />
                    </div>
                  </TableCell>
                  <TableCell className="py-2.5 sm:py-3">
                    <span className="inline-flex rounded-md border border-slate-200/60 bg-slate-100/50 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      {record.recordType}
                    </span>
                  </TableCell>
                  <TableCell className="py-2.5 sm:py-3 text-[12px] sm:text-[13px] text-slate-500 whitespace-nowrap hidden md:table-cell">
                    {record.sourceSystem.split(" ")[0]} → {record.destinationSystem.split(" ")[0]}
                  </TableCell>
                  <TableCell className="py-2.5 sm:py-3">
                    <Badge variant="outline" className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest ${statusStyle[record.status]}`}>
                      {record.status === "Retrying" && <span className="mr-1 sm:mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500 inline-block" />}
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-2.5 sm:py-3 max-w-[200px] hidden sm:table-cell">
                    {record.failureReason ? (
                      <span className="block truncate text-[11px] sm:text-[12px] text-slate-500">{record.failureReason}</span>
                    ) : (
                      <span className="text-[12px] text-slate-300">—</span>
                    )}
                  </TableCell>
                  <TableCell className="py-2.5 sm:py-3 text-center hidden lg:table-cell">
                    <span className={`font-mono text-[12px] ${record.retryCount > 0 ? "text-amber-600 font-semibold" : "text-slate-400"}`}>
                      {record.retryCount}
                    </span>
                  </TableCell>
                  <TableCell className="py-2.5 sm:py-3 text-[12px] text-slate-600 whitespace-nowrap hidden lg:table-cell">{record.owner}</TableCell>
                  <TableCell className="py-2.5 sm:py-3 hidden sm:table-cell">
                    <Badge variant="outline" className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest ${priorityStyle[record.priority]}`}>
                      {record.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-4 sm:pr-5 py-2.5 sm:py-3 font-mono text-[10px] sm:text-[11px] text-slate-400 whitespace-nowrap">
                    {formatTimestamp(record.lastUpdated)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <RecordDetailPanel record={selected} open={open} onOpenChange={setOpen} />
    </FadeIn>
  );
}
