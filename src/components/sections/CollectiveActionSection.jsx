import { ArrowRight, Factory, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { ROUTES } from '@/constants/routes';

const INITIATIVE_CARDS = [
  {
    icon: Users,
    eyebrow: 'Peer Collaboration',
    title: '12 Active GreenCo Forums',
    description:
      'Triannual regional forums hosted at rated facilities where member enterprises share practical conservation projects and shop-floor outcomes.',
    to: `${ROUTES.INITIATIVES}#forums`,
    cta: 'Explore Forums',
  },
  {
    icon: Factory,
    eyebrow: 'MSME Transition',
    title: '120 Rated SMEs & 150 Working',
    description:
      'Helping small and medium enterprises achieve measurable resource efficiency with ₹35M/yr in reported annual savings.',
    to: `${ROUTES.INITIATIVES}#msme`,
    cta: 'View MSME Snapshot',
  },
  {
    icon: ShieldCheck,
    eyebrow: 'Regulatory Partnerships',
    title: 'RSPCB & KSPCB Alliances',
    description:
      'Joint State Pollution Control Board initiatives linking voluntary GreenCo rating levels with consent fee reductions and state recognition.',
    to: `${ROUTES.INITIATIVES}#partnerships`,
    cta: 'View State Programs',
  },
];

/**
 * Homepage Collective Action section bridging Solutions and Rated Companies
 * with verified GreenCo Forums, MSME adoption, and State SPCB partnerships.
 */
export function CollectiveActionSection() {
  return (
    <Section id="collective-action" surface="natural" spacing="lg" className="border-t border-border">
      <Container size="wide" className="space-y-6 md:space-y-10">
        <div className="flex flex-col justify-between gap-4 md:gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Collective Action"
              title="Forums, MSME Programmes & Regulatory Alliances."
              description="Collaborative industry platforms scaling voluntary sustainability adoption across India."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              to={ROUTES.INITIATIVES}
              className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-5 py-2 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
            >
              <span>All Initiatives</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {INITIATIVE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 0.06}>
                <Link
                  to={card.to}
                  className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <WaveHoverLayer />
                  <div className="space-y-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/20 bg-surface-mist text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-display text-xl font-bold leading-snug text-forest">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-forest group-hover:text-primary">
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
