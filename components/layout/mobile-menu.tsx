"use client";

import Link from "next/link";
import { X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/constants";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileMenu({ open, onClose, currentPath }: MobileMenuProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-background p-6 shadow-lg">
        <div className="flex items-center justify-between mb-8">
          <span className="text-lg font-semibold">Menu</span>
          <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close menu">
            <X className="size-5" />
          </Button>
        </div>

        <nav className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                "text-lg font-medium py-2 border-b transition-colors",
                currentPath === link.href
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-border hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8">
          <Button variant="outline" className="w-full" asChild>
            <a
              href="/dhaksa-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              <Download className="size-4" />
              Download Resume
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
