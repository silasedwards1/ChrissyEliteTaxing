# Chrissy's Elite Tax — Landing Page

A mobile-first lead-generation landing page for **Chrissy's Elite Tax**, a professional tax preparation business in Lancaster, TX.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS 4**
- **TypeScript**

## Project Structure

```
src/
├── app/              # Next.js app router (layout, page, globals)
├── components/       # Reusable UI sections
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── TrustBadges.tsx
│   ├── ServiceCard.tsx
│   ├── HowItWorks.tsx
│   ├── AISection.tsx
│   ├── LeadForm.tsx
│   ├── FAQAccordion.tsx
│   ├── Reviews.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── AIAssistantWidget.tsx
└── lib/
    └── constants.ts  # Business data & integration hooks
```

## Future Integrations

The lead form (`LeadForm.tsx`) and AI widget (`AIAssistantWidget.tsx`) are structured for easy connection to:

- Email notifications
- CRM systems
- Google Sheets
- Calendly / Square appointments
- Zapier webhooks
- AI lead qualification

See `submitLeadRequest()` in `src/lib/constants.ts` for the lead submission hook.

## Build for Production

```bash
npm run build
npm start
```
