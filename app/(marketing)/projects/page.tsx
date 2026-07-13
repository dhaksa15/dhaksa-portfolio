import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/shared/badge";
import { projects } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Security-first projects built by Dhaksa M — DevSecOps pipelines, encrypted storage systems, and more.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <AnimatedWrapper>
        <SectionHeading
          label="Projects"
          title="All Projects"
          description="Security-first projects I've built and shipped."
        />
      </AnimatedWrapper>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <AnimatedWrapper key={project.slug} delay={i * 0.08}>
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="h-full rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:-translate-y-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <Badge variant="primary">Featured</Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Case Study <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          </AnimatedWrapper>
        ))}
      </div>
    </div>
  );
}
