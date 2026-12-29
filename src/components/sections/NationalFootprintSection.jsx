import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { MOTION_EASE } from '@/constants/motion';
import { NATIONAL_SCORECARD_DATA } from '@/data/home';
import { GSAP_MEDIA_QUERIES, getGsap } from '@/utils/gsap';
import { cn } from '@/utils/cn';

/**
 * Distinct "from empty space" clip-mask entrance choreography for each dimension.
 */
const CHAPTER_REVEAL_MOTION = {
  climate: {
    initial: { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, y: 24 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 },
    exit: { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, y: -16 },
  },
  energy: {
    initial: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0, x: -28 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, x: 0 },
    exit: { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0, x: 24 },
  },
  water: {
    initial: { clipPath: 'circle(0% at 50% 50%)', opacity: 0, scale: 0.94 },
    animate: { clipPath: 'circle(125% at 50% 50%)', opacity: 1, scale: 1 },
    exit: { clipPath: 'circle(0% at 50% 50%)', opacity: 0, scale: 1.03 },
  },
  circularity: {
    initial: { clipPath: 'inset(48% 48% 48% 48%)', opacity: 0, scale: 0.9 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 },
    exit: { clipPath: 'inset(48% 48% 48% 48%)', opacity: 0, scale: 0.96 },
  },
};

function KineticVectorIllustration({ chapterId, accentHex }) {
  if (chapterId === 'water') {
    return (
      <svg viewBox="0 0 420 130" className="h-28 w-full" aria-hidden="true">
        <motion.path
          d="M0,78 C70,28 140,118 210,70 C280,22 350,104 420,56 L420,130 L0,130 Z"
          fill={accentHex}
          fillOpacity="0.09"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        <motion.path
          d="M0,78 C70,28 140,118 210,70 C280,22 350,104 420,56"
          fill="none"
          stroke={accentHex}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, ease: MOTION_EASE.standard }}
        />
      </svg>
    );
  }

  if (chapterId === 'energy') {
    const bars = [26, 44, 38, 60, 54, 78, 70, 96, 88, 112];
    return (
      <svg viewBox="0 0 360 120" className="h-24 w-full" aria-hidden="true">
        {bars.map((height, idx) => (
          <motion.rect
            key={idx}
            x={idx * 36 + 6}
            y={120 - height}
            width="18"
            height={height}
            rx="5"
            fill={accentHex}
            fillOpacity={0.22 + idx * 0.075}
            style={{ originY: 1 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.45, delay: idx * 0.035, ease: MOTION_EASE.standard }}
          />
        ))}
      </svg>
    );
  }

  if (chapterId === 'circularity') {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full" aria-hidden="true">
        <circle
          cx="130"
          cy="60"
          r="46"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.16"
          strokeWidth="7"
        />
        <motion.circle
          cx="130"
          cy="60"
          r="46"
          fill="none"
          stroke={accentHex}
          strokeWidth="7"
          strokeLinecap="round"
          transform="rotate(-90 130 60)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 0.78 }}
          transition={{ duration: 0.75, ease: MOTION_EASE.standard }}
        />
        <motion.circle
          cx="130"
          cy="60"
          r="28"
          fill="none"
          stroke="#14532D"
          strokeOpacity="0.45"
          strokeWidth="4"
          strokeLinecap="round"
          transform="rotate(35 130 60)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 0.65 }}
          transition={{ duration: 0.85, delay: 0.1, ease: MOTION_EASE.standard }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 120" className="h-24 w-full" aria-hidden="true">
      <motion.path
        d="M0,104 C55,96 95,68 150,74 C210,80 250,36 315,30 C350,26 378,16 400,10 L400,120 L0,120 Z"
        fill={accentHex}
        fillOpacity="0.1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55 }}
      />
      <motion.path
        d="M0,104 C55,96 95,68 150,74 C210,80 250,36 315,30 C350,26 378,16 400,10"
        fill="none"
        stroke={accentHex}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, ease: MOTION_EASE.standard }}
      />
      <motion.circle
        cx="395"
        cy="12"
        r="5"
        fill={accentHex}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.55, duration: 0.25 }}
      />
    </svg>
  );
}

/**
 * Pure transparent editorial Scorecard section built on mask-curtain reveals
 * ("appearing from empty space") and unique per-hover geometric motions on the open
 * right canvas without any boxed card wrapper.
 */
