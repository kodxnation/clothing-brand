import Button from "@/components/ui/Button";
import AnimateIn from "@/components/ui/AnimateIn";
import PageHeader from "@/components/ui/PageHeader";

export const metadata = {
  title: "About",
  description: "Learn about Motive Apparel — our story, mission, and values.",
};

/**
 * About page with brand story and values.
 * @returns About page component
 */
export default function AboutPage() {
  return (
    <div className="container-main section-padding">
      <PageHeader
        label="About Us"
        title="Motive Apparel"
        description="We are a streetwear brand built on intention. Every piece we create is designed to be worn with purpose — not as a uniform, but as an extension of who you are."
      />

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <AnimateIn variant="scale">
          <div className="surface-card relative aspect-video overflow-hidden rounded-3xl lg:aspect-[4/3]">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/80 via-zinc-900 to-black" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-display text-8xl font-bold text-white/[0.06] lg:text-9xl">
                M
              </span>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={150}>
          <div className="flex flex-col justify-center">
            <h2 className="text-display text-2xl font-bold uppercase text-white lg:text-3xl">
              Our Mission
            </h2>
            <p className="text-body-lg mt-6">
              To create premium streetwear that strips away the noise. We believe
              in quality over quantity, design over hype, and authenticity over
              everything.
            </p>
            <p className="text-body mt-4">
              Motive exists for the individuals who don&apos;t need to shout to
              be heard.
            </p>
          </div>
        </AnimateIn>
      </div>

      <div className="mt-24 grid gap-6 sm:grid-cols-3 lg:mt-32 lg:gap-8">
        {[
          {
            title: "Quality First",
            description:
              "Premium fabrics, ethical production, and construction that lasts beyond a single season.",
          },
          {
            title: "Minimal Design",
            description:
              "Clean silhouettes with intentional details. No excess, no compromise.",
          },
          {
            title: "Community Driven",
            description:
              "Built with and for our community. Every drop is shaped by the people who wear it.",
          },
        ].map((value, index) => (
          <AnimateIn key={value.title} delay={index * 100}>
            <div className="surface-card h-full rounded-2xl p-8 lg:p-10">
              <h3 className="text-label text-zinc-400">{value.title}</h3>
              <p className="text-body mt-5">{value.description}</p>
            </div>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={200}>
        <div className="mt-28 text-center lg:mt-36">
          <h2 className="text-display text-2xl font-bold uppercase text-white lg:text-3xl">
            Ready to find your fit?
          </h2>
          <p className="text-serif-accent mx-auto mt-4 max-w-md text-lg text-zinc-500">
            Discover pieces that speak without saying a word.
          </p>
          <div className="mt-10">
            <Button href="/shop">Explore Collection</Button>
          </div>
        </div>
      </AnimateIn>
    </div>
  );
}
