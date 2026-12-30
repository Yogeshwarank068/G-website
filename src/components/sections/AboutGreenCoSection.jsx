import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Quote } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { Button } from '@/components/ui/Button';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { ABOUT_GREENCO_DATA } from '@/data/home';
import { GSAP_MEDIA_QUERIES, getGsap } from '@/utils/gsap';

/**
 * About GreenCo section featuring the forest-green editorial statement band
 * and a sequential Purpose / Vision / Mission / Strategy table.
 */
export function AboutGreenCoSection() {
  const stageRef = useRef(null);
  const quotes = ABOUT_GREENCO_DATA.pillars
    .filter((pillar) => pillar.key !== 'strategy' && pillar.text)
    .map((pillar) => ({
      key: pillar.key,
      label: pillar.label,
      text: pillar.text,
    }));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || quotes.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % quotes.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, quotes.length]);

  const activeQuote = quotes[activeIndex] || quotes[0];

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      const ctx = gsap.context(() => {
        const bgMedia = stageEl.querySelector('[data-about-bg]');
        const waveLayer = stageEl.querySelector('[data-about-wave]');
        const heroCopy = stageEl.querySelector('[data-about-statement]');

        if (bgMedia) {
          gsap.fromTo(
            bgMedia,
            { scale: 1.12, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        if (waveLayer) {
          gsap.fromTo(
            waveLayer,
            { xPercent: -3 },
            {
              xPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (heroCopy) {
          gsap.fromTo(
            heroCopy,
            { y: 24, opacity: 0.85 },
            {
              y: -18,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top 80%',
                end: 'center center',
                scrub: 0.5,
              },
            }
          );
        }
      }, stageEl);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="about-greenco" aria-label="About GreenCo" className="relative bg-surface-dark">
      {/* Top Organic Transition Wave */}
      <div
        className="relative -mb-px hidden overflow-hidden bg-surface-dark leading-none md:block"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 lg:h-[72px]"
        >
          <path
            d="M0,32 C320,82 640,-8 1020,38 C1240,64 1360,44 1440,24 L1440,72 L0,72 Z"
            fill="#143D25"
          />
        </svg>
      </div>

      {/* Part 1: Forest Editorial Statement Band */}
      <div
        ref={stageRef}
        className="relative overflow-hidden bg-surface-mist py-8 text-neutral-900 md:bg-[#143D25] md:pb-24 md:pt-14 md:text-white lg:pb-28 lg:pt-16"
      >
        <div
          data-about-bg
          className="pointer-events-none absolute inset-0 hidden opacity-25 will-change-transform md:block"
          aria-hidden="true"
        >
          <img
            src={ABOUT_GREENCO_DATA.image.src}
            alt=""
            decoding="async"
            className="h-full w-full object-cover object-center mix-blend-luminosity"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-[#143D25]/95 via-[#184B2E]/75 to-[#102E1C] md:block"
          aria-hidden="true"
        />

        <svg
          data-about-wave
          viewBox="0 0 1600 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 left-[-5%] hidden h-72 w-[110%] opacity-25 will-change-transform md:block"
          aria-hidden="true"
        >
          <path
            d="M0,180 C260,70 520,270 840,160 C1140,55 1380,220 1600,130 L1600,420 L0,420 Z"
            fill="url(#aboutWaveGrad)"
          />
          <path
            d="M0,250 C340,160 660,330 980,220 C1250,130 1440,260 1600,210 L1600,420 L0,420 Z"
            fill="rgba(220, 252, 231, 0.25)"
          />
          <defs>
            <linearGradient id="aboutWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#86EFAC" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#166534" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </svg>

        <Container size="wide" className="relative z-10">
          <div
            data-about-statement
            className="mx-auto flex max-w-4xl flex-col items-center text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-forest backdrop-blur-sm md:border-white/20 md:bg-white/10 md:text-[#DCFCE7]">
              {ABOUT_GREENCO_DATA.eyebrow} • Since 2011
            </span>

            <h2 className="mt-6 font-display text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-forest sm:text-5xl md:text-white lg:text-[3.65rem]">
              {ABOUT_GREENCO_DATA.title}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-foreground-secondary sm:text-base md:text-[#DCFCE7]/90 lg:text-lg">
              {ABOUT_GREENCO_DATA.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-fast hover:-translate-y-0.5 hover:bg-primary md:bg-white md:text-forest md:shadow-xl md:hover:bg-[#DCFCE7]"
              >
                <Link to={ROUTES.ABOUT}>Explore CII & GreenCo</Link>
              </Button>

              <Link
                to={`${ROUTES.COMPANIES}#forum`}
                className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-6 py-3 text-sm font-medium text-forest backdrop-blur-sm transition-all duration-fast hover:border-forest hover:bg-surface-mist md:border-white/25 md:bg-white/10 md:text-white md:hover:border-white/50 md:hover:bg-white/20"
              >
                <span>Discover GreenCo Forums</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Part 2: Floating Animated Quotes Showcase */}
      <div id="about-pillars" className="relative z-20 -mt-8 pb-8 sm:-mt-14 sm:pb-12">
        <Container size="wide">
          <Reveal>
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-white px-6 py-6 shadow-[0_32px_80px_-24px_rgba(20,83,45,0.22)] sm:px-10 sm:py-8"
            >
              {/* GreenCo Watermark (40-50% visibility) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex select-none items-center justify-center gap-3 opacity-40"
              >
                <img
                  src="/logos/greenco-logo.png"
                  alt=""
                  className="h-24 w-24 object-contain opacity-60 sm:h-28 sm:w-28"
                />
                <span className="font-display text-4xl font-extrabold tracking-tight text-[#31744c]/40 sm:text-5xl">
                  GreenCo
                </span>
              </div>

              <div className="relative z-10 flex h-[205px] items-center justify-center sm:h-[150px] lg:h-[135px]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={activeQuote.key}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: MOTION_EASE.standard }}
                    className="mx-auto flex max-w-3xl flex-col items-center text-center"
                  >
                    <div className="mb-2 inline-flex items-center gap-2">
                      <Quote className="h-4 w-4 text-[#31744c]/60" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#31744c]">
                        {activeQuote.label}
                      </span>
                    </div>
                    <p className="font-display text-base font-medium leading-relaxed tracking-[-0.01em] text-[#173d2a] sm:text-lg lg:text-xl">
                      “{activeQuote.text}”
                    </p>
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
