import { useId } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { DROPDOWN_TRANSITION } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Click-only desktop navigation dropdown built with React, Tailwind CSS,
 * motion/react, and lucide-react.
 */
export function NavDropdown({ item, isOpen, onToggle, onClose, alignRight = false }) {
  const menuId = useId();
  const links = [
    ...(item.featured ? [item.featured] : []),
    ...(item.items ?? []),
  ];
  const isMultiColumn = links.length > 4;

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={onToggle}
        className={cn(
          'inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-1.5 py-2 text-[12px] font-medium text-[#173d2a] transition-colors duration-200 hover:bg-[#31744c]/8 hover:text-[#31744c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#31744c] min-[1280px]:px-2 min-[1280px]:text-[13px] min-[1440px]:px-3 min-[1440px]:text-[14px]',
          isOpen && 'bg-[#31744c]/10 font-semibold text-[#31744c]'
        )}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 shrink-0 text-[#31744c] transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={`${item.label} submenu`}
            initial={DROPDOWN_TRANSITION.initial}
            animate={DROPDOWN_TRANSITION.animate}
            exit={DROPDOWN_TRANSITION.exit}
            transition={DROPDOWN_TRANSITION.transition}
            className={cn(
              'absolute top-full z-50 mt-2.5 max-h-[calc(100vh-90px)] overflow-y-auto rounded-xl border border-[#173d2a]/15 bg-white p-2.5 shadow-xl',
              isMultiColumn ? 'w-[440px] max-w-[calc(100vw-2rem)]' : 'w-72 max-w-[calc(100vw-2rem)]',
              alignRight ? 'right-0' : 'left-0'
            )}
          >
            <ul
              className={cn(
                'grid gap-1',
                isMultiColumn ? 'grid-cols-2' : 'grid-cols-1'
              )}
            >
              {links.map((link) => {
                const isInternalRoute = Boolean(link.path);
                const isExternalUrl = Boolean(link.href && link.href.startsWith('http'));

                const inner = (
                  <>
                    <span className="text-[14px] font-medium leading-snug text-[#173d2a] transition-colors group-hover/link:text-[#31744c]">
                      {link.label || link.title}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#31744c] transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                );

                return (
                  <li key={link.label || link.title} role="none">
                    {isInternalRoute ? (
                      <Link
                        to={link.path}
                        role="menuitem"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="group/link flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 transition-colors duration-150 hover:bg-[#31744c]/8 focus-visible:bg-[#31744c]/8 focus-visible:outline-none"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <a
                        href={link.href ?? '#'}
                        role="menuitem"
                        target={isExternalUrl ? '_blank' : undefined}
                        rel={isExternalUrl ? 'noopener noreferrer' : undefined}
                        onClick={onClose}
                        className="group/link flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 transition-colors duration-150 hover:bg-[#31744c]/8 focus-visible:bg-[#31744c]/8 focus-visible:outline-none"
                      >
                        {inner}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
