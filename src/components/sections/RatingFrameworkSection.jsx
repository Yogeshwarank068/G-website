import { motion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { RATING_FRAMEWORK_DATA } from '@/data/home';

/**
 * Holistic Performance Evaluation section:
 * - Mobile (< md): centered section name + continuous left-to-right marquee of the 9 parameter names.
 * - Larger screens (md+): hidden.
 */
export function RatingFrameworkSection() {
  const parameters = RATING_FRAMEWORK_DATA.parameters;

  return (
    <Section
      id="rating-framework"
      spacing="lg"
      className="relative overflow-hidden bg-[#182920] text-[#F6F4EC] md:hidden"
    >
      {/* Soft warm champagne architectural vignette */}
      <div
        className="pointer-events-none absolute -right-48 -top-48 h-[32rem] w-[32rem] rounded-full bg-[#C6A464]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-48 h-[32rem] w-[32rem] rounded-full bg-[#84A38D]/10 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10 px-4 sm:px-6">
        {/* Centered Section Title */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#FAF8F2] sm:text-4xl">
            {RATING_FRAMEWORK_DATA.title}
          </h2>
        </Reveal>

        {/* Mobile (< md): Continuous Left-to-Right Marquee of the 9 Parameter Names Only */}
        <div className="mt-5 overflow-hidden py-1" aria-label="GreenCo 9 Evaluation Areas">
          <motion.div
            className="flex w-max items-center gap-8"
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            {[...parameters, ...parameters].map((param, idx) => (
              <span
                key={`${param.name}-${idx}`}
                className="shrink-0 whitespace-nowrap font-display text-base font-semibold text-[#FAF8F2]"
              >
                {param.name}
              </span>
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
