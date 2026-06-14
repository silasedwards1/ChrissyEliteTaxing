"use client";

import { FormEvent, useState } from "react";
import MockupNote from "@/components/MockupNote";
import {
  CONTACT_METHOD_OPTIONS,
  FILING_AS_OPTIONS,
  HELP_TYPE_OPTIONS,
  LeadFormData,
  submitLeadRequest,
} from "@/lib/constants";

const initialFormState: LeadFormData = {
  fullName: "",
  phone: "",
  email: "",
  helpType: "",
  filingYears: "",
  filingAs: "",
  contactMethod: "",
  message: "",
};

export default function LeadForm() {
  const [form, setForm] = useState<LeadFormData>(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitLeadRequest(form);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center md:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-navy-900">Request Received</h3>
        <p className="mt-3 text-gray-600">
          Thanks — your request has been received. Chrissy&apos;s Elite Tax will
          follow up with next steps.
        </p>
        <MockupNote variant="compact" className="mt-4 text-center" />
        <button
          type="button"
          onClick={() => {
            setForm(initialFormState);
            setSubmitted(false);
          }}
          className="mt-6 text-sm font-semibold text-blue-700 hover:text-blue-600"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:p-8"
      noValidate
    >
      <MockupNote className="mb-5" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
            Full name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            Phone number <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email address <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="helpType" className="block text-sm font-medium text-gray-700">
            Type of help needed <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="helpType"
            name="helpType"
            required
            value={form.helpType}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Select an option</option>
            {HELP_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="filingYears" className="block text-sm font-medium text-gray-700">
            Filing year(s) involved
          </label>
          <input
            id="filingYears"
            name="filingYears"
            type="text"
            placeholder="e.g. 2023, 2022–2024"
            value={form.filingYears}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="filingAs" className="block text-sm font-medium text-gray-700">
            Are you filing as
          </label>
          <select
            id="filingAs"
            name="filingAs"
            value={form.filingAs}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Select an option</option>
            {FILING_AS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="contactMethod" className="block text-sm font-medium text-gray-700">
            Preferred contact method
          </label>
          <select
            id="contactMethod"
            name="contactMethod"
            value={form.contactMethod}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Select an option</option>
            {CONTACT_METHOD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us a little about your tax situation..."
            value={form.message}
            onChange={handleChange}
            className="mt-1.5 w-full resize-y rounded-xl border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Send My Request"}
      </button>
    </form>
  );
}
