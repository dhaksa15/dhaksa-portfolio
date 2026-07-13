import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/shared/badge";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  profile,
  skillGroups,
  certifications,
  achievements,
  projects,
  socialLinks,
  handsOnLearning,
  languages,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Resume",
  description: `Professional resume of ${profile.name} — cybersecurity engineer and secure systems developer.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <AnimatedWrapper>
        <div className="flex items-start justify-between mb-10">
          <SectionHeading
            label="Resume"
            title="Dhaksa M"
            description="Cybersecurity Engineer & Secure Systems Developer"
          />
          <Button variant="outline" size="sm" className="mt-4 shrink-0" asChild>
            <a
              href="/dhaksa-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="size-4" />
              PDF
            </a>
          </Button>
        </div>
      </AnimatedWrapper>

      <div className="space-y-12">
        {/* Contact */}
        <AnimatedWrapper delay={0.05}>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Mail className="size-4" />
              <a href={`mailto:${profile.email}`} className="hover:text-foreground transition-colors">
                {profile.email}
              </a>
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="size-4" />
              <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="hover:text-foreground transition-colors">
                {profile.phone}
              </a>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" /> {profile.location}
            </span>
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
              <GithubIcon className="size-4" /> GitHub
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
          </div>
        </AnimatedWrapper>

        {/* Summary */}
        <AnimatedWrapper delay={0.1}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Summary</h2>
            <p className="text-muted-foreground leading-relaxed">
              Driven third-year Computer Science undergraduate specializing in Cybersecurity, with a projected graduation in 2028.
              Having hands-on experience in developing secure systems and real-world applications. A strong foundation in Python,
              operating systems, networking, and cloud fundamentals supports a proven ability to build projects focused on secure file
              storage, authentication, and automation. Currently enhancing skills in system design and security engineering concepts,
              with a keen interest in cloud platforms such as Microsoft Azure. Committed to leveraging technical expertise to contribute
              to innovative cybersecurity solutions in dynamic environments.
            </p>
          </section>
        </AnimatedWrapper>

        {/* Education */}
        <AnimatedWrapper delay={0.15}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Education</h2>
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-lg">{profile.education.school}</h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground mt-1">
                  <span>{profile.education.degree}</span>
                  <span>{profile.education.year}</span>
                </div>
              </div>
              {profile.education.bullets && (
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {profile.education.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </AnimatedWrapper>

        {/* Experience */}
        <AnimatedWrapper delay={0.2}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Experience</h2>
            {profile.experience.map((exp) => (
              <div key={exp.company}>
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-lg">{exp.company}</h3>
                  <Badge variant="outline">{exp.period}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {exp.role}
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exp.tech.map((t) => (
                    <Badge key={t} variant="secondary">{t}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </section>
        </AnimatedWrapper>

        {/* Projects */}
        <AnimatedWrapper delay={0.25}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Projects</h2>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.slug}>
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <Badge variant="outline">{project.year}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 mb-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary">{t}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </AnimatedWrapper>

        {/* Skills */}
        <AnimatedWrapper delay={0.3}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Skills</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <h3 className="text-sm font-semibold mb-2">{group.category}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((s) => (
                      <Badge key={s} variant="outline">{s}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </AnimatedWrapper>

        {/* Hands-On Learning */}
        <AnimatedWrapper delay={0.32}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Hands-On Learning</h2>
            <div className="space-y-4">
              {handsOnLearning.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold text-base">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedWrapper>

        {/* Certifications */}
        <AnimatedWrapper delay={0.35}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Certifications</h2>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-center justify-between">
                  <span className="font-medium text-sm sm:text-base">{cert.name}</span>
                  <span className="text-xs sm:text-sm text-muted-foreground text-right ml-2">
                    {cert.issuer} — {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </AnimatedWrapper>

        {/* Languages */}
        <AnimatedWrapper delay={0.38}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Languages</h2>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <Badge key={lang} variant="outline" className="text-sm px-3 py-1">
                  {lang}
                </Badge>
              ))}
            </div>
          </section>
        </AnimatedWrapper>

        {/* Achievements */}
        <AnimatedWrapper delay={0.4}>
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Achievements</h2>
            <div className="space-y-3">
              {achievements.map((ach) => (
                <div key={ach.title}>
                  <h3 className="font-semibold">{ach.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{ach.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedWrapper>
      </div>
    </div>
  );
}
