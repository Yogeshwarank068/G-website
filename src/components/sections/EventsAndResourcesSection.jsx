import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BookOpen, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { ROUTES } from '@/constants/routes';
import { HERO_DATA, HOME_RESOURCES_LINKS } from '@/data/home';
import { cn } from '@/utils/cn';

/**
 * Verified chronological sequence for 2026 National Calendar triptych:
 * Apr–May (IGCL) -> Jun (Flagship GreenCo Summit) -> Oct (Awards & Waste Summit).
 */
const CHRONOLOGICAL_CALENDAR = [
  {
    ...HERO_DATA.announcements[1], // 23 Apr – 23 May 2026
    monthCode: 'APR — MAY',
    dayNumber: '23',
    year: '2026',
    isFlagship: false,
  },
  {
    ...HERO_DATA.announcements[0], // 18–19 June 2026
    monthCode: 'JUNE',
    dayNumber: '18—19',
    year: '2026',
    isFlagship: true,
  },
  {
    ...HERO_DATA.announcements[2], // 8–9 October 2026
    monthCode: 'OCTOBER',
    dayNumber: '08—09',
    year: '2026',
    isFlagship: false,
  },
];

/**
 * Distinct Chronological Triptych 2026 National Calendar + Horizontal Knowledge Hub Shelf
 * + Closing Forest Portal CTA Banner.
 */
