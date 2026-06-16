import Link from "next/link";

/**
 * 404 not found page.
 * @returns Not found page component
 */
export default function NotFound() {
  return (
    <div className="container-main flex flex-col items-center justify-center py-32 text-center lg:py-48">
      <p className="text-label">404</p>
      <h1 className="text-display mt-6 text-4xl font-bold uppercase text-white lg:text-5xl">
        Page Not Found
      </h1>
      <p className="text-body mt-4 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex rounded-full border border-white/15 px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-white/30 hover:bg-white/[0.04]"
      >
        Back to Home
      </Link>
    </div>
  );
}
