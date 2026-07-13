"use client";

import { BookOpen, FileCheck, Calendar, ArrowUpRight, GraduationCap, Building } from "lucide-react";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { publications, intellectualProperty } from "@/lib/constants";

export function ResearchSection() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24 overflow-hidden border-t border-border/40">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute top-10 left-10 -z-10 h-64 w-64 rounded-full bg-emerald-500/5 blur-3xl" />

      {/* SECTION HEADING */}
      <AnimatedWrapper>
        <SectionHeading
          label="Research & Patents"
          title="Publications & Intellectual Property"
          description="Academic contributions, book chapters, and patented innovations."
        />
      </AnimatedWrapper>

      <div className="grid lg:grid-cols-2 gap-8 mt-12">
        {/* PUBLICATIONS COLUMN */}
        <div className="space-y-6">
          <AnimatedWrapper delay={0.05}>
            <div className="flex items-center gap-2 mb-2 border-b pb-2">
              <BookOpen className="size-5 text-primary" />
              <h3 className="text-xl font-bold tracking-tight text-foreground/90">Publications</h3>
            </div>
          </AnimatedWrapper>

          {publications.map((pub, i) => (
            <AnimatedWrapper key={pub.title} delay={0.1 + i * 0.05}>
              <div className="group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-md p-6 shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[320px]">
                <div className="space-y-4">
                  {/* Card Header: Type Badge & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20">
                      {pub.type}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {pub.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2.5">
                    <h4 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {pub.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pub.desc}
                    </p>
                  </div>
                </div>

                {/* Footer details */}
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground border-t pt-4 mt-6">
                  <span className="flex items-center gap-1.5 font-medium">
                    <GraduationCap className="size-4 shrink-0" />
                    {pub.publisher} &bull; Vol. &quot;{pub.volume}&quot;
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="size-3.5 shrink-0" />
                    {pub.date}
                  </span>
                </div>
              </div>
            </AnimatedWrapper>
          ))}
        </div>

        {/* INTELLECTUAL PROPERTY COLUMN */}
        <div className="space-y-6">
          <AnimatedWrapper delay={0.05}>
            <div className="flex items-center gap-2 mb-2 border-b pb-2">
              <FileCheck className="size-5 text-primary" />
              <h3 className="text-xl font-bold tracking-tight text-foreground/90">Intellectual Property</h3>
            </div>
          </AnimatedWrapper>

          {intellectualProperty.map((ip, i) => (
            <AnimatedWrapper key={ip.title} delay={0.1 + i * 0.05}>
              <div className="group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-md p-6 shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[320px]">
                <div className="space-y-4">
                  {/* Card Header: Type Badge & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      {ip.type}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {ip.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2.5">
                    <h4 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {ip.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {ip.desc}
                    </p>
                  </div>
                </div>

                {/* Footer details + External Link (for Patent only) */}
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground border-t pt-4 mt-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Building className="size-3.5 shrink-0" />
                      {ip.patentNo}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="size-3.5 shrink-0" />
                      {ip.date}
                    </span>
                  </div>

                  {ip.link && (
                    <Button size="sm" variant="ghost" className="h-8 gap-1 text-xs font-semibold hover:bg-primary/10 hover:text-primary" asChild>
                      <a href={ip.link} target="_blank" rel="noopener noreferrer">
                        Patent Document
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
