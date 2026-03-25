"use client";

import { StaggerContainer, StaggerItem, HoverLift } from "./motion-wrappers";
import { useLiveSync } from "./live-sync-context";
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from "lucide-react";
import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ComputedMetric {
  title: string;
  value: string;
  change: string;
  changeDirection: "up" | "down" | "neutral";
  iconKey: string;
}

const iconMap: Record<string, React.ElementType> = {
  database: Database,
  "check-circle": CheckCircle2,
  "alert-triangle": AlertTriangle,
  clock: Clock,
  "trending-up": TrendingUp,
};

const accentMap: Record<string, { bg: string; icon: string; border: string }> = {
  database: { bg: "bg-indigo-100", icon: "text-indigo-600", border: "border-indigo-200/60" },
  "check-circle": { bg: "bg-emerald-100", icon: "text-emerald-600", border: "border-emerald-200/60" },
  "alert-triangle": { bg: "bg-red-100", icon: "text-red-500", border: "border-red-200/60" },
  clock: { bg: "bg-amber-100", icon: "text-amber-600", border: "border-amber-200/60" },
  "trending-up": { bg: "bg-violet-100", icon: "text-violet-600", border: "border-violet-200/60" },
};

function AnimatedNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={value}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="inline-block"
      >
        {value}{suffix}
      </motion.span>
    </AnimatePresence>
  );
}

export function MetricsGrid() {
  const { totalProcessed, successCount, failedCount, pendingCount, successRate } = useLiveSync();

  const metrics: ComputedMetric[] = useMemo(() => [
    { title: "Total Records", value: totalProcessed.toLocaleString(), change: `Live · ${totalProcessed} synced`, changeDirection: "up" as const, iconKey: "database" },
    { title: "Successful Syncs", value: successCount.toLocaleString(), change: `${successCount} of ${totalProcessed} records`, changeDirection: "up" as const, iconKey: "check-circle" },
    { title: "Failed Syncs", value: failedCount.toLocaleString(), change: failedCount > 0 ? `${failedCount} need attention` : "All clear", changeDirection: failedCount > 0 ? "down" as const : "up" as const, iconKey: "alert-triangle" },
    { title: "Pending / Retrying", value: pendingCount.toLocaleString(), change: `${pendingCount} in queue`, changeDirection: "neutral" as const, iconKey: "clock" },
    { title: "Success Rate", value: successRate.toFixed(1), change: successRate >= 95 ? "Healthy" : `${failedCount} failures impacting`, changeDirection: successRate >= 95 ? "up" as const : "down" as const, iconKey: "trending-up" },
  ], [totalProcessed, successCount, failedCount, pendingCount, successRate]);

  return (
    <StaggerContainer className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" staggerDelay={0.08}>
      {metrics.map((metric) => {
        const Icon = iconMap[metric.iconKey] || Database;
        const accent = accentMap[metric.iconKey] || accentMap.database;
        const isFailure = metric.iconKey === "alert-triangle";
        const isRate = metric.iconKey === "trending-up";

        return (
          <StaggerItem key={metric.title}>
            <HoverLift>
              <div className={`relative overflow-hidden rounded-2xl border ${accent.border} bg-white/80 p-4 sm:p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg`}>
                {/* Subtle live indicator */}
                <div className="absolute top-3 right-3 sm:hidden">
                  <span className="flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-40" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  </span>
                </div>
                <div className="flex items-start justify-between">
                  <div className="space-y-1.5 sm:space-y-2 min-w-0">
                    <p className="text-[11px] sm:text-[13px] font-medium text-slate-500 truncate">{metric.title}</p>
                    <p className={`text-xl sm:text-2xl font-bold tracking-tight tabular-nums ${isFailure ? "text-red-600" : "text-slate-800"}`}>
                      <AnimatedNumber value={metric.value} suffix={isRate ? "%" : ""} />
                    </p>
                  </div>
                  <div className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${accent.bg}`}>
                    <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${accent.icon}`} />
                  </div>
                </div>
                <div className="mt-2 sm:mt-3 flex items-center gap-1.5 text-[10px] sm:text-xs">
                  {metric.changeDirection === "up" ? (
                    <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-emerald-500" />
                  ) : metric.changeDirection === "down" ? (
                    <ArrowDownRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-red-500" />
                  ) : (
                    <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-400" />
                  )}
                  <span className="text-slate-500 truncate">{metric.change}</span>
                </div>
              </div>
            </HoverLift>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
