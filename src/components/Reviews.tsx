import { REVIEWS } from "@/lib/constants";

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
            Client Review Highlights
          </p>
          <h2
            id="reviews-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-navy-900 md:text-3xl"
          >
            What Clients Appreciate
          </h2>
          <p className="mt-3 text-sm text-gray-500">
            Paraphrased themes from public reviews — not verbatim testimonials.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {REVIEWS.map((review) => (
            <li key={review.highlight}>
              <blockquote className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-gold-400/40 hover:shadow-md">
                <div className="mb-3 flex gap-0.5 text-gold-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="flex-1 text-base leading-relaxed text-gray-700">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-4 text-xs font-medium uppercase tracking-wide text-gray-400">
                  {review.highlight}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-gray-500">
          5.0-star reputation with 30+ public reviews · 25+ years of
          professional experience
        </p>
      </div>
    </section>
  );
}
