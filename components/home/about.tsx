
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { profile } from "@/lib/constants";

export function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <AnimatedWrapper>
        <SectionHeading
          label="About"
          title="Who I Am"
          description="A security-minded engineer building systems that withstand scrutiny."
        />
      </AnimatedWrapper>

      <div className="grid md:grid-cols-3 gap-12">
        <AnimatedWrapper delay={0.1}>
          <div className="space-y-6">
            <div className="aspect-square w-full max-w-[280px] rounded-2xl overflow-hidden border border-primary/20 bg-muted/5">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/profile-400.webp 400w, /images/profile-280.webp 280w"
                  sizes="(max-width: 640px) 160px, 280px"
                />
                <img
                  src="/images/profile.jpg"
                  alt={profile.name}
                  width={280}
                  height={280}
                  className="w-full h-full object-cover block"
                  loading="eager"
                />
              </picture>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.2} className="md:col-span-2">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {profile.narrative.split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
