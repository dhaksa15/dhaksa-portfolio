import type { Metadata } from "next";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { profile } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name} — cybersecurity engineer, secure systems developer, and CTF competitor.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <AnimatedWrapper>
        <SectionHeading
          label="About"
          title="About Dhaksa M"
          description="A security-minded engineer building systems that withstand scrutiny."
        />
      </AnimatedWrapper>

      <AnimatedWrapper delay={0.1}>
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            I&apos;m a third-year Computer Science student specializing in
            Cybersecurity at Sri Krishna College of Engineering and Technology.
            I spend my time building secure systems — Flask APIs with DevSecOps
            pipelines, encrypted file storage systems, and cloud-native
            applications hardened from day one.
          </p>
          <p>
            During my internship at Gentrobyte AI Labs, I shipped production
            software and developed an appreciation for building things that
            don&apos;t just work — they withstand scrutiny.
          </p>
          <p>
            Outside of engineering, I compete in CTF challenges on TryHackMe,
            explore reverse engineering, and write about security topics I find
            underexplored.
          </p>

          <div className="pt-8">
            <h3 className="text-xl font-semibold mb-4">Education</h3>
            <div className="rounded-xl border bg-card p-6">
              <h4 className="font-medium">
                {profile.education.degree}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {profile.education.school}
              </p>
              <p className="text-sm text-muted-foreground">
                {profile.education.year}
              </p>
            </div>
          </div>
        </div>
      </AnimatedWrapper>
    </div>
  );
}
