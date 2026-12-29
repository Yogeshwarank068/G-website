import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronRight, ExternalLink, Mail, Phone } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { DROPDOWN_TRANSITION } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Click-only section-wise mega-menu dropdown.
 * Portaled to document.body so it sits cleanly above the hero and blurs the video behind it.
 */
export function NavDropdown({ item, onOpenChange }) {
  const { pathname } = useLocation();
  const [openAtPath, setOpenAtPath] = useState(null);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const containerRef = useRef(null);
  const menuPanelRef = useRef(null);
  const menuId = useId();

  const sections = item.sections ?? (item.children ? [{ title: null, items: item.children }] : []);
  const allPaths = sections.flatMap((s) => s.items.map((c) => c.path?.split('#')[0]).filter(Boolean));
  const isOpen = openAtPath === pathname;
  const isRouteActive = pathname === item.path || allPaths.includes(pathname);
  const safeIdx = activeSectionIdx < sections.length ? activeSectionIdx : 0;
  const activeSection = sections[safeIdx];

  const closeMenu = () => {
    setOpenAtPath(null);
  };

  const handleToggleClick = () => {
    if (isOpen) {
      closeMenu();
    } else {
      setActiveSectionIdx(0);
      setOpenAtPath(pathname);
    }
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      const clickedTrigger = containerRef.current?.contains(event.target);
      const clickedPanel = menuPanelRef.current?.contains(event.target);
      if (!clickedTrigger && !clickedPanel) {
        setOpenAtPath(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenAtPath(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    onOpenChange?.(item.label, isOpen);
    return () => {
      if (isOpen) {
        onOpenChange?.(item.label, false);
      }
    };
  }, [isOpen, item.label, onOpenChange]);

  const dropdownLayer = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blurred video/page backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenu}
            className="fixed inset-x-0 bottom-0 top-[74px] z-40 bg-black/35 backdrop-blur-md"
          />

          <motion.div
            ref={menuPanelRef}
            id={menuId}
            role="menu"
            data-lenis-prevent
            aria-label={`${item.label} submenu`}
            initial={DROPDOWN_TRANSITION.initial}
            animate={DROPDOWN_TRANSITION.animate}
            exit={DROPDOWN_TRANSITION.exit}
            transition={DROPDOWN_TRANSITION.transition}
            className="fixed inset-x-0 top-[74px] z-50 border-y border-black/10 bg-white/90 shadow-2xl backdrop-blur-xl"
          >
            <div className="max-h-[80vh] overflow-y-auto py-10">
              <Container size="wide">
                {item.contacts ? (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {item.contacts.map((person) => (
                      <div
                        key={person.email}
                        className="border-l-2 border-primary/70 pl-4"
                      >
                        <p className="font-display text-base font-bold text-forest">
                          {person.name}
                        </p>
                        <div className="mt-2.5 space-y-1.5 text-sm">
                          <a
                            href={`mailto:${person.email}`}
                            role="menuitem"
                            onClick={closeMenu}
                            className="flex items-center gap-2 text-neutral-800 transition-colors hover:text-forest"
                          >
                            <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                            <span className="truncate">{person.email}</span>
                          </a>
                          <a
                            href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                            role="menuitem"
                            onClick={closeMenu}
                            className="flex items-center gap-2 text-neutral-800 transition-colors hover:text-forest"
                          >
                            <Phone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                            <span>{person.phone}</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid min-h-[240px] grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Left Rail: Click-Only Section Tabs */}
                  <div className="flex flex-col gap-1 border-black/10 lg:col-span-3 lg:border-r lg:pr-6">
                    {sections.map((section, idx) => {
                      const active = idx === safeIdx;
                      return (
                        <button
                          key={section.title || idx}
                          type="button"
                          onClick={() => setActiveSectionIdx(idx)}
                          className={cn(
                            'flex w-full items-center justify-between px-3 py-3 text-left text-[15px] font-semibold transition-colors',
                            active
                              ? 'border-l-2 border-primary text-forest'
                              : 'text-neutral-700 hover:text-forest'
                          )}
                        >
                          <span>{section.title}</span>
                          <ChevronRight
                            className={cn(
                              'h-4 w-4 transition-transform',
                              active ? 'translate-x-0.5 text-primary' : 'opacity-40'
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Center Area: Clean Simple Section Links */}
                  <div className="lg:col-span-6">
                    {activeSection && (
                      <div className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                        {activeSection.items.map((child) =>
                          child.external ? (
                            <a
                              key={child.label}
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              role="menuitem"
                              onClick={closeMenu}
                              className="group flex items-center justify-between gap-2 border-b border-transparent py-2.5 text-[15px] font-medium text-neutral-900 transition-colors duration-fast hover:border-primary/40 hover:text-forest"
                            >
                              <span>{child.label}</span>
                              <ExternalLink
                                className="h-3.5 w-3.5 shrink-0 text-neutral-500"
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <Link
                              key={child.label}
                              to={child.path}
                              role="menuitem"
                              onClick={closeMenu}
                              className="group flex items-center justify-between gap-2 border-b border-transparent py-2.5 text-[15px] font-medium text-neutral-900 transition-colors duration-fast hover:border-primary/40 hover:text-forest"
                            >
                              <span>{child.label}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                                aria-hidden="true"
                              />
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right Area: Clean Featured Card */}
                  {item.featured && (
                    <div className="border-l-0 lg:col-span-3 lg:border-l-2 lg:border-primary/60 lg:pl-6">
                      <p className="mb-3 font-display text-sm font-bold text-neutral-900">
                        Featured
                      </p>
                      <Link
                        to={item.featured.path}
                        onClick={closeMenu}
                        className="group block overflow-hidden transition-opacity duration-fast hover:opacity-90"
                      >
                        <div className="h-36 w-full overflow-hidden">
                          <img
                            src={item.featured.image}
                            alt={item.featured.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="pt-3">
                          <p className="font-display text-sm font-bold leading-snug text-forest">
                            {item.featured.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-700">
                            {item.featured.subtitle}
                          </p>
                        </div>
                      </Link>
                    </div>
                  )}
                  </div>
                )}
              </Container>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={handleToggleClick}
        className={cn(
          'group relative inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 text-[15px] font-medium text-neutral-900 transition-colors duration-fast ease-standard hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          (isRouteActive || isOpen) && 'font-semibold text-forest'
        )}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 shrink-0 transition-transform duration-fast ease-standard',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
        {/* Hover & Active Progress Bar */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-3.5 bottom-0.5 h-[2px] origin-left bg-primary transition-transform duration-300 ease-out',
            isOpen || isRouteActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          )}
        />
      </button>

      {typeof document !== 'undefined' ? createPortal(dropdownLayer, document.body) : dropdownLayer}
    </div>
  );
}
