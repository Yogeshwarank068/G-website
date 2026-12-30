import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { ABOUT_GREENCO_DATA } from '@/data/home';
import { TOPIC_MICROSITES } from '@/data/topics';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';

/**
 * Dedicated topic microsite page structured as 6 total sections:
 * Header (RootLayout) + 4 balanced editorial content sections + Footer (RootLayout).
 */
export default function TopicMicrositePage() {
  const { slug } = useParams();
  const topic = slug ? TOPIC_MICROSITES[slug] : null;

  useDocumentTitle(
    topic ? topic.title : 'Page Not Found',
    topic ? topic.description : undefined
  );

  if (!topic) {
    return <NotFoundPage />;
  }

  const scopeRows = topic.scopeRows || [
    { label: 'Practice Area', value: topic.category },
    { label: 'Framework', value: 'CII-GreenCo Life-Cycle Standard' },
    { label: 'Applicability', value: 'Manufacturing plants & service campuses' },
  ];

  return (
    <>
      {/* Section 2 (after Header): Compact Forest Editorial Hero Banner */}
      <section className="relative overflow-hidden border-b border-border bg-[#12261A] py-10 text-white sm:py-12 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#22C55E]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D3B67A]/35 to-transparent"
        />

        <Container size="wide" className="relative z-10 space-y-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/70">
            <Link to={ROUTES.HOME} className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
            {topic.categoryPath ? (
              <Link to={topic.categoryPath} className="transition-colors hover:text-white">
                {topic.category}
              </Link>
            ) : (
              <span>{topic.category}</span>
            )}
            <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
            <span className="font-semibold text-[#D3B67A]">{topic.title}</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-3xl space-y-3">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#4ADE80]">
                {topic.eyebrow}
              </span>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {topic.title}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {topic.description}
              </p>
            </Reveal>

            <div className="shrink-0">
              {topic.ctaExternal ? (
                <Button asChild size="lg" variant="secondary" className="rounded-full">
                  <a href={topic.ctaHref} target="_blank" rel="noopener noreferrer">
                    {topic.ctaLabel}
                    <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg" variant="secondary" className="rounded-full">
                  <Link to={topic.ctaTo || ROUTES.CONTACT}>
                    {topic.ctaLabel || 'Get in Touch'}
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Asymmetric Editorial Overview + Campus Visual & Qualitative Scope */}
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <Container size="wide">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="space-y-5 lg:col-span-7">
              <SectionHeading eyebrow={topic.category} title={topic.overviewHeading} />

              {topic.callout && (
                <blockquote className="border-l-2 border-primary pl-4 font-display text-lg font-semibold leading-snug text-forest sm:text-xl">
                  “{topic.callout}”
                </blockquote>
              )}

              <div className="space-y-3.5 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {topic.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface-natural">
                <img
                  src={ABOUT_GREENCO_DATA.image.src}
                  alt={ABOUT_GREENCO_DATA.image.alt}
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-48 w-full object-cover sm:h-56"
                />
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-border bg-white">
                    {scopeRows.map((row) => (
                      <tr key={row.label}>
                        <th
                          scope="row"
                          className="w-36 px-4 py-3 font-semibold text-forest sm:w-40"
                        >
                          {row.label}
                        </th>
                        <td className="px-4 py-3 text-foreground-secondary">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section 4: Asymmetric Key Focus Areas (Sticky Anchor + Clean Hairline List) */}
      <section className="border-t border-border/60 bg-surface-mist py-10 sm:py-12 lg:py-14">
        <Container size="wide">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Key Areas"
                  title={topic.focusHeading}
                  description={`Structured focus areas under ${topic.title.toLowerCase()} aligned with CII-GreenCo standards.`}
                />
              </Reveal>

              {topic.categoryPath && (
                <Reveal delay={0.06}>
                  <Link
                    to={topic.categoryPath}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:text-forest"
                  >
                    <span>Explore Full {topic.category} Page</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Reveal>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-white lg:col-span-8">
              <div className="divide-y divide-border">
                {topic.focusItems.map((item, idx) => (
                  <Reveal key={item.title} delay={Math.min(idx * 0.04, 0.16)}>
                    <div className="grid grid-cols-1 gap-2 px-6 py-5 transition-colors hover:bg-surface-mist/35 sm:grid-cols-12 sm:gap-6 sm:px-7">
                      <h2 className="font-display text-base font-bold text-forest sm:col-span-5 sm:text-lg">
                        {item.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-foreground-secondary sm:col-span-7">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 5 (before Footer): Closing CTA */}
      <CTABanner />
    </>
  );
}
