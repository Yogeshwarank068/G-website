import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { EXTERNAL_PORTALS, FOOTER_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { CERTIFICATIONS_AND_SERVICES_DATA } from '@/data/home';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

const FOOTER_EVENT_TITLES = [
  'CII Indian Green Champions League 2026',
  'CII GreenCo Summit 2026',
  'Environmental Best Practices Award 2026',
  'Waste Management Summit 2026',
];

/**
 * Institutional footer featuring larger unboxed CII & GreenCo logos (no company name text),
 * aligned navigation, official portals, a dedicated Social section, and an icon-only top button.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const { isEnabled, scrollTo } = useSmoothScroll();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (isEnabled) {
      scrollTo(0, { duration: 0.65 });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#163022] via-[#1B3A28] to-[#0E2016] pb-10 pt-16 text-white">
      {/* Atmospheric Layered Silk Wave Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#2B5E40]/35 blur-3xl" />
        <div className="absolute right-0 top-10 h-80 w-96 rounded-full bg-[#245338]/30 blur-3xl" />
        <svg
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          className="h-full w-full opacity-90"
        >
          <path
            d="M0,110 C280,220 620,-20 1040,120 C1240,186 1360,90 1440,55 L1440,540 L0,540 Z"
            fill="#142C1F"
            fillOpacity="0.45"
          />
          <path
            d="M0,330 C320,170 760,440 1160,250 C1300,185 1390,210 1440,245 L1440,540 L0,540 Z"
            fill="#1D422C"
            fillOpacity="0.38"
          />
          <path
            d="M0,455 C420,365 860,515 1440,395 L1440,540 L0,540 Z"
            fill="#0B1911"
            fillOpacity="0.6"
          />
        </svg>
      </div>

      <Container size="wide" className="relative z-10 mx-auto max-w-[1600px] space-y-12 px-4 sm:px-6 min-[1440px]:px-10">
        {/* Top Row: Brand Column (full row < xl so logos never overlap, side-by-side >= xl) + 4 Link Columns */}
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-12 xl:gap-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center xl:col-span-3 xl:pt-1">
            <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <a
                href={EXTERNAL_PORTALS.CII_HOME}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Confederation of Indian Industry (CII) Official Website"
                className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <img
                  src="/logos/cii-logo.png"
                  alt="Confederation of Indian Industry"
                  width={200}
                  height={62}
                  className="h-12 w-auto object-contain brightness-0 invert sm:h-14"
                />
              </a>
              <span className="h-10 w-px bg-white/25 sm:h-12" aria-hidden="true" />
              <Link
                to={ROUTES.HOME}
                aria-label="CII GreenCo Rating System Home"
                className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <img
                  src="/logos/greenco-logo.png"
                  alt="GreenCo"
                  width={64}
                  height={64}
                  className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                />
              </Link>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-white/70 sm:text-sm">
              CII-Sohrabji Godrej Green Business Centre — Advancing holistic environmental
              sustainability across Indian industry.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 xl:col-span-9 xl:grid-cols-[0.75fr_1.15fr_1.1fr_1.25fr] xl:gap-8">
            <nav aria-label="Footer Navigation" className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
                Navigation
              </p>
              <ul className="space-y-2">
                {FOOTER_NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
                Events
              </p>
              <ul className="space-y-2">
                {FOOTER_EVENT_TITLES.map((title) => (
                  <li key={title}>
                    <Link
                      to={`${ROUTES.EVENTS}#calendar`}
                      className="text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
                Services
              </p>
              <ul className="space-y-2">
                {CERTIFICATIONS_AND_SERVICES_DATA.services.map((service) => (
                  <li key={service.code}>
                    <Link
                      to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.title)}`}
                      className="text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
                  Certifications
                </p>
                <ul className="space-y-2">
                  {CERTIFICATIONS_AND_SERVICES_DATA.certifications.map((cert) => (
                    <li key={cert.title}>
                      <Link
                        to={`${ROUTES.SOLUTIONS}#certifications`}
                        className="text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                      >
                        {cert.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
                  Social
                </p>
                <ul className="space-y-2">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors duration-fast hover:text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                      >
                        <span>{social.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (Centered) */}
        <div className="flex items-center justify-center border-t border-white/10 pt-6 text-center text-xs text-white/65">
          <p>
            &copy; {currentYear} {siteConfig.organization}. All rights reserved.
          </p>
        </div>
      </Container>

      {/* Floating Scroll-to-Top Arrow (Shown when scrolled down) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4ADE80]/50 bg-[#0E2016]/90 text-[#4ADE80] shadow-lg backdrop-blur-md transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
