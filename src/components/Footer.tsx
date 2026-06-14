import {
  EMAIL,
  EMAIL_HREF,
  LOCATION,
  NAV_LINKS,
  PHONE,
  PHONE_HREF,
} from "@/lib/constants";
import MockupNote from "@/components/MockupNote";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-navy-900">
              Chrissy&apos;s Elite Tax
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Individual &amp; Business Tax Preparation
            </p>
            <p className="mt-1 text-sm text-gray-600">{LOCATION}</p>
            <a
              href={PHONE_HREF}
              className="mt-3 inline-block text-sm font-semibold text-blue-700 hover:text-blue-600"
            >
              {PHONE}
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-sm font-semibold text-navy-900">Quick Links</p>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-600 transition-colors hover:text-navy-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-navy-900">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>
                <a href={PHONE_HREF} className="hover:text-navy-900">
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={EMAIL_HREF} className="hover:text-navy-900">
                  {EMAIL}
                </a>
              </li>
              <li>{LOCATION}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-8">
          <MockupNote className="mb-4" />
          <p className="text-xs leading-relaxed text-gray-500">
            Information on this website is for general informational purposes
            only and does not constitute tax, legal, or financial advice. Please
            consult with a qualified tax professional about your specific
            situation.
          </p>
          <p className="mt-4 text-xs text-gray-400">
            &copy; {currentYear} Chrissy&apos;s Elite Tax. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
