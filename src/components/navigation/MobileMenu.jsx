import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DRAWER_TRANSITION } from '@/constants/motion';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { cn } from '@/utils/cn';

/**
 * Mobile (< 768px) navigation drawer with accordion dropdowns.
 */
export function MobileMenu({ isOpen, onClose }) {
  const [openSection, setOpenSection] = useState(null);

  const handleClose = () => {
    setOpenSection(null);
    onClose();
  };

  const toggleSection = (label) => {
    setOpenSection((prev) => (prev === label ? null : label));
  };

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
          className="fixed inset-x-0 bottom-0 top-[74px] z-50 flex flex-col justify-between overflow-y-auto border-t border-[#e5e5e5] bg-white text-[#0a0a0a] shadow-2xl min-[1180px]:hidden"
        >
          <div className="flex-1 divide-y divide-[#e5e5e5] px-4 py-4">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isExpanded = openSection === item.label;
              const links = [
                ...(item.featured ? [item.featured] : []),
                ...(item.items ?? []),
              ];

              return (
                <div key={item.label} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleSection(item.label)}
                    className="flex w-full items-center justify-between rounded-[8px] px-3 py-3 text-left text-[15px] font-medium text-[#0a0a0a] transition-colors hover:bg-[#f7f7f7]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#737373] transition-transform duration-200 ease-out',
                        isExpanded && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div className="space-y-1 pb-3 pl-3 pr-2 pt-1">
                      {links.map((child) => (
                        <Link
                          key={child.label || child.title}
                          to={child.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleClose}
                          className="block rounded-[6px] px-3 py-2.5 text-[14px] font-medium text-[#0a0a0a] transition-colors hover:bg-[#f4f4f5]"
                        >
                          {child.label || child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="border-t border-[#e5e5e5] bg-[#fafafa] px-5 py-4">
            <Button
              asChild
              className="w-full rounded-full bg-[#31744c] font-semibold text-white hover:bg-[#173d2a]"
            >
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
