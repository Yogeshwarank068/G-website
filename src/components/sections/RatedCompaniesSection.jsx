import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { RECENT_RATED_COMPANIES } from '@/data/home';

const PLATINUM_COMPANIES = RECENT_RATED_COMPANIES.filter(
  (item) => item.tier === 'Platinum+' || item.tier === 'Platinum'
);

const TAILARK_STATS = [
  {
    value: '1,000',
    suffix: '+',
    title: 'GreenCo Rated Companies',
    description: 'Verified life-cycle assessments across India.',
  },
  {
    value: '1,500',
    suffix: '+',
    title: 'Working on GreenCo',
    description: 'Manufacturing & service units nationwide.',
  },
  {
    value: '₹5,136',
    suffix: ' Cr',
    title: 'Savings Achieved',
    description: 'Verified resource gains across 20.4 GWp RE.',
  },
];

/**
 * Recent GreenCo Rated Companies section styled after @tailark/stats-2:
 * dark-surface editorial header, Platinum+ & Platinum company showcase
 * (without displaying tier labels), and a 3-column stats strip.
 */
export function RatedCompaniesSection() {
  return (
    <Section
      id="rated-companies"
      surface="dark"
      spacing="lg"
      className="relative overflow-hidden border-t border-white/10"
    >
      {/* Ambient emerald radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10 space-y-6 md:space-y-8">
        {/* Header Row */}
        <Reveal>
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
              GreenCo Rated Leaders
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Recent GreenCo Rated Companies.
            </h2>
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              Leading Indian industrial plants and service campuses verified under CII-GreenCo
              environmental standards.
            </p>
          </div>
        </Reveal>

        {/* Platinum+ & Platinum Companies Grid (without tier labels) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLATINUM_COMPANIES.map((entry) => (
            <article
              key={entry.id}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-white/[0.06]"
            >
              <a
                href={entry.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${entry.company} official website`}
                className="flex h-full flex-col justify-between rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white">
                    <img
                      src={entry.image}
                      alt={entry.company}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-medium text-emerald-300/90">
                      {entry.sector}
                    </span>
                    <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-white group-hover:text-emerald-200 sm:text-base">
                      {entry.company}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-1 text-xs text-white/65">
                  <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span className="truncate">{entry.location}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
                    aria-hidden="true"
                  />
                </div>
              </a>
            </article>
          ))}
        </div>

        {/* @tailark/stats-2 3-Column Stats Strip with Vertical Dividers */}
        <div className="pt-10">
          <div className="grid grid-cols-1 divide-y divide-white/10 text-center md:grid-cols-3 md:divide-x md:divide-y-0">
            {TAILARK_STATS.map((stat) => (
              <div key={stat.title} className="px-6 py-6 md:py-2">
                <div className="font-display text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
                  {stat.value}
                  <span className="ml-0.5 text-2xl font-semibold text-emerald-400 sm:text-3xl">
                    {stat.suffix}
                  </span>
                </div>
                <div className="mt-3 text-sm font-semibold text-white">{stat.title}</div>
                <p className="mt-1 text-xs text-white/65 sm:text-sm">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Directory Action */}
        <div className="flex justify-center pt-2">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-emerald-400 text-[#0B120E] hover:bg-emerald-300"
          >
            <Link to={ROUTES.COMPANIES}>
              View All Rated Companies
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