export function EventsAndResourcesSection() {
  const [eventDeck, setEventDeck] = useState(() => CHRONOLOGICAL_CALENDAR);
  const [isEventDeckPaused, setIsEventDeckPaused] = useState(false);

  const [resourceDeck, setResourceDeck] = useState(() =>
    HOME_RESOURCES_LINKS.map((item, idx) => ({ ...item, deckIdx: idx }))
  );

  const cycleEventFrontToBack = () => {
    setEventDeck((prev) => [...prev.slice(1), prev[0]]);
  };

  useEffect(() => {
    if (isEventDeckPaused) return undefined;
    const timer = window.setInterval(() => {
      setEventDeck((prev) => [...prev.slice(1), prev[0]]);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isEventDeckPaused]);

  const cycleFrontCardToBack = () => {
    setResourceDeck((prev) => [...prev.slice(1), prev[0]]);
  };

  return (
    <Section
      id="events-resources"
      surface="white"
      spacing="lg"
      className="relative overflow-hidden"
    >
      <Container size="wide" className="space-y-8 md:space-y-12">
        {/* Part 1: One-by-One Cycling Event Cards Deck */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Events & Forums"
              title="2026 National Calendar."
              description="Flagship summits, leagues, and environmental award platforms convened chronologically across India."
            />
          </Reveal>

          {/* Interactive Stacked Deck: Cycles One by One from First to Last */}
          <div
            className="mx-auto mt-10 max-w-2xl"
            onMouseEnter={() => setIsEventDeckPaused(true)}
            onMouseLeave={() => setIsEventDeckPaused(false)}
            onFocusCapture={() => setIsEventDeckPaused(true)}
            onBlurCapture={() => setIsEventDeckPaused(false)}
          >
            <div className="relative h-[340px] w-full sm:h-[320px]">
              <AnimatePresence initial={false}>
                {eventDeck.map((eventItem, stackPos) => {
                  const isFront = stackPos === 0;

                  return (
                    <motion.article
                      key={eventItem.id}
                      style={{ zIndex: eventDeck.length - stackPos }}
                      initial={{ scale: 0.92, y: 28, opacity: 0 }}
                      animate={{
                        scale: 1 - stackPos * 0.04,
                        y: stackPos * 16,
                        opacity: 1 - stackPos * 0.14,
                      }}
                      exit={{ x: -140, opacity: 0, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      onClick={isFront ? cycleEventFrontToBack : undefined}
                      role={isFront ? 'button' : undefined}
                      tabIndex={isFront ? 0 : undefined}
                      onKeyDown={
                        isFront
                          ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              cycleEventFrontToBack();
                            }
                          }
                          : undefined
                      }
                      aria-label={isFront ? `${eventItem.title} — click for next event` : undefined}
                      className={cn(
                        'group absolute inset-x-0 top-0 flex h-[296px] flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 select-none transition-shadow duration-300 sm:h-[280px]',
                        isFront ? 'cursor-pointer' : 'pointer-events-none',
                        eventItem.isFlagship
                          ? 'border-[#143A24] bg-[#143A24] text-white shadow-[0_28px_60px_-24px_rgba(20,58,36,0.55)]'
                          : 'border-border bg-white text-foreground shadow-[0_20px_50px_-24px_rgba(20,83,45,0.18)]'
                      )}
                    >
                      <div>
                        <div
                          className={cn(
                            'flex items-baseline justify-between border-b pb-4',
                            eventItem.isFlagship ? 'border-white/15' : 'border-border'
                          )}
                        >
                          <div className="flex items-baseline gap-3">
                            <span
                              className={cn(
                                'font-mono text-[11px] font-bold tracking-[0.18em]',
                                eventItem.isFlagship ? 'text-[#D3B67A]' : 'text-primary'
                              )}
                            >
                              {eventItem.monthCode}
                            </span>
                            <span
                              className={cn(
                                'font-display text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl',
                                eventItem.isFlagship ? 'text-white' : 'text-forest'
                              )}
                            >
                              {eventItem.dayNumber}
                            </span>
                          </div>

                          <span
                            className={cn(
                              'rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider',
                              eventItem.isFlagship
                                ? 'border border-[#D3B67A]/40 bg-[#D3B67A]/15 text-[#F4E8C9]'
                                : 'border border-border bg-surface-natural text-foreground-secondary'
                            )}
                          >
                            {eventItem.tag}
                          </span>
                        </div>

                        <div className="mt-5 space-y-2">
                          <h3
                            className={cn(
                              'font-display text-xl font-bold leading-snug',
                              eventItem.isFlagship ? 'text-white' : 'text-forest'
                            )}
                          >
                            {eventItem.title}
                          </h3>
                          <p
                            className={cn(
                              'line-clamp-2 text-sm leading-relaxed',
                              eventItem.isFlagship ? 'text-white/80' : 'text-foreground-secondary'
                            )}
                          >
                            {eventItem.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 text-xs font-semibold">
                        <span
                          className={
                            eventItem.isFlagship ? 'text-[#F4E8C9]' : 'text-foreground-secondary'
                          }
                        >
                          {eventItem.date}
                        </span>

                        {eventItem.external ? (
                          <a
                            href={eventItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={cn(
                              'inline-flex items-center gap-1.5 underline underline-offset-4',
                              eventItem.isFlagship
                                ? 'text-[#F4E8C9] hover:text-white'
                                : 'text-forest hover:text-primary'
                            )}
                          >
                            <span>Visit Microsite</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={eventItem.href}
                            onClick={(e) => e.stopPropagation()}
                            className={cn(
                              'inline-flex items-center gap-1.5 underline underline-offset-4',
                              eventItem.isFlagship
                                ? 'text-[#F4E8C9] hover:text-white'
                                : 'text-forest hover:text-primary'
                            )}
                          >
                            <span>Event Details</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Part 2: Architectural Knowledge Hub Horizontal Index Strip */}
        <Reveal>
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Knowledge Hub"
                title="Guides & Publications."
                description="Official GreenCo technical handbooks, annual sustainability reports, and case studies."
              />
              <Link
                to={ROUTES.RESOURCES}
                className="shrink-0 text-xs font-bold uppercase tracking-widest text-primary underline decoration-primary/40 underline-offset-4 hover:text-forest"
              >
                Browse All Resources →
              </Link>
            </div>

            {/* Mobile (< md): Interactive Stacked Card Deck (Click to send card to back) */}
            <div className="relative mt-4 h-[274px] w-full md:hidden">
              <AnimatePresence initial={false}>
                {resourceDeck.slice(0, 4).map((resource, stackPos) => {
                  const isFront = stackPos === 0;
                  return (
                    <motion.div
                      key={resource.label}
                      style={{ zIndex: resourceDeck.length - stackPos }}
                      initial={{ scale: 0.92, y: 24, opacity: 0 }}
                      animate={{
                        scale: 1 - stackPos * 0.035,
                        y: stackPos * 14,
                        opacity: stackPos < 3 ? 1 - stackPos * 0.12 : 0,
                      }}
                      exit={{ x: -120, opacity: 0, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      onClick={isFront ? cycleFrontCardToBack : undefined}
                      role={isFront ? 'button' : undefined}
                      tabIndex={isFront ? 0 : undefined}
                      onKeyDown={
                        isFront
                          ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              cycleFrontCardToBack();
                            }
                          }
                          : undefined
                      }
                      aria-label={isFront ? `${resource.label} — tap to view next card` : undefined}
                      className={cn(
                        'absolute inset-x-0 top-0 flex h-[248px] flex-col justify-between rounded-2xl border bg-white p-6 shadow-md select-none',
                        isFront
                          ? 'cursor-pointer border-forest/35'
                          : 'pointer-events-none border-border'
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-mist text-forest">
                            <BookOpen className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-sm font-bold tabular-nums text-primary/80">
                            0{resource.deckIdx + 1}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-lg font-bold leading-snug text-forest">
                          {resource.label}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
                          {resource.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        {resource.external ? (
                          <a
                            href={resource.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4"
                          >
                            <span>Open Portal</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={resource.to}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4"
                          >
                            <span>Access Guide</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Desktop (md+): 5-Column Horizontal Knowledge Hub Strip */}
            <div className="hidden grid-cols-1 gap-3 md:grid md:grid-cols-2 lg:grid-cols-5">
              {HOME_RESOURCES_LINKS.map((resource, idx) => {
                const tileBody = (
                  <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-natural p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest/40 hover:bg-white hover:shadow-md">
                    <WaveHoverLayer />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-forest shadow-xs transition-colors group-hover:bg-forest group-hover:text-white">
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-bold text-foreground-muted">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-sm font-bold leading-snug text-forest group-hover:text-primary">
                        {resource.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-foreground-secondary">
                        {resource.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-primary">
                      <span>{resource.external ? 'Open Portal' : 'Access Guide'}</span>
                      {resource.external ? (
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ArrowRight
                          className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                );

                return resource.external ? (
                  <a
                    key={resource.label}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {tileBody}
                  </a>
                ) : (
                  <Link key={resource.label} to={resource.to} className="block h-full">
                    {tileBody}
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>

      </Container>
    </Section>
  );
}
