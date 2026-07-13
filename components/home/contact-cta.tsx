import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";

export function ContactCTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <AnimatedWrapper>
        <div className="rounded-2xl bg-primary p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground tracking-tight">
            Let&apos;s build something secure together.
          </h2>
          <p className="text-primary-foreground/80 mt-4 max-w-lg mx-auto">
            Open to internships, research collaborations, and security
            engineering roles.
          </p>
          <div className="mt-8">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">
                Get In Touch
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedWrapper>
    </section>
  );
}
