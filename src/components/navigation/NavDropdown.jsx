import { useId } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { DROPDOWN_TRANSITION } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Click-only desktop navigation dropdown.
 * Hover fills a 3px green bar (#31744c) from left to right (0.35s) without opening the menu;
 * the bar stays filled while the dropdown is open.
 */
export function NavDropdown({ item, isOpen, onToggle, onClose }) {
  const menuId = useId();
  const links = item.items ?? item.children ?? [];

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={onToggle}
        className={cn(
          'group relative inline-flex items-center gap-1 whitespace-nowrap px-1.5 py-2 text-[12px] font-medium text-[#173d2a] transition-colors duration-200 hover:text-[#31744c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c] min-[1280px]:px-2 min-[1280px]:text-[13px] min-[1440px]:px-3 min-[1440px]:text-[14px]',
          isOpen && 'font-semibold text-[#31744c]'
        )}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={cn(
            'h-3 w-3 shrink-0 text-[#31744c] transition-transform duration-200 min-[1280px]:h-3.5 min-[1280px]:w-3.5',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-x-0 bottom-0 top-[74px] z-40 bg-black/20 backdrop-blur-[2px]"
            />

            <motion.div
              id={menuId}
              role="menu"
              aria-label={`${item.label} submenu`}
              initial={DROPDOWN_TRANSITION.initial}
              animate={DROPDOWN_TRANSITION.animate}
              exit={DROPDOWN_TRANSITION.exit}
              transition={DROPDOWN_TRANSITION.transition}
              className="fixed inset-x-0 top-[74px] z-50 max-h-[calc(100vh-74px)] min-h-[40vh] overflow-y-auto border-y border-[#173d2a]/15 bg-white shadow-xl"
            >
              <Container
                size="wide"
                className="flex min-h-[40vh] flex-col justify-center px-4 py-8 sm:px-6 min-[1440px]:px-10"
              >
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#31744c]">
                  {item.label}
                </p>
                <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                  {links.map((link) => {
                    const isInternalRoute = Boolean(link.path);
                    const isExternalUrl = Boolean(link.href && link.href.startsWith('http'));

                    return (
                      <li key={link.label} role="none">
                        {isInternalRoute ? (
                          <Link
                            to={link.path}
                            role="menuitem"
                            onClick={onClose}
                            className="group/link flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-[#173d2a] transition-colors duration-150 hover:bg-[#31744c]/10 hover:text-[#31744c] focus-visible:bg-[#31744c]/10 focus-visible:outline-none"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-[#31744c] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ) : (
                          <a
                            href={link.href ?? '#'}
                            role="menuitem"
                            target={isExternalUrl ? '_blank' : undefined}
                            rel={isExternalUrl ? 'noopener noreferrer' : undefined}
                            onClick={onClose}
                            className="group/link flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-[#173d2a] transition-colors duration-150 hover:bg-[#31744c]/10 hover:text-[#31744c] focus-visible:bg-[#31744c]/10 focus-visible:outline-none"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-[#31744c] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
