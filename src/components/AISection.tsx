import { AI_SAMPLE_QUESTIONS } from "@/lib/constants";
import MockupNote from "@/components/MockupNote";

export default function AISection() {
  return (
    <section
      id="ai-assistant"
      aria-labelledby="ai-assistant-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-green-600">
              Coming Soon
            </p>
            <h2
              id="ai-assistant-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-navy-900 md:text-3xl"
            >
              Get Quick Answers Before You Book
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Chrissy&apos;s Elite Tax can use an AI-powered assistant to answer
              common questions, explain what documents may be needed, and help
              visitors request tax help — even outside normal business hours.
            </p>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
              <strong className="font-semibold">Please note:</strong> The
              assistant can answer general questions and collect intake
              information, but tax advice is provided by a qualified tax
              professional.
            </p>
            <MockupNote className="mt-4" />
          </div>

          <div
            className="rounded-2xl border border-gray-200 bg-white shadow-xl"
            aria-label="Sample assistant conversation preview"
          >
            <div className="flex items-center gap-3 border-b border-gray-100 bg-gray-50 px-5 py-4 rounded-t-2xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                CE
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">
                  Chrissy&apos;s Elite Tax Assistant
                </p>
                <p className="text-xs text-green-600">Preview · General help only</p>
                <MockupNote variant="compact" className="mt-1" />
              </div>
            </div>

            <div className="space-y-4 p-5">
              <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-3 text-sm text-gray-700">
                Hi! I can help with common questions about our services,
                documents, and how to get started. What would you like to know?
              </div>

              <div className="flex flex-wrap gap-2">
                {AI_SAMPLE_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled
                    className="cursor-default rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-left text-xs font-medium text-blue-800 opacity-80"
                    aria-label={`Sample question: ${question}`}
                  >
                    {question}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  disabled
                  placeholder="Type a question..."
                  className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-400"
                  aria-label="Chat input preview (disabled)"
                />
                <button
                  type="button"
                  disabled
                  className="rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white opacity-60"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
