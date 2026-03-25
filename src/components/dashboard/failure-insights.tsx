"use client";

import { failureCategories } from "@/lib/mock-data";
import { FadeIn, StaggerContainer, StaggerItem } from "./motion-wrappers";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const priorityStyle: Record<string, string> = {
  Critical: "bg-red-100 text-red-700 border-red-200/60",
  High: "bg-orange-100 text-orange-700 border-orange-200/60",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200/60",
  Low: "bg-slate-100 text-slate-500 border-slate-200/60",
};

export function FailureInsights() {
  const total = failureCategories.reduce((s, c) => s + c.count, 0);

  return (
    <FadeIn delay={0.1}>
      <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Chart */}
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 sm:p-6 shadow-sm">
          <h3 className="text-sm sm:text-base font-bold text-slate-800 mb-1">Failure Distribution</h3>
          <p className="text-[12px] sm:text-[13px] text-slate-500 mb-4 sm:mb-6">{total} total failures across {failureCategories.length} categories</p>
          <div className="h-[220px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={failureCategories} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="category" width={140} tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "white", border: "1px solid #e5e7eb", borderRadius: "12px", fontSize: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
                  formatter={(value: unknown) => [`${value} failures`, "Count"]}
                />
                <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={20}>
                  {failureCategories.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* List */}
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 sm:p-6 shadow-sm">
          <h3 className="text-sm sm:text-base font-bold text-slate-800 mb-1">Top Failure Categories</h3>
          <p className="text-[12px] sm:text-[13px] text-slate-500 mb-3 sm:mb-4">Ranked by count and severity</p>
          <StaggerContainer className="space-y-2 sm:space-y-3" staggerDelay={0.06}>
            {failureCategories.map((cat) => (
              <StaggerItem key={cat.category}>
                <div className={`flex items-center justify-between rounded-xl border p-3 sm:p-3.5 transition-colors hover:bg-slate-50 ${
                  cat.severity === "Critical" ? "border-red-200/60 bg-red-50/30" : "border-slate-200/60"
                }`}>
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${cat.color}15` }}>
                      <AlertTriangle className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: cat.color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] sm:text-[13px] font-semibold text-slate-800 truncate">{cat.category}</p>
                      <p className="text-[10px] sm:text-[11px] text-slate-500">{cat.count} failures · {cat.percentage}%</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest shrink-0 ml-2 ${priorityStyle[cat.severity]}`}>
                    {cat.severity}
                  </Badge>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </FadeIn>
  );
}
