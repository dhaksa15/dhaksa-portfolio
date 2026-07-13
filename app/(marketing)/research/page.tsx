import type { Metadata } from "next";
import { Shield, Cloud, Code, Lock, BookOpen, FileCheck, Calendar, ArrowUpRight, GraduationCap, Building } from "lucide-react";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { researchInterests, publications, intellectualProperty } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests, Springer publications, and patented innovations of Dhaksa M in cybersecurity, cloud security, and sustainable technology.",
};

const iconMap = { Shield, Cloud, Code, Lock };

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-10 -z-10 h-60 w-60 rounded-full bg-emerald-500/5 blur-3xl" />

      {/* RESEARCH INTERESTS */}
      <AnimatedWrapper>
        <SectionHeading
          label="Research"
          title="Research Interests"
          description="Academic and professional research focus areas."
        />
      </AnimatedWrapper>

      <div className="grid sm:grid-cols-2 gap-6 mb-24 mt-10">
        {researchInterests.map((interest, i) => {
          const Icon = iconMap[interest.icon];
          return (
            <AnimatedWrapper key={interest.area} delay={i * 0.1}>
              <div className="group rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md p-6 h-full hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">{interest.area}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {interest.description}
                </p>
              </div>
            </AnimatedWrapper>
          );
        })}
      </div>

      {/* PUBLICATIONS & PATENTS */}
      <AnimatedWrapper delay={0.15}>
        <SectionHeading
          label="Academic & IP Contributions"
          title="Publications & Intellectual Property"
          description="Springer book chapters, Indian patent applications, and innovation milestones."
        />
      </AnimatedWrapper>

      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {/* Publications column */}
        <div className="space-y-6">
          <AnimatedWrapper delay={0.2}>
            <div className="flex items-center gap-2 mb-2 border-b pb-2">
              <BookOpen className="size-5 text-primary" />
              <h3 className="text-lg font-bold tracking-tight text-foreground/90">Publications</h3>
            </div>
          </AnimatedWrapper>

          {publications.map((pub, i) => (
            <AnimatedWrapper key={pub.title} delay={0.25 + i * 0.05}>
              <div className="group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-md p-6 shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[320px]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20">
                      {pub.type}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {pub.status}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {pub.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pub.desc}
                    </p>
                  </div>
                </div>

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

        {/* IP Column */}
        <div className="space-y-6">
          <AnimatedWrapper delay={0.2}>
            <div className="flex items-center gap-2 mb-2 border-b pb-2">
              <FileCheck className="size-5 text-primary" />
              <h3 className="text-lg font-bold tracking-tight text-foreground/90">Intellectual Property</h3>
            </div>
          </AnimatedWrapper>

          {intellectualProperty.map((ip, i) => (
            <AnimatedWrapper key={ip.title} delay={0.25 + i * 0.05}>
              <div className="group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-md p-6 shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[320px]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      {ip.type}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {ip.status}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {ip.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {ip.desc}
                    </p>
                  </div>
                </div>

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
    </div>
  );
}
