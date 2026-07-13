import { Code, Shield, Server, Cloud, Wrench } from "lucide-react";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { skillGroups } from "@/lib/constants";

const iconMap = {
  Code,
  Shield,
  Server,
  Cloud,
  Wrench,
};

export function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 bg-muted/30">
      <AnimatedWrapper>
        <SectionHeading
          label="Skills"
          title="Technical Arsenal"
          description="Core competencies across security, development, and infrastructure."
        />
      </AnimatedWrapper>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, i) => {
          const Icon = iconMap[group.icon];
          return (
            <AnimatedWrapper key={group.category} delay={i * 0.08}>
              <div className="rounded-xl border bg-card p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-md bg-muted text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedWrapper>
          );
        })}
      </div>
    </section>
  );
}
