import Button from "@/components/ui/Button";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";

/**
 * Brand story section for the home page.
 * @returns Brand story section component
 */
export default function BrandStorySection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <AnimateIn variant="scale">
            <div className="surface-card relative aspect-[4/5] overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/80 via-zinc-900 to-black" />
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-display text-8xl font-bold uppercase tracking-[0.15em] text-white/[0.06] lg:text-9xl">
                  M
                </span>
              </div>
            </div>
          </AnimateIn>

          <div>
            <AnimateIn>
              <SectionLabel>Our Story</SectionLabel>
            </AnimateIn>
            <AnimateIn delay={100}>
              <h2 className="text-display mt-5 text-3xl font-bold uppercase text-white sm:text-4xl lg:text-5xl">
                Built for the
                <br />
                <span className="text-serif-accent normal-case text-zinc-400">
                  Unapologetic
                </span>
              </h2>
            </AnimateIn>
            <AnimateIn delay={200}>
              <div className="mt-10 space-y-5">
                <p className="text-body-lg">
                  Motive Apparel was born from a simple belief: what you wear
                  should reflect who you are.
                </p>
                <p className="text-body">
                  We design pieces that live in the space between street culture
                  and high fashion — minimal silhouettes, premium materials, and
                  details that only reveal themselves up close.
                </p>
                <p className="text-body">
                  Every drop is intentional. Every stitch matters.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="mt-12">
                <Button href="/about" variant="secondary">
                  Learn More
                </Button>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
