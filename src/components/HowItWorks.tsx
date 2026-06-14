import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-navy-950 py-16 text-white md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">
            Simple Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl font-bold tracking-tight md:text-3xl"
          >
            How It Works
          </h2>
          <p className="mt-3 text-blue-100/80">
            Four straightforward steps from first contact to filing with
            confidence.
          </p>
        </div>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <li key={item.step} className="relative">
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div
                  className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-white/10 lg:block"
                  aria-hidden="true"
                />
              )}
              <article className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 text-lg font-bold text-navy-950 shadow-lg">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/75">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <a
            href="#request-help"
            className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-all hover:bg-gray-100"
          >
            Start With a Quick Request
          </a>
        </div>
      </div>
    </section>
  );
}
