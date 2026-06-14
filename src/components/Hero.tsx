import Image from "next/image";
import TrustBadges from "@/components/TrustBadges";
import { PHONE, PHONE_HREF } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[640px] overflow-hidden bg-navy-950 pt-32 pb-16 md:min-h-[720px] md:pt-40 md:pb-24 lg:min-h-[680px]"
    >
      {/* Full-height photo — right side of the hero */}
      <div
        className="hero-photo-layer pointer-events-none absolute inset-y-0 right-0 z-0 w-full sm:w-[78%] md:w-[62%] lg:w-[52%] xl:w-[48%]"
        aria-hidden="true"
      >
        <Image
          src="/images/chrissy-headshot.png"
          alt="Chrissy, professional tax preparer at Chrissy's Elite Tax"
          fill
          priority
          sizes="(max-width: 768px) 78vw, 52vw"
          className="object-cover object-[center_12%] sm:object-[center_8%] lg:object-[center_6%]"
        />
      </div>

      {/* Single smooth scrim — blends text area into photo without a hard edge */}
      <div
        className="hero-text-scrim pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
      />

      {/* Subtle warm accent — kept low so it doesn't create a vertical seam */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 42%, rgba(201,162,39,0.18) 0%, transparent 42%)",
        }}
      />

      {/* Bottom color fade into section end */}
      <div
        className="hero-photo-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-36 md:h-44"
        aria-hidden="true"
      />

      {/* Bottom blur fade */}
      <div
        className="hero-photo-bottom-blur pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 md:h-36"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl lg:max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            Serving Lancaster, TX &amp; clients nationwide
          </p>

          <h1
            id="hero-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl md:leading-[1.15]"
          >
            Reliable Tax Preparation for Individuals, Self-Employed Filers
            &amp; Small Businesses
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100/90 md:text-lg">
            Get expert help with personal taxes, business filing, prior-year
            returns, amendments, IRS compliance, and virtual tax prep — backed by
            25+ years of experience.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#request-help"
              className="inline-flex items-center justify-center rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-lg transition-all hover:bg-gold-400 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              Request Tax Help
            </a>
            <a
              href="#ai-assistant"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Ask a Question
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-navy-950/20 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call {PHONE}
            </a>
          </div>
        </div>

        <div className="relative mt-12">
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}
