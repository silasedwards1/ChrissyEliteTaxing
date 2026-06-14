import LeadForm from "@/components/LeadForm";

export default function RequestHelpSection() {
  return (
    <section
      id="request-help"
      aria-labelledby="request-help-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
              Get Started
            </p>
            <h2
              id="request-help-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-navy-900 md:text-3xl"
            >
              Request Tax Help
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Share a few details about your situation and we&apos;ll follow up
              with next steps. There&apos;s no obligation — just a simple way to
              get the conversation started.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                "Individual, business, and self-employed filing",
                "Prior-year returns and amended returns",
                "IRS notices and compliance questions",
                "Virtual tax prep in all 50 states",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <LeadForm />
        </div>
      </div>
    </section>
  );
}
