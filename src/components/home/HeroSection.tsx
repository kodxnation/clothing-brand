import Button from "@/components/ui/Button";

/**
 * Hero section for the home page.
 * @returns Hero section component
 */
export default function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />

      <div
        className="animate-pulse-soft absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="animate-float absolute -right-24 bottom-1/4 h-[400px] w-[400px] rounded-full opacity-20 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(161,161,170,0.12) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      <div className="container-main relative w-full py-28 lg:py-36">
        <div className="max-w-4xl">
          <p
            className="animate-fade-up mb-8 opacity-0 text-label"
            style={{ animationFillMode: "forwards" }}
          >
            Motive Apparel — SS26
          </p>

          <h1
            className="animate-fade-up text-display text-5xl font-bold uppercase leading-[0.92] text-white opacity-0 delay-100 sm:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]"
            style={{ animationFillMode: "forwards" }}
          >
            Wear Your
            <br />
            <span className="text-gradient">Identity</span>
          </h1>

          <p
            className="animate-fade-up text-body-lg mt-10 max-w-md opacity-0 delay-300"
            style={{ animationFillMode: "forwards" }}
          >
            Minimal streetwear for{" "}
            <span className="text-serif-accent text-white">bold</span>{" "}
            personalities. Premium fabrics, clean silhouettes, zero compromise.
          </p>

          <div
            className="animate-fade-up mt-12 flex flex-col gap-4 opacity-0 delay-500 sm:flex-row sm:items-center sm:gap-5"
            style={{ animationFillMode: "forwards" }}
          >
            <Button href="/shop">Shop Collection</Button>
            <Button href="/shop" variant="secondary">
              New Drops
            </Button>
          </div>

          <div
            className="animate-fade-in mt-20 flex items-center gap-8 opacity-0 delay-700 lg:mt-28"
            style={{ animationFillMode: "forwards" }}
          >
            {[
              { value: "8", label: "Products" },
              { value: "100%", label: "Premium" },
              { value: "NYC", label: "Designed" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-8">
                <div>
                  <p className="text-display text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    {stat.label}
                  </p>
                </div>
                {stat.label !== "Designed" && (
                  <div className="h-8 w-px bg-white/[0.08]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 right-0 hidden flex-col items-center gap-3 lg:flex">
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            Scroll
          </span>
          <div className="relative h-14 w-px overflow-hidden bg-white/[0.08]">
            <div className="animate-scroll-line absolute inset-x-0 top-0 h-full w-full bg-white/40" />
          </div>
        </div>
      </div>

      <div className="divider-gradient absolute inset-x-0 bottom-0" aria-hidden="true" />
    </section>
  );
}
