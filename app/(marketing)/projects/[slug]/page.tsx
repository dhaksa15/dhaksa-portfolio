import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { projects } from "@/lib/constants";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

const caseStudyContent: Record<
  string,
  {
    problemStatement: string;
    architecture: string;
    securityFeatures: string[];
    pipeline: string;
    lessonsLearned: string[];
    futureWork: string[];
  }
> = {
  securenotes: {
    problemStatement:
      "Note-taking APIs often store data in plaintext or with minimal security controls. SecureNotes addresses this by implementing a DevSecOps pipeline that catches vulnerabilities at every stage of development — before code reaches production.",
    architecture:
      "Flask REST API with SQLite backend, containerized with Docker. Security scanning integrated into GitHub Actions CI/CD pipeline. Each commit triggers Bandit (SAST), Trivy (container scanning), and Hadolint (Dockerfile linting) in parallel.",
    securityFeatures: [
      "Static analysis with Bandit (Python SAST)",
      "Container vulnerability scanning with Trivy",
      "Dockerfile linting with Hadolint",
      "Secrets detection in pipeline",
      "Minimal base image (python:3.11-slim)",
    ],
    pipeline:
      "GitHub Actions workflow runs on every push and PR. Bandit scans Python source for common vulnerabilities. Trivy scans the built Docker image for OS and library CVEs. Hadolint validates Dockerfile best practices. All three must pass before merge is allowed.",
    lessonsLearned: [
      "Security scanning in CI/CD catches issues early but requires tuning to reduce false positives",
      "Using slim base images reduces attack surface significantly",
      "Hadolint prevented several anti-patterns I hadn't considered",
      "Pipeline feedback loops are critical — fast feedback = faster fixes",
    ],
    futureWork: [
      "Add DAST scanning with OWASP ZAP",
      "Implement dependency scanning with Dependabot",
      "Add SLSA provenance attestations",
    ],
  },
  "secure-file-storage": {
    problemStatement:
      "File storage systems need encryption at rest and proper access control. This project implements a layered security architecture with AES-256 encryption, RBAC, and comprehensive threat modeling.",
    architecture:
      "Python backend with SQLite for metadata storage. Files encrypted with AES-256 before writing to disk. Role-based access control ensures users can only access files they own or have been granted access to.",
    securityFeatures: [
      "AES-256 encryption at rest",
      "Role-Based Access Control (RBAC)",
      "Threat modeling with STRIDE methodology",
      "Input validation and sanitization",
      "Audit logging for all access attempts",
    ],
    pipeline:
      "Manual security review process with documented threat model. Each feature includes security acceptance criteria before implementation.",
    lessonsLearned: [
      "RBAC design requires careful consideration of role hierarchies",
      "Threat modeling early in design prevents costly late-stage changes",
      "Encryption key management is as important as the encryption itself",
      "Audit logs are invaluable for debugging and security incident response",
    ],
    futureWork: [
      "Migrate to PostgreSQL for production deployment",
      "Add client-side encryption option",
      "Implement key rotation policy",
      "Add integration with cloud KMS",
    ],
  },
  "smart-attendance": {
    problemStatement:
      "Traditional attendance systems are prone to proxy attendance and manual errors. This system uses biometric authentication with OpenCV for face recognition, backed by secure JWT-based authentication.",
    architecture:
      "Python backend with MySQL for relational data storage. OpenCV handles face detection and recognition. JWT tokens manage session authentication. Cloud deployment roadmap includes AWS with auto-scaling.",
    securityFeatures: [
      "JWT-based authentication with token refresh",
      "Face recognition for biometric verification",
      "Encrypted password storage with bcrypt",
      "Input validation on all API endpoints",
      "Rate limiting on authentication routes",
    ],
    pipeline:
      "Development followed secure coding practices with manual code review. Database queries use parameterized statements to prevent SQL injection.",
    lessonsLearned: [
      "Biometric systems require careful privacy considerations",
      "JWT token management adds complexity but improves security",
      "Face recognition accuracy depends heavily on training data quality",
      "Database schema design impacts security and performance equally",
    ],
    futureWork: [
      "Deploy to cloud with auto-scaling",
      "Add multi-factor authentication",
      "Implement liveness detection for anti-spoofing",
      "Add mobile app frontend",
    ],
  },
};

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const content = caseStudyContent[slug];

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <AnimatedWrapper>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="size-4" />
          All Projects
        </Link>

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              {project.title}
            </h1>
            {project.featured && <Badge variant="primary">Featured</Badge>}
          </div>
          <p className="text-muted-foreground text-lg">{project.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </AnimatedWrapper>

      {content && (
        <div className="space-y-10">
          <AnimatedWrapper delay={0.1}>
            <section>
              <h2 className="text-xl font-semibold mb-3">Problem Statement</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.problemStatement}
              </p>
            </section>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.15}>
            <section>
              <h2 className="text-xl font-semibold mb-3">Architecture Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.architecture}
              </p>
            </section>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.2}>
            <section>
              <h2 className="text-xl font-semibold mb-3">Security Features</h2>
              <ul className="space-y-2">
                {content.securityFeatures.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <span className="text-primary mt-1">→</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.25}>
            <section>
              <h2 className="text-xl font-semibold mb-3">DevSecOps Pipeline</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.pipeline}
              </p>
            </section>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.3}>
            <section>
              <h2 className="text-xl font-semibold mb-3">Lessons Learned</h2>
              <ul className="space-y-2">
                {content.lessonsLearned.map((lesson, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <span className="text-primary mt-1">→</span>
                    {lesson}
                  </li>
                ))}
              </ul>
            </section>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.35}>
            <section>
              <h2 className="text-xl font-semibold mb-3">Future Work</h2>
              <ul className="space-y-2">
                {content.futureWork.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <span className="text-primary mt-1">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </AnimatedWrapper>
        </div>
      )}
    </div>
  );
}
