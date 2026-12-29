import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { HERO_DATA } from '@/data/home';
import { useCountUp } from '@/hooks/useCountUp';
import { GSAP_MEDIA_QUERIES, getGsap } from '@/utils/gsap';

/**
 * 6 verified GreenCo footprint metrics (values & names only).
 */
const HERO_SIX_METRICS = [
  { value: '1,500+', numericValue: 1500, suffix: '+', label: 'Companies Working on GreenCo' },
  { value: '1,000+', numericValue: 1000, suffix: '+', label: 'GreenCo Rated Companies' },
  { value: '150', numericValue: 150, label: 'SMEs Working on GreenCo' },
  { value: '120', numericValue: 120, label: 'GreenCo Rated SMEs' },
  { value: '102', numericValue: 102, label: 'Indian Railway Units' },
  { value: '₹5,136 Cr', numericValue: 5136, prefix: '₹', suffix: ' Cr', label: 'Savings Achieved' },
];

function MobileAnimatedMetric({ metric, index }) {
  const { elementRef, displayValue } = useCountUp(metric.numericValue, { duration: 1.4 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        ref={elementRef}
        className="block font-display text-2xl font-bold tracking-tight tabular-nums text-forest sm:text-3xl"
      >
        {metric.prefix ?? ''}
        {Number(displayValue).toLocaleString()}
        {metric.suffix ?? ''}
      </span>
      <span className="mt-1 block text-xs font-semibold text-neutral-800 sm:text-sm">
        {metric.label}
      </span>
    </motion.div>
  );
}

/**
 * Responsive full-bleed background video hero:
 * - Step 1 on scroll (desktop): shrinks into a centered circle with larger CII | GreenCo logos.
 * - Step 2 on further scroll (desktop): moves the circle to the left and reveals 6 metrics on the right.
 * - Mobile / Tablet: full-screen video followed by a clean responsive circle + 6-metric grid.
 */
export function HeroSection() {
  const pinStageRef = useRef(null);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [activeEventIdx, setActiveEventIdx] = useState(0);

  const reelScenes = HERO_DATA.video.reel;
  const announcements = HERO_DATA.announcements;

  // Auto-cycle the 4 real-world GreenCo sustainability video frames seamlessly
  useEffect(() => {
    const reelTimer = window.setInterval(() => {
      setActiveSceneIdx((prev) => (prev + 1) % reelScenes.length);
    }, 4500);
    return () => window.clearInterval(reelTimer);
  }, [reelScenes.length]);

  // Auto-cycle the 3 Events & Forums slides on mobile
  useEffect(() => {
    const eventTimer = window.setInterval(() => {
      setActiveEventIdx((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => window.clearInterval(eventTimer);
  }, [announcements.length]);

  useEffect(() => {
    const stageEl = pinStageRef.current;
    if (!stageEl) return undefined;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    // Desktop 2-step continuous scroll choreography:
    // Full-bleed video -> centered circle + logos -> left-shifted circle + 6 metrics -> unpin into next section
    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      const mediaFrame = stageEl.querySelector('[data-hero-media-frame]');
      const videoLayer = stageEl.querySelector('[data-hero-video-layer]');
      const scrimLayer = stageEl.querySelector('[data-hero-scrim]');
      const heroIntro = stageEl.querySelector('[data-hero-intro]');
      const centerLogo = stageEl.querySelector('[data-hero-circle-logo]');
      const rightMetrics = stageEl.querySelector('[data-hero-right-metrics]');
      const metricItems = stageEl.querySelectorAll('[data-hero-metric-item]');

      const getCircleDiameter = () =>
        Math.round(Math.min(window.innerWidth * 0.42, window.innerHeight * 0.66));

      if (mediaFrame) {
        gsap.set(mediaFrame, {
          width: '100%',
          height: '100%',
          x: 0,
          borderRadius: '0px',
          boxShadow: '0 0 0 rgba(14, 27, 18, 0)',
        });
      }
      if (centerLogo) {
        gsap.set(centerLogo, { autoAlpha: 0, scale: 0.9, x: 0 });
      }
      if (heroIntro) {
        gsap.set(heroIntro, { autoAlpha: 1, y: 0 });
      }
      if (rightMetrics) {
        gsap.set(rightMetrics, { autoAlpha: 0, x: 40 });
      }
      if (metricItems.length) {
        gsap.set(metricItems, { opacity: 0, y: 20 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: '+=190%',
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step 1 (0 -> 0.44): Fade out intro text, shrink full-bleed video into a centered circle & reveal CII | GreenCo logos
      if (heroIntro) {
        tl.to(heroIntro, { autoAlpha: 0, y: -16, ease: 'power2.out', duration: 0.18 }, 0);
      }
      if (scrimLayer) {
        tl.to(scrimLayer, { opacity: 0.5, ease: 'power2.inOut', duration: 0.36 }, 0);
      }

      if (mediaFrame) {
        tl.to(
          mediaFrame,
          {
            width: getCircleDiameter,
            height: getCircleDiameter,
            borderRadius: '50%',
            boxShadow: '0 24px 64px -16px rgba(14, 27, 18, 0.25)',
            ease: 'power2.inOut',
            duration: 0.44,
          },
          0
        );
      }

      if (videoLayer) {
        tl.fromTo(
          videoLayer,
          { scale: 1.04 },
          { scale: 1, ease: 'power2.inOut', duration: 0.44 },
          0
        );
      }

      if (centerLogo) {
        tl.to(
          centerLogo,
          { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'power2.out' },
          0.24
        );
      }

      // Step 2 (0.48 -> 0.94): Glide circle to the left and reveal 6 metrics on the right
      if (mediaFrame) {
        tl.to(
          mediaFrame,
          {
            x: () => Math.round(-window.innerWidth * 0.2),
            ease: 'power2.inOut',
            duration: 0.38,
          },
          0.48
        );
      }

      if (rightMetrics) {
        tl.to(
          rightMetrics,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          0.6
        );
      }

      if (metricItems.length) {
        tl.to(
          metricItems,
          {
            opacity: 1,
            y: 0,
            stagger: 0.05,
            duration: 0.24,
            ease: 'power3.out',
          },
          0.62
        );
      }

      // Brief settle (0.94 -> 1.0) before unpinning smoothly into the second section
      tl.to({}, { duration: 0.06 }, 0.94);

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        window.cancelAnimationFrame(rafId);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section aria-label="GreenCo Hero Showcase" className="relative w-full overflow-x-clip bg-white">
      {/* Pinned Full-Bleed -> Circular Showcase Stage */}
      <div
        ref={pinStageRef}
        data-hero-stage
        className="relative flex h-[100dvh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-white lg:h-screen"
      >
        {/* Centered Shrinking Circular Background Video Container */}
        <div
          data-hero-media-frame
          className="absolute inset-0 m-auto h-full w-full overflow-hidden bg-[#0E1B12]"
        >
          <div data-hero-video-layer className="relative h-full w-full will-change-transform">
            {reelScenes.map((scene, idx) => {
              const isActive = idx === activeSceneIdx;
              return (
                <video
                  key={scene.id}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={idx === 0 ? 'auto' : 'metadata'}
                  poster={idx === 0 ? HERO_DATA.video.poster : undefined}
                  aria-label={scene.label}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
                    isActive ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                >
                  <source src={scene.src} type="video/mp4" />
                </video>
              );
            })}
          </div>

          {/* Balanced natural botanical vignette */}
          <div
            data-hero-scrim
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09150E]/45 via-[#0B1A12]/35 to-[#09150E]/65"
            aria-hidden="true"
          />

          {/* Desktop: CII | GreenCo Logos centered inside the shrinking circle */}
          <div
            data-hero-circle-logo
            className="pointer-events-none absolute inset-0 z-30 hidden items-center justify-center lg:flex"
          >
            <div className="flex items-center justify-center gap-4 px-6 xl:gap-5">
              <img
                src="/logos/cii.png"
                alt="Confederation of Indian Industry"
                width={176}
                height={41}
                className="h-9 w-auto shrink-0 object-contain brightness-0 invert drop-shadow-lg xl:h-11"
              />
              <span className="h-10 w-px shrink-0 bg-white/45 xl:h-12" aria-hidden="true" />
              <img
                src="/logos/greenco-logo.png"
                alt="GreenCo"
                width={80}
                height={80}
                className="h-12 w-12 shrink-0 object-contain drop-shadow-lg xl:h-16 xl:w-16"
              />
            </div>
          </div>
        </div>

        {/* Accessible screen-reader heading while keeping initial hero video unobstructed */}
        <h1 className="sr-only">CII GreenCo</h1>

        {/* Desktop (lg+): Middle-Left-Bottom Headline + Explore More CTA */}
        <div
          data-hero-intro
          className="pointer-events-none absolute inset-x-0 bottom-16 z-30 hidden px-8 lg:block xl:bottom-20 xl:px-14"
        >
          <div className="pointer-events-auto max-w-2xl">
            <p className="font-display text-3xl font-semibold leading-snug tracking-tight text-white drop-shadow-md xl:text-4xl">
              {HERO_DATA.headline}
            </p>
            <div className="mt-5">
              <Link
                to={ROUTES.RATING}
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-fast hover:-translate-y-0.5 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore more</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile (< lg): Centered Permanent Events & Forums + Slideshow (No Progress Bar) + Plain All Events Link */}
        <div className="absolute inset-0 z-30 flex items-center justify-center px-6 lg:hidden">
          <div className="mx-auto w-full max-w-md text-center text-white">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#86EFAC]">
              Events &amp; Forums
            </span>

            <div className="mt-4 flex min-h-[120px] items-center justify-center">
              <AnimatePresence mode="wait">
                {(() => {
                  const activeEvent = announcements[activeEventIdx];
                  const slideBody = (
                    <motion.div
                      key={activeEvent.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="text-center"
                    >
                      <span className="block text-xs font-semibold text-[#DCFCE7]">
                        {activeEvent.date}
                      </span>
                      <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-white">
                        {activeEvent.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-white/85">
                        {activeEvent.subtitle}
                      </p>
                    </motion.div>
                  );

                  return activeEvent.external ? (
                    <a
                      key={activeEvent.id}
                      href={activeEvent.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {slideBody}
                    </a>
                  ) : (
                    <Link key={activeEvent.id} to={activeEvent.href} className="block">
                      {slideBody}
                    </Link>
                  );
                })()}
              </AnimatePresence>
            </div>

            <div className="mt-5">
              <Link
                to={ROUTES.EVENTS}
                className="inline-block text-sm font-semibold text-white underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                All Events
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Step 2: 6 Values & Names on the Right */}
        <div
          data-hero-right-metrics
          className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-1/2 items-center justify-center px-8 lg:flex xl:px-14"
        >
          <div className="grid w-full max-w-xl grid-cols-2 gap-x-8 gap-y-8">
            {HERO_SIX_METRICS.map((metric) => (
              <div
                key={metric.label}
                data-hero-metric-item
                className="pointer-events-auto text-left"
              >
                <span className="block font-display text-3xl font-bold tracking-tight text-forest xl:text-4xl">
                  {metric.value}
                </span>
                <span className="mt-1.5 block text-sm font-semibold text-neutral-800 xl:text-base">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Showcase (< lg): 6 Animated Values Only */}
      <div className="w-full px-4 py-8 sm:px-6 md:py-10 lg:hidden">
        <div className="mx-auto max-w-2xl">
          <div className="grid w-full grid-cols-2 gap-x-6 gap-y-7 text-center sm:grid-cols-3">
            {HERO_SIX_METRICS.map((metric, idx) => (
              <MobileAnimatedMetric key={metric.label} metric={metric} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
