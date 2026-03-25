"use client";

import { type SyncRecord } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle, ArrowRight, RefreshCw, Pencil, ArrowUpRight,
  FileCode2, X, CheckCircle2, XCircle, AlertCircle, Clock, MessageSquare, Lightbulb,
  ChevronRight,
} from "lucide-react";

interface Props {
  record: SyncRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusDot: Record<string, string> = {
  success: "bg-emerald-500",
  error: "bg-red-500",
  info: "bg-blue-500",
  warning: "bg-amber-500",
};

const checkIcon: Record<string, React.ReactNode> = {
  pass: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
  fail: <XCircle className="h-4 w-4 text-red-500" />,
  warn: <AlertCircle className="h-4 w-4 text-amber-500" />,
};

function JsonBlock({ title, data, isError }: { title: string; data: Record<string, unknown>; isError?: boolean }) {
  return (
    <div className="flex-1 min-w-0">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">{title}</p>
      <div className={`overflow-auto rounded-xl border p-3 sm:p-4 font-mono text-[11px] sm:text-[12px] leading-[1.8] ${
        isError ? "border-red-200/60 bg-red-50/50" : "border-slate-200/60 bg-slate-50/50"
      }`}>
        <div className="text-gray-400">{"{"}</div>
        {Object.entries(data).map(([key, value], i, arr) => {
          const isErr = key === "_error";
          const sv = typeof value === "string" ? `"${value}"` : String(value);
          const comma = i < arr.length - 1 ? "," : "";
          return (
            <div key={key} className="flex gap-0 pl-4">
              <span className={isErr ? "text-red-500" : "text-emerald-600"}>&quot;{key}&quot;</span>
              <span className="text-gray-400">:&nbsp;</span>
              <span className={`break-all ${isErr ? "text-red-600 font-semibold" : "text-gray-700"}`}>
                {sv}<span className="text-gray-400">{comma}</span>
              </span>
            </div>
          );
        })}
        <div className="text-gray-400">{"}"}</div>
      </div>
    </div>
  );
}

export function RecordDetailPanel({ record, open, onOpenChange }: Props) {
  if (!record) return null;
  const hasError = record.status === "Failed" || record.status === "Retrying";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="w-full overflow-y-auto border-l border-slate-200/70 bg-slate-50 sm:max-w-lg lg:max-w-2xl [&>button]:hidden"
        side="right"
        showCloseButton={false}
      >
        {/* Header */}
        <SheetHeader className="pr-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SheetTitle className="font-mono text-lg font-bold text-gray-900">{record.id}</SheetTitle>
              <Badge variant="outline" className={`text-[10px] font-bold uppercase tracking-widest ${
                record.status === "Failed" ? "bg-red-50 text-red-700 border-red-200"
                : record.status === "Retrying" ? "bg-blue-50 text-blue-700 border-blue-200"
                : record.status === "Pending" ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
              }`}>{record.status}</Badge>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-900" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <SheetDescription className="text-[13px] text-gray-500">
            {record.recordType} · {record.sourceSystem} → {record.destinationSystem} · {record.owner}
          </SheetDescription>
        </SheetHeader>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="mt-5">
          <div className="overflow-x-auto -mx-2 px-2">
            <TabsList className="bg-slate-200/50 border border-slate-200/70 rounded-xl p-1 h-auto inline-flex w-auto min-w-max">
              {["overview", "mapping", "validation", "timeline", "notes"].map((t) => (
                <TabsTrigger key={t} value={t} className="rounded-lg px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-[12px] font-medium capitalize data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-800 text-slate-500 whitespace-nowrap">
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* ===== Overview ===== */}
          <TabsContent value="overview" className="mt-4 space-y-5">
            {record.errorDiagnosis && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-red-200 bg-red-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-[13px] font-bold text-red-700">
                  <AlertTriangle className="h-4 w-4" /> Error Diagnosis
                </div>
                <p className="text-[13px] leading-relaxed text-gray-700">{record.errorDiagnosis}</p>
                {record.errorField && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-mono font-semibold text-gray-600">
                    <FileCode2 className="h-3 w-3 text-gray-400" /> {record.errorField}
                  </div>
                )}
              </motion.div>
            )}

            {record.suggestedFix && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-[13px] font-bold text-emerald-700">
                  <Lightbulb className="h-4 w-4" /> Suggested Fix
                </div>
                <p className="text-[13px] leading-relaxed text-gray-700">{record.suggestedFix}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Record Type", value: record.recordType },
                { label: "Priority", value: record.priority },
                { label: "Owner", value: record.owner },
                { label: "Retry Count", value: String(record.retryCount) },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">{label}</p>
                  <p className="mt-1 text-[13px] font-medium text-gray-900">{value}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* ===== Mapping ===== */}
          <TabsContent value="mapping" className="mt-4 space-y-4">
            <div className="flex flex-col gap-3 lg:flex-row">
              <JsonBlock title="Source Payload" data={record.sourcePayload} />
              <div className="flex items-center justify-center py-1 lg:flex-col">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-gray-50">
                  <ArrowRight className="h-4 w-4 text-gray-400 rotate-90 lg:rotate-0" />
                </div>
              </div>
              <JsonBlock title="Destination Payload" data={record.destinationPayload} isError={hasError} />
            </div>
          </TabsContent>

          {/* ===== Validation ===== */}
          <TabsContent value="validation" className="mt-4 space-y-3">
            {record.validationChecks.map((check, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className={`flex items-start gap-3 rounded-xl border p-4 ${
                  check.status === "fail" ? "border-red-200 bg-red-50/50" : check.status === "warn" ? "border-amber-200 bg-amber-50/50" : "border-gray-200 bg-gray-50/50"
                }`}
              >
                {checkIcon[check.status]}
                <div>
                  <p className="text-[13px] font-semibold text-gray-900">{check.field} <span className="font-normal text-gray-400">— {check.rule}</span></p>
                  <p className="text-[12px] text-gray-500">{check.message}</p>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          {/* ===== Timeline ===== */}
          <TabsContent value="timeline" className="mt-4">
            <div className="relative pl-6">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gray-200" />
              {record.syncTimeline.map((event, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="relative mb-4 last:mb-0"
                >
                  <div className={`absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${statusDot[event.status]}`} />
                  <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-semibold text-gray-900">{event.action}</p>
                      <span className="font-mono text-[10px] text-gray-400">
                        {new Date(event.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-gray-500">{event.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* ===== Notes ===== */}
          <TabsContent value="notes" className="mt-4 space-y-4">
            {record.analystNotes ? (
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-[13px] font-bold text-blue-700">
                  <MessageSquare className="h-4 w-4" /> Analyst Notes
                </div>
                <p className="text-[13px] leading-relaxed text-gray-700">{record.analystNotes}</p>
              </div>
            ) : (
              <p className="text-[13px] text-gray-400 italic">No analyst notes for this record.</p>
            )}
          </TabsContent>
        </Tabs>

        {/* Sticky Actions */}
        {hasError && (
          <div className="sticky bottom-0 left-0 right-0 border-t border-gray-200 bg-white/95 p-4 mt-6 backdrop-blur-sm">
            <div className="flex flex-wrap gap-2">
              <Button size="sm" className="bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm">
                <RefreshCw className="mr-2 h-3.5 w-3.5" /> Force Retry
              </Button>
              <Button size="sm" variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50">
                <Pencil className="mr-2 h-3.5 w-3.5" /> Edit Mapping
              </Button>
              <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                <ArrowUpRight className="mr-2 h-3.5 w-3.5" /> Escalate
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
