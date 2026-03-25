"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Shield, Repeat, Clock, Database, Activity,
  CheckCircle2, AlertTriangle, TrendingUp, BarChart3, ChevronRight, GitBranch,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

function DashboardPreview() {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-3 sm:space-y-4">
      {/* Mini header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-indigo-400" />
          <span className="text-xs font-semibold text-slate-600">Live Sync Monitor</span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">Last updated: 2 min ago</span>
      </div>
      {/* Mini metrics */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { label: "Success", value: "96.4%", color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Failed", value: "142", color: "text-red-500", bg: "bg-red-50" },
          { label: "Pending", value: "310", color: "text-amber-600", bg: "bg-amber-50" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-xl p-2.5 sm:p-3 text-center`}>
            <p className={`text-base sm:text-lg font-bold ${color}`}>{value}</p>
            <p className="text-[9px] sm:text-[10px] font-medium text-slate-500">{label}</p>
          </div>
        ))}
      </div>
      {/* Mini table rows */}
      <div className="space-y-1.5 sm:space-y-2">
        {[
          { id: "SYN-8492", type: "Vendor", status: "Failed", color: "bg-red-100 text-red-700" },
          { id: "SYN-8491", type: "Invoice", status: "Failed", color: "bg-red-100 text-red-700" },
          { id: "SYN-8490", type: "PO", status: "Success", color: "bg-emerald-100 text-emerald-700" },
          { id: "SYN-8489", type: "Project", status: "Retrying", color: "bg-blue-100 text-blue-700" },
        ].map((row) => (
          <div key={row.id} className="flex items-center justify-between rounded-lg bg-white/50 border border-slate-200/50 px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-slate-700">{row.id}</span>
              <span className="text-[9px] sm:text-[10px] text-slate-400">{row.type}</span>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-[8px] sm:text-[9px] font-bold uppercase ${row.color}`}>{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* ========== Nav ========== */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200/70 bg-slate-50/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 ring-1 ring-indigo-200/60">
              <GitBranch className="h-4.5 w-4.5 text-indigo-600" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-800">BuildSync</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button size="sm" className="bg-slate-800 text-white hover:bg-slate-700 shadow-sm text-xs sm:text-sm">
                <Activity className="mr-1.5 h-3.5 w-3.5" /> <span className="hidden xs:inline">View </span>Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ========== Hero ========== */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
            {/* Left — Text */}
            <div>
              <FadeIn>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium text-indigo-700">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                  </span>
                  Construction Workflow Reliability Platform
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-800 sm:text-4xl lg:text-5xl xl:text-[3.5rem]">
                  BuildSync — Construction Workflow{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    Reliability Platform
                  </span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-500 sm:text-base sm:leading-relaxed">
                  Monitor, debug, and improve how construction data flows between field systems and
                  accounting platforms. Identify sync failures, uncover edge cases, and improve
                  reliability across workflows.
                </p>
              </FadeIn>
              <FadeIn delay={0.25}>
                <p className="mt-3 max-w-lg text-sm text-slate-400">
                  A product analytics case study by Amanda — designed for product, operations, and engineering teams working with construction
                  tools where invoices, vendors, and project data must sync accurately between systems.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link href="/dashboard" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full sm:w-auto bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 px-6 py-5 text-[14px] sm:text-[15px] font-semibold">
                      View Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/dashboard?tab=case-study" className="w-full sm:w-auto">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-slate-300 text-slate-600 hover:bg-slate-100 px-6 py-5 text-[14px] sm:text-[15px]">
                      Explore Case Study <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            </div>
            {/* Right — Dashboard Preview */}
            <FadeIn delay={0.35}>
              <DashboardPreview />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ========== Features ========== */}
      <section className="border-t border-slate-200/60 bg-slate-100/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-2">Product Analyst Mindset</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">Built for Failure Prevention</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500">Every integration has edge cases. BuildSync surfaces them before they cascade into accounting errors.</p>
          </FadeIn>

          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Shield, color: "indigo", title: "Identify Edge Cases", desc: "Catching character limits, format mismatches, and missing mappings before they hit the ledger." },
              { icon: Repeat, color: "blue", title: "Ensure Idempotency", desc: "Preventing duplicate invoice syncs and double-payments with composite key fingerprinting." },
              { icon: Clock, color: "amber", title: "Reduce Resolution Time", desc: "Translating raw API errors into actionable, human-readable triage steps for operators." },
              { icon: BarChart3, color: "violet", title: "Failure Analytics", desc: "Identify failure patterns, top categories, and severity trends across all sync workflows." },
              { icon: TrendingUp, color: "teal", title: "Product Recommendations", desc: "Data-driven suggestions for validation rules, mapping improvements, and retry strategies." },
              { icon: Database, color: "orange", title: "Schema-Aware Mapping", desc: "Side-by-side source-to-destination payload inspection with field-level error highlighting." },
            ].map(({ icon: Icon, color, title, desc }, i) => {
              const colors: Record<string, { bg: string; text: string; ring: string }> = {
                indigo: { bg: "bg-indigo-100", text: "text-indigo-600", ring: "ring-indigo-200/60" },
                blue: { bg: "bg-blue-100", text: "text-blue-600", ring: "ring-blue-200/60" },
                amber: { bg: "bg-amber-100", text: "text-amber-600", ring: "ring-amber-200/60" },
                violet: { bg: "bg-violet-100", text: "text-violet-600", ring: "ring-violet-200/60" },
                teal: { bg: "bg-teal-100", text: "text-teal-600", ring: "ring-teal-200/60" },
                orange: { bg: "bg-orange-100", text: "text-orange-600", ring: "ring-orange-200/60" },
              };
              const c = colors[color];
              return (
                <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
                  <motion.div whileHover={{ y: -4 }} className="h-full rounded-2xl border border-slate-200/70 bg-white/80 p-6 sm:p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                    <div className={`mb-4 sm:mb-5 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl ${c.bg} ring-1 ${c.ring}`}>
                      <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${c.text}`} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-800">{title}</h3>
                    <p className="mt-2 text-[13px] sm:text-[14px] leading-relaxed text-slate-500">{desc}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== Footer ========== */}
      <footer className="border-t border-slate-200/60 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <GitBranch className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-medium text-slate-500">BuildSync</span>
            <span className="text-slate-300">·</span>
            <span>Portfolio Showcase</span>
          </div>
          <p className="text-xs text-slate-400">Designed by Amanda</p>
        </div>
      </footer>
    </div>
  );
}
