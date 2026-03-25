"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { GitBranch, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetricsGrid } from "@/components/dashboard/metrics-grid";
import { SyncTable } from "@/components/dashboard/sync-table";
import { FailureInsights } from "@/components/dashboard/failure-insights";
import { RecommendationsSection } from "@/components/dashboard/recommendations";
import { CaseStudySection } from "@/components/dashboard/case-study";
import { FadeIn } from "@/components/dashboard/motion-wrappers";
import { LiveSyncProvider } from "@/components/dashboard/live-sync-context";
import { Suspense } from "react";

function DashboardContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "records";

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Nav */}
      <nav className="sticky top-0 z-40 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 ring-1 ring-indigo-200/60 transition-all group-hover:ring-indigo-300">
                <GitBranch className="h-4 w-4 text-indigo-600" />
              </div>
              <span className="text-base font-bold tracking-tight text-slate-800">BuildSync</span>
            </Link>
            <div className="hidden h-4 w-px bg-slate-300/50 sm:block" />
            <span className="hidden text-[13px] font-medium text-slate-400 sm:block">Dashboard</span>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-800 text-xs sm:text-sm">
              <ArrowLeft className="mr-1 sm:mr-1.5 h-3.5 w-3.5" /> Home
            </Button>
          </Link>
        </div>
      </nav>

      {/* Main */}
      <main className="flex-1">
        <LiveSyncProvider>
        <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 sm:py-6">
          <FadeIn>
            <div className="mb-4 sm:mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-800">Sync Overview</h1>
              <p className="mt-0.5 text-[12px] sm:text-[13px] text-slate-500">Monitor sync health, investigate failures, and improve reliability</p>
            </div>
          </FadeIn>

          <div className="mb-4 sm:mb-6">
            <MetricsGrid />
          </div>

          <Tabs defaultValue={defaultTab}>
            <div className="overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0">
              <TabsList className="bg-slate-200/50 border border-slate-200/70 rounded-xl p-1 h-auto mb-4 sm:mb-6 inline-flex w-auto min-w-max">
                {[
                  { value: "records", label: "Sync Records" },
                  { value: "insights", label: "Failure Insights" },
                  { value: "recommendations", label: "Recommendations" },
                  { value: "case-study", label: "Case Study" },
                ].map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[13px] font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-800 text-slate-500 hover:text-slate-700 transition-all whitespace-nowrap"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value="records"><SyncTable /></TabsContent>
            <TabsContent value="insights"><FailureInsights /></TabsContent>
            <TabsContent value="recommendations"><RecommendationsSection /></TabsContent>
            <TabsContent value="case-study"><CaseStudySection /></TabsContent>
          </Tabs>
        </div>
        </LiveSyncProvider>
      </main>

      <footer className="border-t border-slate-200/60 mt-auto">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6">
          <p className="text-xs text-slate-400">BuildSync — Construction Workflow Reliability Platform</p>
          <p className="text-xs text-slate-400 hidden sm:block">Designed by Amanda · Portfolio Showcase</p>
        </div>
      </footer>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense>
      <DashboardContent />
    </Suspense>
  );
}
