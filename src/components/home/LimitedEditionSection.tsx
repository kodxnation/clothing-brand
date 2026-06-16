import Button from "@/components/ui/Button";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";
import { getLimitedEdition } from "@/data/products";

/**
 * Limited edition hype banner section.
 * @returns Limited edition section component
 */
export default function LimitedEditionSection() {
  const limitedProduct = getLimitedEdition()[0];

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      <div className="divider-gradient absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="divider-gradient absolute inset-x-0 bottom-0" aria-hidden="true" />

      <div className="section-padding container-main relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <AnimateIn>
            <SectionLabel>Limited Edition Drop</SectionLabel>
          </AnimateIn>

          <AnimateIn delay={100}>
            <h2 className="text-display mt-8 text-5xl font-bold uppercase text-white sm:text-6xl lg:text-7xl">
              Drop{" "}
              <span className="text-gradient">001</span>
            </h2>
          </AnimateIn>

          <AnimateIn delay={200}>
            <p className="text-body-lg mt-6 max-w-lg">
              Exclusive pieces. Limited quantities. Once they&apos;re gone,
              they&apos;re gone forever. No restocks.
            </p>
          </AnimateIn>

          {limitedProduct && (
            <AnimateIn delay={300}>
              <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-zinc-600">
                Featuring {limitedProduct.name}
              </p>
            </AnimateIn>
          )}

          <AnimateIn delay={400}>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:gap-5">
              <Button
                href={
                  limitedProduct
                    ? `/product/${limitedProduct.slug}`
                    : "/shop"
                }
              >
                Shop Drop
              </Button>
              <Button href="/shop" variant="secondary">
                View Collection
              </Button>
            </div>
          </AnimateIn>

          <AnimateIn delay={500}>
            <div className="mt-20 grid w-full max-w-2xl grid-cols-3 gap-6 sm:gap-10">
              {[
                { value: "50", label: "Pieces Only" },
                { value: "24H", label: "Early Access" },
                { value: "01", label: "Drop Number" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="surface-card rounded-2xl px-4 py-8 sm:px-6"
                >
                  <p className="text-display text-3xl font-bold text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
