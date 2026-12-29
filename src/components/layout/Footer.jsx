import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { EXTERNAL_PORTALS, FOOTER_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

const PORTAL_LINKS = [
  { label: 'GreenCo Assessment Portal', href: EXTERNAL_PORTALS.PORTAL_LOGIN },
  { label: 'GreenCo E-Learning', href: EXTERNAL_PORTALS.ELEARNING },
  { label: 'Environmental Best Practices Award', href: EXTERNAL_PORTALS.ENV_AWARD },
  { label: 'CII GreenCo Summit 2026', href: EXTERNAL_PORTALS.GREENCO_SUMMIT },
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

      <Container size="wide" className="relative z-10 space-y-12">
        {/* Top Row: Larger Unboxed Logos Only + Navigation + Portals + Social */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-10 xl:gap-16">
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-6">
              <a
                href={EXTERNAL_PORTALS.CII_HOME}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Confederation of Indian Industry (CII) Official Website"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <img
                  src="/logos/cii-logo.png"
                  alt="Confederation of Indian Industry"
                  width={220}
                  height={68}
                  className="h-16 w-auto object-contain brightness-0 invert sm:h-20"
                />
              </a>
              <span className="h-12 w-px bg-white/25 sm:h-14" aria-hidden="true" />
              <Link
                to={ROUTES.HOME}
                aria-label="CII GreenCo Rating System Home"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <img
                  src="/logos/greenco-logo.png"
                  alt="GreenCo"
                  width={80}
                  height={80}
                  className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                />
              </Link>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              Navigation
            </p>
            <ul className="space-y-2.5">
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
              Official Portals & Summits
            </p>
            <ul className="space-y-2.5">
              {PORTAL_LINKS.map((portal) => (
                <li key={portal.href}>
                  <a
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span>{portal.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              Social
            </p>
            <ul className="space-y-2.5">
              {siteConfig.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors duration-fast hover:text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex items-center justify-between border-t border-white/10 pt-6 text-xs text-white/65">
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
