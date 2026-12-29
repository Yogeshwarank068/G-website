import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ExternalLink, Menu, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { NavDropdown } from '@/components/navigation/NavDropdown';
import { NavItem } from '@/components/navigation/NavItem';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

/**
 * Shared header starting as a translucent white frosted bar with dark text over the hero
 * and transitioning to solid pure white after scrolling.
 */
export function Header() {
  const { pathname } = useLocation();
  const isHomeHero = pathname === ROUTES.HOME;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleDropdownOpenChange = useCallback((label, isOpen) => {
    setOpenDropdown((prev) => {
      if (isOpen) return label;
      return prev === label ? null : prev;
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const onScroll = () => {
      const scrolled = window.scrollY > 48;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const isAnyDropdownOpen = Boolean(openDropdown);
  const isTopTranslucent = isHomeHero && !isScrolled && !isAnyDropdownOpen;

  return (
    <>
      <header
        data-header-mode={
          isAnyDropdownOpen ? 'solid-white' : isTopTranslucent ? 'translucent-white' : 'solid-white'
        }
        className={cn(
          'z-40 transition-all duration-base ease-standard',
          isHomeHero ? 'fixed inset-x-0 top-0' : 'sticky top-0',
          isAnyDropdownOpen
            ? 'border-b border-border bg-white shadow-sm'
            : isTopTranslucent
              ? 'border-b border-black/10 bg-white/45 backdrop-blur-[2px]'
              : 'border-b border-border bg-white/60 backdrop-blur-md shadow-sm'
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to main content
        </a>

        <Container size="wide" className="flex h-[74px] items-center justify-between gap-6">
          <div className="flex items-center gap-6 lg:gap-8">
            {/* Mobile & Desktop: Crisp CII & GreenCo Logos */}
            <div className="inline-flex shrink-0 items-center gap-3.5 py-1">
              <a
                href={EXTERNAL_PORTALS.CII_HOME}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Confederation of Indian Industry (CII) Official Website"
                className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src="/logos/cii-logo.png"
                  alt="Confederation of Indian Industry"
                  width={140}
                  height={44}
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </a>
              <span className="h-8 w-px bg-neutral-300" aria-hidden="true" />
              <Link
                to={ROUTES.HOME}
                onClick={closeMenu}
                aria-label="CII GreenCo Rating System Home"
                className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src="/logos/greenco-logo.png"
                  alt="GreenCo"
                  width={48}
                  height={48}
                  className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                />
              </Link>
            </div>

            <nav aria-label="Primary Navigation" className="hidden items-center gap-2 lg:flex">
              {PRIMARY_NAV_ITEMS.map((item) =>
                item.contacts || item.sections || item.children ? (
                  <NavDropdown
                    key={item.label}
                    item={item}
                    onOpenChange={handleDropdownOpenChange}
                  />
                ) : (
                  <NavItem key={item.label} to={item.path} label={item.label} />
                )
              )}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Button
              asChild
              size="sm"
              className="hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm lg:inline-flex"
            >
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Apply for GreenCo Rating
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-none text-neutral-900 hover:bg-black/5 lg:hidden"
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
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={closeMenu} />
    </>
  );
}
