import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { Badge } from "@/components/shared/badge";
import { blogPosts } from "@/lib/constants";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

const blogContent: Record<string, { content: string }> = {
  "devsecops-flask-pipeline": {
    content: `
## Why DevSecOps Matters

Most developers think of security as a final gate — a penetration test before launch. DevSecOps flips this model. Security becomes a continuous process integrated into every commit, every build, every deployment.

## The Pipeline

My SecureNotes project uses GitHub Actions with three security tools running in parallel:

\`\`\`yaml
name: Security Scan
on: [push, pull_request]
jobs:
  bandit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install bandit
      - run: bandit -r src/ -f json -o bandit-report.json
  trivy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t securenotes .
      - uses: aquasecurity/trivy-action@master
        with:
          image-ref: securenotes
  hadolint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: hadolint/hadolint-action@v3.1.0
        with:
          dockerfile: Dockerfile
\`\`\`

## Bandit (SAST)

Bandit scans Python source code for common security issues:
- Hardcoded passwords
- SQL injection patterns
- Use of deprecated functions
- Insecure random number generation

## Trivy (Container Scanning)

Trivy scans the built Docker image for:
- OS-level vulnerabilities (Alpine, Debian packages)
- Library vulnerabilities (pip, npm)
- Misconfigurations

## Hadolint (Dockerfile Linting)

Hadolint enforces Dockerfile best practices:
- Using specific version tags instead of \`latest\`
- Running as non-root user
- Minimizing layers
- Using multi-stage builds

## Results

After integrating these tools, the pipeline caught:
1. Two instances of \`pickle.loads\` usage (arbitrary code execution risk)
2. A container running as root
3. Outdated base image with 3 CVEs

All fixed before reaching production.
    `,
  },
  "docker-security-trivy": {
    content: `
## Container Security is Application Security

Containers package your application with its dependencies. If the base image has vulnerabilities, your application inherits them. Trivy makes scanning straightforward.

## What Trivy Scans

\`\`\`bash
# Scan a built image
trivy image securenotes:latest

# Scan a Dockerfile
trivy config Dockerfile

# Scan filesystem
trivy fs .
\`\`\`

Trivy checks:
- **OS Packages**: Alpine, Debian, Ubuntu packages
- **Application Dependencies**: pip, npm, Go modules
- **Misconfigurations**: Dockerfile best practices
- **Secrets**: Hardcoded credentials

## CI/CD Integration

The key insight: scan in CI, block on critical vulnerabilities.

\`\`\`yaml
- uses: aquasecurity/trivy-action@master
  with:
    image-ref: myapp:latest
    format: table
    exit-code: 1
    severity: CRITICAL,HIGH
\`\`\`

The \`exit-code: 1\` flag fails the build if vulnerabilities are found. This creates a hard gate — no critical vulnerabilities reach production.

## Practical Tips

1. **Use --severity CRITICAL,HIGH** to focus on what matters
2. **Scan early** — don't wait until the image is built
3. **Use .trivyignore** for accepted risks with documented justification
4. **Cache the vulnerability database** in CI for faster runs

## Real-World Impact

In one scan, Trivy found a critical vulnerability in an Alpine base image that had been overlooked for months. The fix was a one-line change in the Dockerfile — but without automated scanning, it would have remained undiscovered.
    `,
  },
  "intro-to-rbac": {
    content: `
## What is RBAC?

Role-Based Access Control restricts system access based on user roles. Instead of assigning permissions to individual users, you assign permissions to roles, then assign roles to users.

## Core Components

- **Users**: Individual accounts
- **Roles**: Collections of permissions (Admin, Editor, Viewer)
- **Permissions**: Specific actions (read, write, delete)
- **Resources**: What can be acted upon (files, API endpoints)

## Implementation Pattern

\`\`\`python
# Role hierarchy
ROLES = {
    "admin": ["read", "write", "delete", "manage_users"],
    "editor": ["read", "write"],
    "viewer": ["read"],
}

def check_permission(user, resource, action):
    user_role = get_user_role(user)
    required_permission = f"{action}:{resource}"
    
    if required_permission in ROLES.get(user_role, []):
        return True
    
    # Check role hierarchy
    for perm in ROLES.get(user_role, []):
        if perm == "manage_users" and action in ["read", "write", "delete"]:
            return True
    
    return False
\`\`\`

## Threat Modeling for RBAC

Using STRIDE:
- **Spoofing**: How can someone assume a role they don't have?
- **Tampering**: Can role assignments be modified?
- **Repudiation**: Are role changes logged?
- **Information Disclosure**: Can users see roles they shouldn't?
- **Denial of Service**: Can role checks be bypassed?
- **Elevation of Privilege**: Can a viewer become an admin?

## Lessons from Building Secure File Storage

1. **Default deny**: Start with no access, grant explicitly
2. **Least privilege**: Give users the minimum permissions needed
3. **Role hierarchy**: Admin should inherit all lower permissions
4. **Audit logging**: Track every permission check failure
5. **Regular review**: Periodically audit role assignments
    `,
  },
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = blogContent[slug];

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <AnimatedWrapper>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="size-4" />
          All Posts
        </Link>

        <article>
          <Badge variant="secondary" className="mb-4">
            {post.category}
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-10">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" />
              {post.readTime} read
            </span>
          </div>

          {content && (
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              {content.content.split("\n\n").map((block, i) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2 key={i} className="text-2xl font-semibold mt-10 mb-4">
                      {block.replace("## ", "")}
                    </h2>
                  );
                }
                if (block.startsWith("```")) {
                  const lines = block.split("\n");
                  const code = lines.slice(1, -1).join("\n");
                  return (
                    <pre
                      key={i}
                      className="bg-muted rounded-xl p-4 overflow-x-auto text-sm my-6"
                    >
                      <code>{code}</code>
                    </pre>
                  );
                }
                if (block.startsWith("- ")) {
                  const items = block.split("\n").filter((l) => l.startsWith("- "));
                  return (
                    <ul key={i} className="space-y-1 my-4 text-muted-foreground">
                      {items.map((item, j) => (
                        <li key={j}>{item.replace("- ", "")}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.match(/^\d+\./)) {
                  const items = block.split("\n").filter((l) => l.match(/^\d+\./));
                  return (
                    <ol key={i} className="space-y-1 my-4 text-muted-foreground list-decimal list-inside">
                      {items.map((item, j) => (
                        <li key={j}>{item.replace(/^\d+\.\s*/, "")}</li>
                      ))}
                    </ol>
                  );
                }
                if (block.startsWith("**") && block.endsWith("**")) {
                  return (
                    <strong key={i} className="font-semibold block mt-4">
                      {block.replace(/\*\*/g, "")}
                    </strong>
                  );
                }
                return (
                  <p key={i} className="text-muted-foreground leading-relaxed my-4">
                    {block}
                  </p>
                );
              })}
            </div>
          )}
        </article>
      </AnimatedWrapper>
    </div>
  );
}
