import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { cn } from '@/utils/cn';

function DropdownItemLink({ link, onSelect }) {
  const isExternal = Boolean(link.href && link.href.startsWith('http'));
  const className =
    'block rounded-[6px] p-2.5 transition-colors duration-200 ease-out hover:bg-[#f4f4f5] focus-visible:bg-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a]/20 motion-reduce:transition-none';

  const content = (
    <>
      <div className="text-[14px] font-semibold leading-snug text-[#0a0a0a]">{link.label}</div>
      {link.description && (
        <p className="mt-0.5 line-clamp-2 text-[14px] leading-[1.35] text-[#737373]">
          {link.description}
        </p>
      )}
    </>
  );

  return (
    <NavigationMenu.Link asChild>
      {link.path ? (
        <Link to={link.path} onClick={onSelect} className={className}>
          {content}
        </Link>
      ) : (
        <a
          href={link.href ?? '#'}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={onSelect}
          className={className}
        >
          {content}
        </a>
      )}
    </NavigationMenu.Link>
  );
}

/**
 * Desktop Radix NavigationMenu with left-aligned dropdown viewport,
 * Layout A (Featured + 3 links, 516px) and Layout B (2-column grid, 620px),
 * directional slide transitions, and reduced-motion support.
 */
export function DesktopNav() {
  const { pathname } = useLocation();
  const [activeValue, setActiveValue] = useState('');
  const [viewportLeft, setViewportLeft] = useState(0);
  const rootRef = useRef(null);
  const triggerRefs = useRef({});

  const updateViewportPosition = useCallback((value) => {
    if (!value || !rootRef.current) return;
    const triggerEl = triggerRefs.current[value];
    if (!triggerEl) return;

    const rootRect = rootRef.current.getBoundingClientRect();
    const triggerRect = triggerEl.getBoundingClientRect();
    const item = PRIMARY_NAV_ITEMS.find((nav) => nav.label === value);
    const panelWidth = item?.layout === 'featured' ? 516 : 620;
    const rawLeft = triggerRect.left - rootRect.left;
    const maxLeft = Math.max(0, window.innerWidth - triggerRect.left - panelWidth - 16);
    const clampedLeft = maxLeft < 0 ? rawLeft + maxLeft : rawLeft;

    setViewportLeft(Math.max(-rootRect.left + 16, clampedLeft));
  }, []);

  useLayoutEffect(() => {
    if (activeValue) {
      updateViewportPosition(activeValue);
    }
  }, [activeValue, updateViewportPosition]);

  const handleValueChange = (nextValue) => {
    setActiveValue(nextValue);
    if (nextValue) {
      updateViewportPosition(nextValue);
    }
  };

  const closeMenu = () => setActiveValue('');

  return (
    <NavigationMenu.Root
      ref={rootRef}
      value={activeValue}
      onValueChange={handleValueChange}
      delayDuration={120}
      skipDelayDuration={250}
      aria-label="Primary Navigation"
      className="relative z-40 hidden md:flex"
    >
      <NavigationMenu.List className="flex list-none items-center gap-1">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const allPaths = [
            item.path,
            item.featured?.path?.split('#')[0],
            ...(item.items?.map((i) => i.path?.split('#')[0]) ?? []),
          ].filter(Boolean);
          const isCurrentPage = allPaths.includes(pathname);
          const hasDropdown = Boolean(item.items?.length);

          if (!hasDropdown) {
            return (
              <NavigationMenu.Item key={item.label}>
                <NavigationMenu.Link asChild>
                  <Link
                    to={item.path}
                    className={cn(
                      'inline-flex h-9 items-center whitespace-nowrap rounded-[8px] px-[14px] text-[14px] font-medium text-[#0a0a0a] transition-colors duration-200 ease-out hover:bg-[#f7f7f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a]/20 motion-reduce:transition-none',
                      isCurrentPage && 'bg-[#f4f4f5]'
                    )}
                  >
                    {item.label}
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            );
          }

          return (
            <NavigationMenu.Item key={item.label} value={item.label}>
              <NavigationMenu.Trigger
                ref={(el) => {
                  triggerRefs.current[item.label] = el;
                }}
                className={cn(
                  'group inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-[8px] px-[14px] text-[14px] font-medium text-[#0a0a0a] transition-colors duration-200 ease-out hover:bg-[#f7f7f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a]/20 data-[state=open]:bg-[#f7f7f7] motion-reduce:transition-none',
                  isCurrentPage && 'bg-[#f4f4f5]'
                )}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className="h-3 w-3 shrink-0 text-[#737373] transition-transform duration-200 ease-out group-data-[state=open]:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </NavigationMenu.Trigger>

              <NavigationMenu.Content
                className={cn(
                  'left-0 top-0 data-[motion=from-end]:animate-nav-enter-from-right data-[motion=from-start]:animate-nav-enter-from-left data-[motion=to-end]:animate-nav-exit-to-right data-[motion=to-start]:animate-nav-exit-to-left motion-reduce:animate-none',
                  item.layout === 'featured'
                    ? 'w-[516px] max-w-[calc(100vw-2rem)]'
                    : 'w-[620px] max-w-[calc(100vw-2rem)]'
                )}
              >
                {item.layout === 'featured' && item.featured ? (
                  <div className="grid grid-cols-[210px_1fr] gap-2">
                    <NavigationMenu.Link asChild>
                      <Link
                        to={item.featured.path}
                        onClick={closeMenu}
                        className="flex h-full flex-col justify-end rounded-[8px] bg-gradient-to-b from-[#fafafa] to-[#f4f4f5] p-4 transition-colors duration-200 ease-out hover:bg-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a]/20 motion-reduce:transition-none"
                      >
                        <div className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                          {item.featured.title}
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.35] text-[#737373]">
                          {item.featured.description}
                        </p>
                      </Link>
                    </NavigationMenu.Link>

                    <ul className="flex flex-col gap-1">
                      {item.items.slice(0, 3).map((link) => (
                        <li key={link.label}>
                          <DropdownItemLink link={link} onSelect={closeMenu} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <ul className="grid grid-cols-2 gap-1">
                    {item.items.map((link) => (
                      <li key={link.label}>
                        <DropdownItemLink link={link} onSelect={closeMenu} />
                      </li>
                    ))}
                  </ul>
                )}
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>

      {/* Left-aligned Viewport 6px below trigger */}
      <div
        style={{ left: `${viewportLeft}px` }}
        className="absolute top-full z-50 flex justify-start pt-[6px]"
      >
        <NavigationMenu.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-[width,height] duration-200 ease-out data-[state=closed]:animate-nav-scale-out data-[state=open]:animate-nav-scale-in motion-reduce:animate-none motion-reduce:transition-none" />
      </div>
    </NavigationMenu.Root>
  );
}
