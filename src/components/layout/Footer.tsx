import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";

/**
 * Site footer with navigation and brand info.
 * @returns Footer component
 */
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.06] bg-surface">
      <div className="container-main py-20 lg:py-24">
        <div className="grid gap-14 md:grid-cols-4 lg:gap-16">
          <AnimateIn className="md:col-span-2">
            <Link
              href="/"
              className="text-display text-xl font-bold uppercase tracking-[0.35em] text-white transition-opacity duration-300 hover:opacity-70"
            >
              Motive
            </Link>
            <p className="text-body mt-5 max-w-sm">
              Minimal streetwear for bold personalities. Designed in NYC,
              crafted for those who wear their identity.
            </p>
          </AnimateIn>

          <AnimateIn delay={100}>
            <h3 className="text-label text-zinc-400">Shop</h3>
            <ul className="mt-5 space-y-3.5">
              {["New Drops", "Best Sellers", "Hoodies", "Tees"].map((item) => (
                <li key={item}>
                  <Link
                    href="/shop"
                    className="text-body text-[14px] transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimateIn>

          <AnimateIn delay={200}>
            <h3 className="text-label text-zinc-400">Info</h3>
            <ul className="mt-5 space-y-3.5">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Shipping", href: "/contact" },
                { label: "Returns", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-body text-[14px] transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimateIn>
        </div>

        <div className="divider-gradient mt-16 lg:mt-20" />

        <div className="mt-8 flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-[12px] tracking-[-0.01em] text-zinc-600">
            &copy; {new Date().getFullYear()} Motive Apparel. All rights
            reserved.
          </p>
          <div className="flex gap-8">
            {["Instagram", "TikTok", "Twitter"].map((social) => (
              <span
                key={social}
                className="cursor-pointer text-[11px] uppercase tracking-[0.14em] text-zinc-600 transition-colors duration-300 hover:text-white"
              >
                {social}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