export function NationalFootprintSection() {
  const sectionRef = useRef(null);
  const [activeChapterId, setActiveChapterId] = useState(NATIONAL_SCORECARD_DATA.chapters[0].id);

  const activeChapter =
    NATIONAL_SCORECARD_DATA.chapters.find((c) => c.id === activeChapterId) ||
    NATIONAL_SCORECARD_DATA.chapters[0];
  const revealVariants = CHAPTER_REVEAL_MOTION[activeChapter.id] || CHAPTER_REVEAL_MOTION.climate;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      const ctx = gsap.context(() => {
        const curtains = el.querySelectorAll('[data-scorecard-curtain]');
        const rules = el.querySelectorAll('[data-scorecard-rule]');

        if (curtains.length) {
          gsap.fromTo(
            curtains,
            { clipPath: 'inset(100% 0% 0% 0%)', y: 24, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }

        if (rules.length) {
          gsap.fromTo(
            rules,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 75%',
                once: true,
              },
            }
          );
        }
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <Section
      ref={sectionRef}
      id="national-footprint"
      surface="natural"
      spacing="lg"
      className="relative hidden overflow-hidden border-t border-border/60 md:block"
    >
      <Container size="wide" className="space-y-16">
        {/* Act 1: Transparent Editorial Title */}
        <div data-scorecard-curtain className="max-w-3xl">
          <SectionHeading
            eyebrow={NATIONAL_SCORECARD_DATA.eyebrow}
            title={NATIONAL_SCORECARD_DATA.title}
            description={NATIONAL_SCORECARD_DATA.description}
          />
        </div>

        {/* Expanding Architectural Rule */}
        <div data-scorecard-rule className="h-px w-full bg-border" aria-hidden="true" />

        {/* Act 2: Left Dimension Index + Transparent Open-Canvas Right Reveal Stage */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Interactive Chapter Index */}
          <div
            data-scorecard-curtain
            role="tablist"
            aria-label="Environmental footprint dimensions"
            className="flex flex-col divide-y divide-border/80 border-b border-t border-border/80 lg:col-span-5"
          >
            {NATIONAL_SCORECARD_DATA.chapters.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveChapterId(chapter.id)}
                  onFocus={() => setActiveChapterId(chapter.id)}
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={cn(
                    'group relative flex w-full items-center justify-between gap-4 py-5 pl-5 pr-2 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isSelected ? 'text-forest' : 'text-foreground-secondary hover:text-forest'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="scorecardChapterBar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute bottom-3 left-0 top-3 w-1 rounded-full bg-forest"
                      aria-hidden="true"
                    />
                  )}

                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono text-xs font-bold transition-colors"
                        style={{ color: isSelected ? chapter.accentHex : '#647067' }}
                      >
                        {chapter.code}
                      </span>
                      <span
                        className={cn(
                          'font-display text-base font-bold transition-transform duration-fast sm:text-lg',
                          isSelected ? 'translate-x-1 text-forest' : 'group-hover:translate-x-1'
                        )}
                      >
                        {chapter.title}
                      </span>
                    </div>
                    <p className="line-clamp-1 text-xs text-foreground-muted">{chapter.tagline}</p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="font-display text-lg font-bold tabular-nums text-forest">
                      {chapter.headlineMetric.value}
                    </span>
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-foreground-muted">
                      {chapter.headlineMetric.unit}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Completely Transparent Open-Canvas Content Stage (No Box, No Card!) */}
          <div role="tabpanel" className="min-h-[320px] lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={revealVariants.initial}
                animate={revealVariants.animate}
                exit={revealVariants.exit}
                transition={{ duration: 0.45, ease: MOTION_EASE.standard }}
                className="flex flex-col justify-between space-y-8"
              >
                <div className="space-y-3">
                  <span
                    className="inline-block font-mono text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: activeChapter.accentHex }}
                  >
                    Dimension {activeChapter.code}
                  </span>
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
                    {activeChapter.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground-secondary sm:text-base">
                    {activeChapter.tagline}
                  </p>
                </div>

                {/* Sculptural Floating Numeral + Bespoke Kinetic Vector Drawing */}
                <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <div
                      className="font-display text-6xl font-bold leading-none tracking-tighter tabular-nums sm:text-[5rem]"
                      style={{ color: activeChapter.accentHex }}
                    >
                      {activeChapter.headlineMetric.value}
                    </div>
                    <div className="mt-2 text-sm font-bold text-forest">
                      {activeChapter.headlineMetric.unit}
                    </div>
                    <div className="mt-0.5 text-xs text-foreground-muted">
                      {activeChapter.headlineMetric.label}
                    </div>
                  </div>

                  <div className="sm:col-span-6">
                    <KineticVectorIllustration
                      chapterId={activeChapter.id}
                      accentHex={activeChapter.accentHex}
                    />
                  </div>
                </div>

                {/* Open Architectural Hairline Readout Strip */}
                <div className="grid grid-cols-2 gap-6 border-t border-border pt-5">
                  {activeChapter.supporting.map((sub) => (
                    <div key={sub.label}>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                        {sub.label}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold text-forest sm:text-xl">
                        {sub.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
