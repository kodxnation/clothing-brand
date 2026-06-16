import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";

interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
}

/**
 * Premium page header for inner pages.
 * @param props - Label, title, and optional description
 * @returns Page header block
 */
export default function PageHeader({
  label,
  title,
  description,
}: PageHeaderProps) {
  return (
    <div className="mb-16 max-w-2xl lg:mb-20">
      <AnimateIn>
        <SectionLabel>{label}</SectionLabel>
      </AnimateIn>
      <AnimateIn delay={100}>
        <h1 className="text-display mt-5 text-4xl font-bold uppercase text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
      </AnimateIn>
      {description && (
        <AnimateIn delay={200}>
          <p className="text-body-lg mt-6 max-w-lg">{description}</p>
        </AnimateIn>
      )}
    </div>
  );
}
