"use client";

import { caseStudy } from "@/lib/mock-data";
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "./motion-wrappers";
import {
  AlertTriangle, Workflow, Search, Lightbulb, TrendingUp, CheckCircle2,
  FileText, ArrowRight, Shield, Repeat, Clock, Zap, GitBranch, Database,
} from "lucide-react";

const sectionIcons: Record<string, React.ElementType> = {
  "Problem Statement": AlertTriangle,
  "Workflow Overview": Workflow,
  "Key Edge Cases": Search,
  "Investigation Approach": Lightbulb,
  "Proposed Solutions": Zap,
  "Success Metrics": TrendingUp,
};

const workflowIcons = [FileText, ArrowRight, Shield, Zap, Database, CheckCircle2];

const edgeCaseIcons = [Repeat, GitBranch, AlertTriangle, Clock, Zap, Database];

export function CaseStudySection() {
  return (
    <FadeIn delay={0.1}>
      <div className="space-y-10">
        {/* Problem Statement */}
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-3 sm:mb-4">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-red-100">
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Problem Statement</h3>
          </div>
          <p className="text-[13px] sm:text-[15px] leading-relaxed text-slate-600">{caseStudy.problem}</p>
        </div>

        {/* Workflow */}
        <div>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-blue-100">
              <Workflow className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Workflow Overview</h3>
          </div>
          <StaggerContainer className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
            {caseStudy.workflow.map((step, i) => {
              const Icon = workflowIcons[i] || Zap;
              return (
                <StaggerItem key={step.step}>
                  <HoverLift>
                    <div className="h-full rounded-2xl border border-slate-200/70 bg-white/80 p-4 sm:p-5 shadow-sm">
                      <div className="flex items-center gap-3 mb-2 sm:mb-3">
                        <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-xs sm:text-sm font-bold">
                          {step.step}
                        </div>
                        <h4 className="text-[13px] sm:text-[14px] font-bold text-slate-800">{step.title}</h4>
                      </div>
                      <p className="text-[12px] sm:text-[13px] leading-relaxed text-slate-500">{step.description}</p>
                    </div>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Edge Cases */}
        <div>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-amber-100">
              <Search className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Key Edge Cases</h3>
          </div>
          <StaggerContainer className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.06}>
            {caseStudy.edgeCases.map((ec, i) => {
              const Icon = edgeCaseIcons[i] || AlertTriangle;
              return (
                <StaggerItem key={i}>
                  <HoverLift>
                    <div className="h-full rounded-2xl border border-slate-200/70 bg-white/80 p-4 sm:p-5 shadow-sm">
                      <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-amber-100 mb-2 sm:mb-3">
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-600" />
                      </div>
                      <h4 className="text-[13px] sm:text-[14px] font-bold text-slate-800 mb-1">{ec.title}</h4>
                      <p className="text-[12px] sm:text-[13px] leading-relaxed text-slate-500">{ec.description}</p>
                    </div>
                  </HoverLift>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Success Metrics */}
        <div>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-emerald-100">
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Success Metrics</h3>
          </div>
          <StaggerContainer className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4" staggerDelay={0.08}>
            {caseStudy.metrics.map((m, i) => (
              <StaggerItem key={i}>
                <HoverLift>
                  <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50/50 p-4 sm:p-5 text-center shadow-sm">
                    <p className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-1">{m.value}</p>
                    <p className="text-[12px] sm:text-[13px] font-semibold text-slate-800 mb-1">{m.label}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500">{m.description}</p>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </FadeIn>
  );
}
