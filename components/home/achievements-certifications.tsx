"use client";

import { Trophy, Flag, Globe, Award, Shield, Cpu, BookOpen, Calendar, Building2 } from "lucide-react";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { achievements, certifications } from "@/lib/constants";

const iconMap = {
  Trophy: Trophy,
  Flag: Flag,
  Globe: Globe,
  Award: Award,
  Shield: Shield,
};

export function AchievementsAndCertifications() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24 overflow-hidden border-t border-border/40">
      {/* Background glowing accents */}
      <div className="absolute top-1/3 left-10 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-10 right-10 -z-10 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />

      {/* SECTION HEADING */}
      <AnimatedWrapper>
        <SectionHeading
          label="Credentials"
          title="Achievements & Certifications"
          description="Recognitions of engineering excellence, competitive achievements, and technical credentials."
        />
      </AnimatedWrapper>

      {/* ACHIEVEMENTS BLOCK */}
      <div className="mt-12 space-y-6">
        <AnimatedWrapper delay={0.05}>
          <div className="flex items-center gap-2 mb-6 border-b pb-2">
            <Trophy className="size-5 text-primary" />
            <h3 className="text-xl font-bold tracking-tight text-foreground/90">Competitions & Leadership</h3>
          </div>
        </AnimatedWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {achievements.map((ach, i) => {
            const IconComponent = iconMap[ach.icon as keyof typeof iconMap] || Award;
            return (
              <AnimatedWrapper key={ach.title} delay={0.1 + i * 0.05} className="h-full">
                <div className="group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-md p-6 h-full flex flex-col justify-between shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="space-y-4">
                    {/* Card Header: Icon & Badge */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                        <IconComponent className="size-5" />
                      </div>
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20">
                        {ach.badge}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                        {ach.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {ach.desc}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-4 mt-6">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Building2 className="size-3.5" />
                      {ach.institution}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="size-3.5" />
                      {ach.year}
                    </span>
                  </div>
                </div>
              </AnimatedWrapper>
            );
          })}
        </div>
      </div>

      {/* CERTIFICATIONS BLOCK */}
      <div className="mt-20 space-y-6">
        <AnimatedWrapper delay={0.05}>
          <div className="flex items-center gap-2 mb-6 border-b pb-2">
            <Award className="size-5 text-primary" />
            <h3 className="text-xl font-bold tracking-tight text-foreground/90">Professional Certifications</h3>
          </div>
        </AnimatedWrapper>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => {
            const isCloud = cert.name.toLowerCase().includes("cloud");
            const isCyber = cert.name.toLowerCase().includes("cybersecurity") || cert.name.toLowerCase().includes("security");
            
            return (
              <AnimatedWrapper key={cert.name} delay={0.1 + i * 0.05}>
                <div className="group flex items-start gap-4 rounded-xl border border-border/40 bg-card/20 backdrop-blur-sm p-5 shadow-sm hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                    {isCloud ? (
                      <Cpu className="size-5" />
                    ) : isCyber ? (
                      <Shield className="size-5" />
                    ) : (
                      <BookOpen className="size-5" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {cert.issuer} &bull; {cert.year}
                    </p>
                  </div>
                </div>
              </AnimatedWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
