import Link from "next/link";
import { Download, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { Button } from "@/components/ui/button";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { siteConfig, socialLinks } from "@/lib/constants";

const terminalLines = [
  "$ whoami",
  "dhaksa@secure:~$ cybersecurity-engineer",
  "$ cat skills.txt",
  "→ Python | Flask | Docker | GitHub Actions",
  "→ Trivy | Bandit | Hadolint | Linux",
  "→ Cloud Security | RBAC | DevSecOps",
  "$ ./run --mission build-secure-systems",
  "[OK] Systems hardened. Ready to ship.",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedWrapper>
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Cybersecurity Engineer{" "}
                <span className="text-primary">&</span>{" "}
                Secure Systems Developer
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                {siteConfig.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <a
                    href="/dhaksa-resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="size-4" />
                    Download Resume
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/projects">
                    View Projects
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>

              <div className="flex gap-4 pt-4">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="size-5" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="size-5" />
                </a>
                <a
                  href={socialLinks.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="TryHackMe"
                >
                  <ExternalLink className="size-5" />
                </a>
              </div>
            </div>
          </AnimatedWrapper>

          <AnimatedWrapper delay={0.2}>
            <div className="rounded-xl border bg-card p-6 font-mono text-sm shadow-lg">
              <div className="flex gap-1.5 mb-4">
                <span className="size-3 rounded-full bg-red-500" />
                <span className="size-3 rounded-full bg-yellow-500" />
                <span className="size-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-1">
                {terminalLines.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.startsWith("$")
                        ? "text-foreground font-medium"
                        : line.startsWith("[OK]")
                        ? "text-primary"
                        : "text-muted-foreground"
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
