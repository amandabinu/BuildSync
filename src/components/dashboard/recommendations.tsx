"use client";

import { recommendations } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StaggerContainer, StaggerItem, HoverLift } from "./motion-wrappers";
import { Shield, GitBranch, RefreshCw, Sparkles, User } from "lucide-react";

const categoryIcon: Record<string, React.ElementType> = {
  Validation: Shield,
  Mapping: GitBranch,
  Retry: RefreshCw,
  UX: Sparkles,
};

const impactStyle: Record<string, string> = {
  Critical: "bg-red-100 text-red-700 border-red-200/60",
  High: "bg-orange-100 text-orange-700 border-orange-200/60",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200/60",
  Low: "bg-slate-100 text-slate-500 border-slate-200/60",
};

const categoryStyle: Record<string, { bg: string; text: string }> = {
  Validation: { bg: "bg-blue-100", text: "text-blue-600" },
  Mapping: { bg: "bg-violet-100", text: "text-violet-600" },
  Retry: { bg: "bg-amber-100", text: "text-amber-600" },
  UX: { bg: "bg-emerald-100", text: "text-emerald-600" },
};

export function RecommendationsSection() {
  return (
    <StaggerContainer className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2" staggerDelay={0.1}>
      {recommendations.map((rec, i) => {
        const Icon = categoryIcon[rec.category] || Sparkles;
        const catStyle = categoryStyle[rec.category] || categoryStyle.UX;

        return (
          <StaggerItem key={i}>
            <HoverLift>
              <div className="h-full rounded-2xl border border-slate-200/70 bg-white/80 p-5 sm:p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl ${catStyle.bg}`}>
                    <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${catStyle.text}`} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-[10px] font-bold uppercase tracking-widest ${impactStyle[rec.impact]}`}>
                      {rec.impact}
                    </Badge>
                  </div>
                </div>
                <h4 className="text-[14px] sm:text-[15px] font-bold text-slate-800 mb-2">{rec.title}</h4>
                <p className="text-[12px] sm:text-[13px] leading-relaxed text-slate-500 mb-3 sm:mb-4">{rec.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-200/50">
                  <span className="inline-flex items-center gap-1 rounded-md border border-slate-200/60 bg-slate-100/50 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {rec.category}
                  </span>
                  {rec.owner && (
                    <span className="flex items-center gap-1 text-[10px] sm:text-[11px] text-slate-400">
                      <User className="h-3 w-3" /> {rec.owner}
                    </span>
                  )}
                </div>
              </div>
            </HoverLift>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
