import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero-teal-canvas min-h-[70vh] flex items-center justify-center px-5 pt-[150px] pb-24 text-white text-center">
      <div className="max-w-lg space-y-5">
        <p className="font-mono text-[16px] font-bold text-[#F5B841]">404 · Page Not Found</p>
        <h1 className="font-display text-title-section font-extrabold">
          We couldn&rsquo;t find that page.
        </h1>
        <p className="text-white/80 text-[16px]">
          Head back home or reach our Clermont office at 352-227-1411.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#E59B11] text-[#0D2924] text-[16px] font-bold hover:bg-[#F5B841] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
