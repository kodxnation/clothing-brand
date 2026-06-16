import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  fullWidth?: boolean;
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-black border border-white/90 shadow-[0_1px_2px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-zinc-100 hover:shadow-[0_8px_24px_-4px_rgba(255,255,255,0.15)] active:scale-[0.98]",
  secondary:
    "bg-white/[0.04] text-white border border-white/10 backdrop-blur-sm hover:bg-white/[0.08] hover:border-white/20 active:scale-[0.98]",
  outline:
    "bg-transparent text-white border border-white/15 hover:border-white/30 hover:bg-white/[0.03] active:scale-[0.98]",
  ghost:
    "bg-transparent text-zinc-500 hover:text-white border border-transparent hover:bg-white/[0.04]",
};

/**
 * Reusable button component with link or button rendering.
 * @param props - Button configuration
 * @returns Styled button or link element
 */
export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  type = "button",
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:pointer-events-none disabled:opacity-40";
  const widthStyles = fullWidth ? "w-full" : "";
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${widthStyles} ${className}`;

  const content = (
    <>
      {variant === "primary" && (
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          aria-hidden="true"
        />
      )}
      <span className="relative">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
    >
      {content}
    </button>
  );
}
