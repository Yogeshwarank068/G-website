import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Menu, X } from 'lucide-react';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { Container } from '@/components/layout/Container';
import { NavDropdown } from '@/components/navigation/NavDropdown';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';

/**
 * Sticky white navigation bar with CII & GreenCo branding, 6 click-only dropdown menus
 * spaced comfortably across the row, a smooth green scroll progress bar, and a
 * hamburger menu below 1180px.
 */
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!openDropdown) return undefined;

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        data-header-mode="solid-white"
        className="sticky top-0 z-40 w-full border-b border-[#173d2a]/10 bg-white shadow-sm"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#31744c] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <Container
          size="wide"
          className="flex h-[74px] items-center justify-between gap-2 px-4 sm:px-6 min-[1280px]:gap-4 min-[1440px]:gap-6 min-[1440px]:px-10"
        >
          {/* CII & GreenCo Logos */}
          <div className="inline-flex shrink-0 items-center gap-2.5 py-1 min-[1280px]:gap-3">
            <a
              href={EXTERNAL_PORTALS.CII_HOME}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Confederation of Indian Industry (CII) Official Website"
              className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c]"
            >
              <img
                src="/logos/cii.png"
                alt="Confederation of Indian Industry"
                width={140}
                height={44}
                className="h-8 w-auto object-contain min-[1280px]:h-9 min-[1440px]:h-10"
              />
            </a>
            <span className="h-6 w-px bg-[#173d2a]/20 min-[1280px]:h-7" aria-hidden="true" />
            <Link
              to={ROUTES.HOME}
              onClick={closeMenu}
              aria-label="CII GreenCo Rating System Home"
              className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c]"
            >
              <img
                src="/logos/greenco-logo.png"
                alt="GreenCo"
                width={44}
                height={44}
                className="h-8 w-8 object-contain min-[1280px]:h-9 min-[1280px]:w-9 min-[1440px]:h-10 min-[1440px]:w-10"
              />
            </Link>
          </div>

          {/* Desktop 6-Menu Navigation (>= 1180px) with breathable spacing */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 min-[1180px]:flex min-[1280px]:gap-1 min-[1440px]:gap-4"
          >
            {PRIMARY_NAV_ITEMS.map((item, idx) => (
              <NavDropdown
                key={item.label}
                item={item}
                isOpen={openDropdown === item.label}
                onToggle={() =>
                  setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                }
                onClose={() => setOpenDropdown(null)}
                alignRight={idx >= PRIMARY_NAV_ITEMS.length - 2}
              />
            ))}
          </nav>

          {/* Desktop CTA (>= 1180px) & Hamburger Menu Trigger (< 1180px) */}
          <div className="flex shrink-0 items-center gap-2">
            <Button
              asChild
              size="sm"
              className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#31744c] px-3 py-2 text-[12px] font-semibold text-white shadow-sm hover:bg-[#173d2a] min-[1180px]:inline-flex min-[1280px]:px-3.5 min-[1280px]:text-[12.5px] min-[1440px]:px-5 min-[1440px]:py-2.5 min-[1440px]:text-[13.5px]"
            >
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Apply for GreenCo Rating
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-none text-[#173d2a] hover:bg-[#31744c]/10 min-[1180px]:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </Container>

        <ScrollProgressBar />
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={closeMenu} />
    </>
  );
}
