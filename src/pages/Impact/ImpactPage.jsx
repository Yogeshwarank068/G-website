import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, FileDown, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { ABOUT_GREENCO_DATA, NATIONAL_SCORECARD_DATA } from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';
import { RESOURCES_PAGE_DATA } from '@/data/resources';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const DOMAIN_FILTERS = [
  { id: 'all', label: 'All Domains' },
  { id: 'climate', label: 'Climate & GHG' },
  { id: 'energy', label: 'Energy & RE' },
  { id: 'water', label: 'Water' },
  { id: 'circularity', label: 'Waste & Circularity' },
];

const METRIC_BAR_WEIGHT = {
  ghg: 78,
  electricity: 72,
  re: 90,
  thermal: 64,
  'waste-reduction': 48,
  'waste-diverted': 58,
  water: 82,
  resource: 70,
};

/**
 * Industry Impact page featuring an interactive national impact dashboard over
 * verified GreenCo scorecard metrics, adoption summary, and state SPCB impact.
 */
export default function ImpactPage() {
  useDocumentTitle(
    'Industry Impact',
    'Interactive GreenCo national environmental impact dashboard covering GHG reductions, renewable energy, water, waste, and monetary savings.'
  );

  const [selectedDomain, setSelectedDomain] = useState('all');

  const visibleMetrics = useMemo(() => {
    if (selectedDomain === 'all') return NATIONAL_SCORECARD_DATA.metrics;
    return NATIONAL_SCORECARD_DATA.metrics.filter((m) => m.domain === selectedDomain);
  }, [selectedDomain]);

  const activeChapter = NATIONAL_SCORECARD_DATA.chapters.find((c) => c.id === selectedDomain);
  const annualReport2025 = RESOURCES_PAGE_DATA.publications[0];

  return (
    <>
      <PageHeader
        eyebrow="Industry Impact"
        title="Measurable Ecological & Financial Outcomes."
        description={NATIONAL_SCORECARD_DATA.description}
        breadcrumbLabel="Industry Impact"
        anchors={[
          { label: 'Interactive Dashboard', href: '#dashboard' },
          { label: 'Adoption Scale', href: '#adoption' },
          { label: 'State SPCB Impact', href: '#state-programs' },
        ]}
        actions={
          <>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link to={ROUTES.COMPANIES}>
                Rated Companies Directory
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            {annualReport2025 && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <a href={annualReport2025.href} target="_blank" rel="noopener noreferrer">
                  <FileDown className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  Annual Report {annualReport2025.year}
                </a>
              </Button>
            )}
          </>
        }
      />

      {/* Section 1: Interactive Impact Dashboard */}
      <Section id="dashboard" surface="white" spacing="lg">
        <Container size="wide" className="space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Interactive Impact Dashboard"
                title={NATIONAL_SCORECARD_DATA.highlightMetric.value}
                description={NATIONAL_SCORECARD_DATA.highlightMetric.sublabel}
              />
            </Reveal>

            <div
              role="tablist"
              aria-label="Filter impact metrics by domain"
              className="flex flex-wrap gap-2"
            >
              {DOMAIN_FILTERS.map((filter) => {
                const isActive = selectedDomain === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedDomain(filter.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-forest bg-forest text-white'
                        : 'border-border bg-surface-natural text-foreground-secondary hover:border-primary/40 hover:text-forest'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeChapter && (
            <div className="rounded-3xl border border-primary/20 bg-surface-mist p-6 sm:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <Badge variant="forest">Domain {activeChapter.code}</Badge>
                  <h3 className="font-display text-2xl font-bold text-forest">
                    {activeChapter.title}
                  </h3>
                  <p className="max-w-2xl text-sm text-foreground-secondary">
                    {activeChapter.tagline}
                  </p>
                </div>
                <div className="shrink-0 text-left md:text-right">
                  <p className="font-display text-3xl font-bold text-forest">
                    {activeChapter.headlineMetric.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {activeChapter.headlineMetric.unit}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleMetrics.map((metric) => {
              const barWidth = METRIC_BAR_WEIGHT[metric.id] ?? 65;
              return (
                <div
                  key={metric.id}
                  className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-surface-natural p-5 transition-all hover:border-primary/40 hover:bg-white hover:shadow-sm"
                >
                  <WaveHoverLayer />
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {metric.domain}
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold tracking-tight text-forest">
                    {metric.value.toFixed(metric.decimals)}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-foreground-secondary">
                    {metric.unit}
                  </p>
                  <p className="mt-3 text-sm font-bold text-foreground">{metric.label}</p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-border/60">
                    <div
                      className="h-full rounded-full bg-forest transition-all duration-500"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Section 2: Verified Adoption Scale */}
      <Section id="adoption" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="National Footprint"
              title="GreenCo Adoption Across Indian Industry"
              description="Verified participation metrics across manufacturing units, SMEs, Indian Railways, and regional forums."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_GREENCO_DATA.adoptionGrid.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <p className="font-display text-3xl font-bold text-forest">
                  {stat.prefix ?? ''}
                  {stat.value.toLocaleString()}
                  {stat.suffix ?? ''}
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 3: State SPCB Impact */}
      <Section id="state-programs" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={RATING_PAGE_DATA.statePrograms.eyebrow}
              title={RATING_PAGE_DATA.statePrograms.title}
              description="Joint regulatory partnerships translating voluntary GreenCo performance into state-level incentives and recognition."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-surface-natural p-7 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">Rajasthan SPCB</span>
              </div>
              <h3 className="font-display text-xl font-bold text-forest">
                {RATING_PAGE_DATA.statePrograms.rspcb.name}
              </h3>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {RATING_PAGE_DATA.statePrograms.rspcb.summary}
              </p>
              <Link
                to={`${ROUTES.RATING}#programs`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-primary"
              >
                <span>View Fee Reduction & Consent Matrix</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-3xl border border-border bg-surface-natural p-7 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">Karnataka SPCB</span>
              </div>
              <h3 className="font-display text-xl font-bold text-forest">
                {RATING_PAGE_DATA.statePrograms.kspcb.name}
              </h3>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {RATING_PAGE_DATA.statePrograms.kspcb.summary}
              </p>
              <Link
                to={`${ROUTES.RATING}#programs`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-primary"
              >
                <span>View MoU Details & Contacts</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Explore Certified Units"
            title="Search Over 1,201 GreenCo Rated Facilities"
            description="Filter verified plants, Indian Railways units, airports, and service campuses by company, city, state, or rating level."
            primaryAction={{
              label: 'Open Rated Directory',
              to: ROUTES.COMPANIES,
            }}
            secondaryAction={{
              label: 'Apply for GreenCo Rating',
              href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
