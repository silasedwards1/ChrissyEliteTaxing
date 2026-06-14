export const PHONE = "(214) 916-1888";
export const PHONE_HREF = "tel:+12149161888";
export const EMAIL = "info@chrissyelitetax.com";
export const EMAIL_HREF = "mailto:info@chrissyelitetax.com";
export const LOCATION = "Lancaster, TX";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
] as const;

export const TRUST_BADGES = [
  { label: "25+ Years Experience", icon: "years" },
  { label: "5.0-Star Rated", icon: "star" },
  { label: "Virtual Tax Prep Available", icon: "virtual" },
  { label: "Individual & Business Filing", icon: "filing" },
] as const;

export const PAIN_POINTS = [
  {
    title: "I haven't filed in years",
    description:
      "Catch-up filings can feel overwhelming. We help you understand your options and take the next step with clarity.",
  },
  {
    title: "I'm self-employed",
    description:
      "Schedule C and self-employment taxes require careful attention. We guide you through what to gather and how to file.",
  },
  {
    title: "I own a small business",
    description:
      "From sole proprietors to small business returns, we provide professional support tailored to your business structure.",
  },
  {
    title: "I received an IRS notice",
    description:
      "An IRS letter can be stressful. We help you understand what it means and what steps may be needed next.",
  },
  {
    title: "I need to amend a return",
    description:
      "If something changed after you filed, an amended return may be appropriate. We'll walk you through the process.",
  },
  {
    title: "I want virtual tax help",
    description:
      "Work with us from anywhere. Virtual tax preparation is available across all 50 states.",
  },
] as const;

export const SERVICES = [
  {
    title: "Individual Tax Preparation",
    description:
      "Personal tax filing with clear guidance on deductions, credits, and compliance — so you know what to expect.",
  },
  {
    title: "Business Tax Preparation",
    description:
      "Professional support for small business returns, helping you stay organized and compliant throughout the year.",
  },
  {
    title: "Self-Employed / Schedule C Filing",
    description:
      "Specialized help for freelancers, contractors, and gig workers who need accurate Schedule C reporting.",
  },
  {
    title: "Prior-Year Returns",
    description:
      "Behind on filing? We help clients catch up on past tax years and understand what may be required.",
  },
  {
    title: "Amended Tax Returns",
    description:
      "If your situation changed after filing, we can help you determine whether an amendment is needed.",
  },
  {
    title: "IRS Compliance Assistance",
    description:
      "Guidance when you receive notices or need help understanding IRS correspondence and next steps.",
  },
  {
    title: "Virtual Tax Preparation",
    description:
      "Secure, convenient tax prep from anywhere in the U.S. — no office visit required.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Tell Us What You Need",
    description:
      "Answer a few quick questions so we understand your tax situation.",
  },
  {
    step: 2,
    title: "Get Matched With the Right Help",
    description:
      "Whether you need individual, business, prior-year, or virtual tax prep, we'll guide you to the right next step.",
  },
  {
    step: 3,
    title: "Prepare Your Documents",
    description:
      "We'll let you know what documents are needed before your appointment or virtual filing.",
  },
  {
    step: 4,
    title: "File With Confidence",
    description:
      "Get professional support designed to help you stay compliant and reduce stress.",
  },
] as const;

export const AI_SAMPLE_QUESTIONS = [
  "Do you help with prior-year tax returns?",
  "Can you help if I owe the IRS?",
  "Do you work with self-employed clients?",
  "What documents do I need?",
  "Can I do my taxes virtually?",
] as const;

export const FAQ_ITEMS = [
  {
    question: "Do you help with prior-year tax returns?",
    answer:
      "Yes. We regularly assist clients who need to file returns for previous tax years. We'll discuss your situation and outline the documents and steps involved.",
  },
  {
    question: "Can you help if I haven't filed in a few years?",
    answer:
      "Yes. Many clients come to us after missing one or more filing years. We help you understand what may be needed to get back on track.",
  },
  {
    question: "Do you prepare business taxes?",
    answer:
      "Yes. We prepare taxes for small businesses, including sole proprietors and other common business structures.",
  },
  {
    question: "Do you help self-employed and Schedule C filers?",
    answer:
      "Absolutely. Self-employed clients, freelancers, and contractors are a core part of what we do, including Schedule C preparation.",
  },
  {
    question: "Can I file virtually if I'm not in Texas?",
    answer:
      "Yes. Virtual tax preparation is available to clients in all 50 states. You don't need to visit our Lancaster office.",
  },
  {
    question: "What documents do I need to get started?",
    answer:
      "It depends on your situation, but common items include W-2s, 1099s, income records, prior-year returns, and business expense documentation. We'll provide a tailored checklist after learning about your needs.",
  },
  {
    question: "Can you help with amended returns?",
    answer:
      "Yes. If something changed after you filed — such as income, deductions, or filing status — we can help determine if an amended return is appropriate.",
  },
  {
    question: "Can you help if I owe the IRS?",
    answer:
      "We can help you understand your tax situation and discuss general options. Specific resolution strategies depend on your circumstances and should be reviewed with a qualified tax professional.",
  },
  {
    question: "How do I request an appointment or callback?",
    answer:
      "You can call us at (214) 916-1888, fill out the Request Tax Help form on this page, or use the contact options below. We'll follow up with next steps.",
  },
] as const;

export const REVIEWS = [
  {
    quote:
      "Chrissy made a stressful tax situation feel manageable and clear.",
    highlight: "Clear guidance",
  },
  {
    quote: "Professional, knowledgeable, and patient throughout the process.",
    highlight: "Patient & knowledgeable",
  },
  {
    quote: "Helped with past filings and made the process smooth.",
    highlight: "Catch-up filing support",
  },
  {
    quote: "Trusted by clients year after year.",
    highlight: "Long-term trust",
  },
] as const;

export const HELP_TYPE_OPTIONS = [
  { value: "individual", label: "Individual tax prep" },
  { value: "business", label: "Business tax prep" },
  { value: "self-employed", label: "Self-employed / Schedule C" },
  { value: "prior-year", label: "Prior-year return" },
  { value: "amended", label: "Amended return" },
  { value: "irs-compliance", label: "IRS notice / compliance help" },
  { value: "virtual", label: "Virtual tax prep" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const FILING_AS_OPTIONS = [
  { value: "individual", label: "Individual" },
  { value: "self-employed", label: "Self-employed" },
  { value: "small-business", label: "Small business" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const CONTACT_METHOD_OPTIONS = [
  { value: "phone", label: "Phone" },
  { value: "text", label: "Text" },
  { value: "email", label: "Email" },
] as const;

export type LeadFormData = {
  fullName: string;
  phone: string;
  email: string;
  helpType: string;
  filingYears: string;
  filingAs: string;
  contactMethod: string;
  message: string;
};

/**
 * Future integration point for lead submissions.
 * Connect to: email notifications, CRM, Google Sheets, Calendly,
 * Square appointments, Zapier, or AI lead qualification.
 */
export async function submitLeadRequest(
  data: LeadFormData
): Promise<{ success: boolean }> {
  // Placeholder — replace with API route or third-party integration
  console.info("[LeadForm] Submission ready for integration:", data);
  return { success: true };
}
