import { PAIN_POINTS } from "@/lib/constants";

export default function PainPoints() {
  return (
    <section
      id="pain-points"
      aria-labelledby="pain-points-heading"
      className="bg-gray-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pain-points-heading"
            className="text-2xl font-bold tracking-tight text-navy-900 md:text-3xl"
          >
            Behind on Taxes? Starting a Business? Not Sure What You Need?
          </h2>
          <p className="mt-3 text-gray-600">
            Whatever your situation, you&apos;re not alone. We&apos;re here to
            help you take the next step with confidence.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAIN_POINTS.map((point) => (
            <li key={point.title}>
              <article className="group h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-white">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-navy-900">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {point.description}
                </p>
                <a
                  href="#request-help"
                  className="mt-4 inline-flex items-center text-sm font-semibold text-blue-700 transition-colors hover:text-blue-600"
                >
                  Get help
                  <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
