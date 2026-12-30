import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DRAWER_TRANSITION } from '@/constants/motion';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';

/**
 * 3-level drill-down mobile navigation drawer (Main Menu -> Pillar -> Section)
 * with sharp square corners (no border-radius) and zero hover-reveal behavior.
 */
export function MobileMenu({ isOpen, onClose }) {
  const [selectedPillarIdx, setSelectedPillarIdx] = useState(null);
  const [selectedSectionIdx, setSelectedSectionIdx] = useState(null);

  const handleClose = () => {
    setSelectedPillarIdx(null);
    setSelectedSectionIdx(null);
    onClose();
  };

  const activePillar =
    selectedPillarIdx !== null ? PRIMARY_NAV_ITEMS[selectedPillarIdx] : null;
  const sections = activePillar?.sections ?? (activePillar?.items ? [{ title: activePillar.label, items: activePillar.items }] : []);
  const activeSection =
    selectedSectionIdx !== null ? sections[selectedSectionIdx] : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          initial={DRAWER_TRANSITION.initial}
          animate={DRAWER_TRANSITION.animate}
          exit={DRAWER_TRANSITION.exit}
          transition={DRAWER_TRANSITION.transition}
          className="fixed inset-x-0 bottom-0 top-[74px] z-50 flex flex-col justify-between overflow-y-auto border-t border-border bg-white text-neutral-900 shadow-2xl min-[1180px]:hidden"
        >
          <div className="flex-1 px-6 py-6">
            {/* Level 1: Top-Level Pillars & Contact Desk */}
            {activePillar === null && (
              <div className="flex flex-col divide-y divide-border/70">
                {PRIMARY_NAV_ITEMS.map((item, idx) =>
                  item.contacts || item.sections || item.children || item.items ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setSelectedPillarIdx(idx);
                        setSelectedSectionIdx(null);
                      }}
                      className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-neutral-900 transition-colors hover:text-forest"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-5 w-5 text-neutral-500" aria-hidden="true" />
                    </button>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={handleClose}
                      className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-neutral-900 transition-colors hover:text-forest"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-5 w-5 text-primary/70" aria-hidden="true" />
                    </Link>
                  )
                )}
              </div>
            )}

            {/* Level 2: Contact Desk Direct Details (Name, Email, Phone Only) */}
            {activePillar !== null && activePillar.contacts && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => setSelectedPillarIdx(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-forest"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Main menu</span>
                </button>

                <div className="border-b border-border pb-3">
                  <p className="font-display text-2xl font-bold tracking-tight text-forest">
                    {activePillar.label}
                  </p>
                </div>

                <div className="flex flex-col divide-y divide-border/70">
                  {activePillar.contacts.map((person) => (
                    <div key={person.email} className="py-4">
                      <p className="font-display text-base font-bold text-forest">{person.name}</p>
                      <div className="mt-2 space-y-1.5 text-sm">
                        <a
                          href={`mailto:${person.email}`}
                          onClick={handleClose}
                          className="flex items-center gap-2 text-neutral-800 hover:text-forest"
                        >
                          <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{person.email}</span>
                        </a>
                        <a
                          href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                          onClick={handleClose}
                          className="flex items-center gap-2 text-neutral-800 hover:text-forest"
                        >
                          <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{person.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Level 2: Direct Links for Flat Dropdown Menus (items array) */}
            {activePillar !== null && !activePillar.contacts && !activePillar.sections && activePillar.items && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => setSelectedPillarIdx(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-[#31744c]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Main menu</span>
                </button>

                <div className="border-b border-border pb-3">
                  <p className="font-display text-2xl font-bold tracking-tight text-[#173d2a]">
                    {activePillar.label}
                  </p>
                </div>

                <div className="flex flex-col divide-y divide-border/50">
                  {activePillar.items.map((child) =>
                    child.path ? (
                      <Link
                        key={child.label}
                        to={child.path}
                        onClick={handleClose}
                        className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#173d2a] transition-colors hover:text-[#31744c]"
                      >
                        <span>{child.label}</span>
                        <ArrowRight className="h-4 w-4 text-[#31744c]" aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        key={child.label}
                        href={child.href ?? '#'}
                        target={child.href?.startsWith('http') ? '_blank' : undefined}
                        rel={child.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                        onClick={handleClose}
                        className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#173d2a] transition-colors hover:text-[#31744c]"
                      >
                        <span>{child.label}</span>
                        <ExternalLink className="h-4 w-4 text-[#31744c]" aria-hidden="true" />
                      </a>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Level 2: Pillar Sections */}
            {activePillar !== null && !activePillar.contacts && activePillar.sections && activeSection === null && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => setSelectedPillarIdx(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-forest"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Main menu</span>
                </button>

                <div className="border-b border-border pb-3">
                  <p className="font-display text-2xl font-bold tracking-tight text-forest">
                    {activePillar.label}
                  </p>
                  {activePillar.path && (
                    <Link
                      to={activePillar.path}
                      onClick={handleClose}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-forest"
                    >
                      <span>Explore {activePillar.label} overview</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className="flex flex-col divide-y divide-border/70">
                  {sections.map((section, idx) => (
                    <button
                      key={section.title || idx}
                      type="button"
                      onClick={() => setSelectedSectionIdx(idx)}
                      className="flex w-full items-center justify-between py-3.5 text-left text-base font-medium text-neutral-900 transition-colors hover:text-forest"
                    >
                      <span>{section.title}</span>
                      <ChevronRight className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Level 3: Section Links */}
            {activePillar !== null && activeSection !== null && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => setSelectedSectionIdx(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-forest"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{activePillar.label}</span>
                </button>

                <div className="border-b border-border pb-3">
                  <p className="font-display text-2xl font-bold tracking-tight text-forest">
                    {activeSection.title}
                  </p>
                </div>

                <div className="flex flex-col divide-y divide-border/50">
                  {activeSection.items.map((child) =>
                    child.external || child.href ? (
                      <a
                        key={child.label}
                        href={child.href ?? '#'}
                        target={child.href?.startsWith('http') ? '_blank' : undefined}
                        rel={child.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                        onClick={handleClose}
                        className="flex items-center justify-between py-3.5 text-[15px] font-medium text-neutral-900 transition-colors hover:text-forest"
                      >
                        <span>{child.label}</span>
                        <ExternalLink className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        key={child.label}
                        to={child.path}
                        onClick={handleClose}
                        className="flex items-center justify-between py-3.5 text-[15px] font-medium text-neutral-900 transition-colors hover:text-forest"
                      >
                        <span>{child.label}</span>
                        <ArrowRight className="h-4 w-4 text-primary/70" aria-hidden="true" />
                      </Link>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Pinned Bottom CTA (pill border-radius matching Apply button) */}
          <div className="border-t border-border bg-surface-mist/60 px-6 py-4">
            <Button asChild className="w-full rounded-full font-semibold">
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Apply for GreenCo Rating
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
