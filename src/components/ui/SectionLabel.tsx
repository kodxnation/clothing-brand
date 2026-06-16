interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Consistent eyebrow label for section headings.
 * @param props - Label text and optional class
 * @returns Section label element
 */
export default function SectionLabel({
  children,
  className = "",
}: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-label ${className}`}
    >
      <span className="h-px w-6 bg-zinc-700" aria-hidden="true" />
      {children}
    </span>
  );
}
