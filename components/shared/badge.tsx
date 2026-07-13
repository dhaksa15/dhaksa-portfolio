import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline" | "primary";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors",
        variant === "default" &&
          "bg-secondary text-secondary-foreground",
        variant === "secondary" &&
          "bg-primary/10 text-primary",
        variant === "outline" &&
          "border border-border text-foreground",
        variant === "primary" &&
          "bg-primary text-primary-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}
