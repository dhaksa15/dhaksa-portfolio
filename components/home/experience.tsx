import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/shared/badge";
import { profile } from "@/lib/constants";

export function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 bg-muted/30">
      <AnimatedWrapper>
        <SectionHeading
          label="Experience"
          title="Where I've Worked"
        />
      </AnimatedWrapper>

      <div className="relative">
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border" />

        {profile.experience.map((exp, i) => (
          <AnimatedWrapper key={i} delay={0.1}>
            <div className="relative flex flex-col md:flex-row gap-8 mb-12">
              <div className="md:w-1/2 md:text-right md:pr-12">
                <Badge variant="secondary">{exp.type}</Badge>
                <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                <p className="text-muted-foreground">{exp.company}</p>
                <p className="text-sm text-muted-foreground mt-1">{exp.period}</p>
              </div>

              <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background -translate-x-1.5 mt-2" />

              <div className="md:w-1/2 md:pl-12">
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="text-muted-foreground text-sm leading-relaxed"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        ))}
      </div>
    </section>
  );
}
