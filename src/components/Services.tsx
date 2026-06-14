import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
            Our Services
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-navy-900 md:text-3xl"
          >
            Professional Tax Support for Every Situation
          </h2>
          <p className="mt-3 text-gray-600">
            From everyday filing to complex catch-up situations, we provide
            clear, patient guidance every step of the way.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <ServiceCard
                title={service.title}
                description={service.description}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
