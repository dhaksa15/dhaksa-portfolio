interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <span className="text-xs font-mono uppercase tracking-widest text-primary">
        {label}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight mt-2">{title}</h2>
      {description && (
        <p className="text-muted-foreground mt-3 max-w-2xl">{description}</p>
      )}
    </div>
  );
}
