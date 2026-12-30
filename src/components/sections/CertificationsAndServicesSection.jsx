import { Link } from 'react-router-dom';
import {
  CloudSun,
  Compass,
  Droplets,
  Factory,
  Globe2,
  Leaf,
  Recycle,
  RefreshCw,
  Sprout,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { ROUTES } from '@/constants/routes';
import { CERTIFICATIONS_AND_SERVICES_DATA } from '@/data/home';

const CERT_ICONS = [Recycle, Droplets, Leaf];
const SERVICE_ICONS = [RefreshCw, Sprout, Compass, Globe2, Factory, CloudSun];
const SERVICES = CERTIFICATIONS_AND_SERVICES_DATA.services;

/**
 * Solutions & Services showcase:
 * - Our Certifications: unboxed icon + title + description items linking to /solutions#certifications
 * - Our Services: vertical zigzag timeline alternating left and right down a center green line
 */
export function CertificationsAndServicesSection() {
  return (
    <Section id="certifications-services" surface="mist" spacing="lg">
      <Container size="wide" className="space-y-14">
        {/* Section Title & Description */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#173d2a] sm:text-4xl">
              Solutions &amp; Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground-secondary sm:text-base">
              {CERTIFICATIONS_AND_SERVICES_DATA.servicesDescription}
            </p>
          </div>
        </Reveal>

        {/* Our Certifications (No Rectangular Boxes) */}
        <div className="space-y-6">
          <Reveal>
            <h3 className="text-center font-display text-xl font-bold tracking-tight text-[#173d2a] sm:text-2xl">
              Our Certifications
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CERTIFICATIONS_AND_SERVICES_DATA.certifications.map((cert, idx) => {
              const Icon = CERT_ICONS[idx] || Leaf;
              return (
                <Reveal key={cert.title} delay={idx * 0.06}>
                  <Link
                    to={`${ROUTES.SOLUTIONS}#certifications`}
                    className="group flex flex-col items-center text-center transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c]"
                  >
                    <Icon
                      className="h-10 w-10 text-[#31744c] transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="mt-3 font-display text-base font-semibold leading-snug text-[#173d2a] transition-colors group-hover:text-[#31744c]">
                      {cert.title}
                    </span>
                    <p className="mt-1.5 max-w-xs line-clamp-2 text-xs leading-relaxed text-foreground-secondary">
                      {cert.description}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Our Services: Zigzag Vertical Timeline */}
        <div className="space-y-10">
          <Reveal>
            <h3 className="text-center font-display text-xl font-bold tracking-tight text-[#173d2a] sm:text-2xl">
              Our Services
            </h3>
          </Reveal>

          <div className="relative mx-auto max-w-4xl">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-4 top-2 w-0.5 bg-[#173d2a]/25 md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-8 md:space-y-10">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx] || Compass;
                const isLeft = idx % 2 === 0;

                return (
                  <Reveal key={service.code} delay={idx * 0.06}>
                    <div className="group relative grid grid-cols-1 items-center md:grid-cols-2">
                      {/* Center Node Dot */}
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#173d2a] ring-4 ring-surface-mist transition-all duration-200 group-hover:scale-125 group-hover:bg-[#31744c] md:left-1/2"
                      />

                      {/* Left Slot (Desktop even rows) */}
                      <div
                        className={
                          isLeft
                            ? 'pl-11 md:col-start-1 md:pl-0 md:pr-10 md:text-right'
                            : 'hidden md:block'
                        }
                      >
                        {isLeft && (
                          <Link
                            to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.title)}`}
                            className="inline-flex flex-col items-start gap-1 rounded-lg px-2 py-1.5 transition-colors hover:text-[#31744c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c] md:items-end"
                          >
                            <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-[#173d2a] transition-colors group-hover:text-[#31744c] md:flex-row-reverse">
                              <Icon className="h-4 w-4 shrink-0 text-[#31744c]" aria-hidden="true" />
                              <span>{service.title}</span>
                            </span>
                            <p className="max-w-sm text-xs leading-relaxed text-foreground-secondary">
                              {service.summary}
                            </p>
                          </Link>
                        )}
                      </div>

                      {/* Right Slot (Desktop odd rows, and mobile fallback for all rows) */}
                      <div
                        className={
                          !isLeft
                            ? 'pl-11 md:col-start-2 md:pl-10 md:text-left'
                            : 'hidden'
                        }
                      >
                        {!isLeft && (
                          <Link
                            to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.title)}`}
                            className="inline-flex flex-col items-start gap-1 rounded-lg px-2 py-1.5 transition-colors hover:text-[#31744c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c]"
                          >
                            <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-[#173d2a] transition-colors group-hover:text-[#31744c]">
                              <Icon className="h-4 w-4 shrink-0 text-[#31744c]" aria-hidden="true" />
                              <span>{service.title}</span>
                            </span>
                            <p className="max-w-sm text-xs leading-relaxed text-foreground-secondary">
                              {service.summary}
                            </p>
                          </Link>
                        )}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
