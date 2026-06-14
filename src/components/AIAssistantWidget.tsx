"use client";

import { useState } from "react";
import MockupNote from "@/components/MockupNote";
import { AI_SAMPLE_QUESTIONS } from "@/lib/constants";

/**
 * AIAssistantWidget — placeholder for future AI chatbot integration.
 *
 * INTEGRATION POINT:
 * Replace the mock handlers below with your AI provider (e.g. OpenAI,
 * Anthropic, or a custom API route at /api/chat). The widget can collect:
 *   - Name, Phone, Email
 *   - Service needed, Tax year, Filing situation
 *   - Urgency, Preferred contact method
 *
 * Suggested flow:
 *   1. User opens widget → greet with sample questions
 *   2. AI answers general FAQs (not tax advice)
 *   3. When ready, collect lead fields and POST to submitLeadRequest()
 *   4. Optionally hand off to Calendly / Square / CRM via Zapier webhook
 */
export default function AIAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-[1px] md:hidden"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="fixed bottom-20 right-4 z-[70] md:bottom-6 md:right-6">
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-widget-title"
            className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl md:w-96"
          >
            <div className="flex items-center justify-between border-b border-gray-100 bg-navy-900 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-navy-950">
                  CE
                </div>
                <div>
                  <p id="ai-widget-title" className="text-sm font-semibold text-white">
                    Tax Help Assistant
                  </p>
                  <p className="text-xs text-blue-200">Preview · General info only</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close assistant"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="max-h-80 space-y-3 overflow-y-auto p-4">
              <div className="rounded-2xl rounded-bl-sm bg-gray-100 px-3 py-2.5 text-sm text-gray-700">
                Hi! I can answer common questions about our services and help
                you request tax help. How can I assist you today?
              </div>

              <p className="text-xs font-medium text-gray-500">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {AI_SAMPLE_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => {
                      // TODO: Connect to AI chatbot — send question to /api/chat
                      console.info("[AIAssistantWidget] Sample question:", question);
                    }}
                    className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-left text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100"
                  >
                    {question}
                  </button>
                ))}
              </div>

              <p className="rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
                This assistant provides general information only — not
                professional tax advice.
              </p>
              <MockupNote variant="compact" />
            </div>

            <div className="border-t border-gray-100 p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask a general question..."
                  className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  aria-label="Type your question"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      // TODO: Connect to AI chatbot API
                      console.info("[AIAssistantWidget] User message:", e.currentTarget.value);
                    }
                  }}
                />
                <button
                  type="button"
                  className="rounded-xl bg-navy-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                  aria-label="Send message"
                  onClick={() => {
                    // TODO: Connect to AI chatbot API
                  }}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </div>
              <a
                href="#request-help"
                onClick={() => setIsOpen(false)}
                className="mt-2 block text-center text-xs font-semibold text-blue-700 hover:text-blue-600"
              >
                Or request tax help directly →
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg transition-all hover:scale-105 hover:bg-navy-800 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close tax help assistant" : "Open tax help assistant"}
        >
          {isOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
