import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { TOPIC_MICROSITES } from '@/data/topics';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';

/**
 * Dedicated topic microsite page rendering only the specific section/content
 * selected from a navbar dropdown menu item.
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

  return (
    <>
      <PageHeader
        eyebrow={topic.eyebrow}
        title={topic.title}
        description={topic.description}
        breadcrumbLabel={topic.title}
        actions={
          topic.ctaExternal ? (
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
          )
        }
      />

      {/* Focused Metrics & Highlights for this Topic */}
      <Section surface="white" spacing="lg">
        <Container size="wide" className="space-y-12">
          {topic.metrics && topic.metrics.length > 0 && (
            <Reveal>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {topic.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-surface-natural p-6"
                  >
                    <WaveHoverLayer />
                    <div className="font-display text-2xl font-bold text-forest sm:text-3xl">
                      {metric.value}
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-foreground-secondary sm:text-sm">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {topic.highlights && topic.highlights.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {topic.highlights.map((item, idx) => (
                <Reveal key={item.title} delay={Math.min(idx * 0.05, 0.2)}>
                  <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs transition-all duration-fast hover:border-primary/40 hover:shadow-md">
                    <WaveHoverLayer />
                    <div>
                      <h2 className="font-display text-lg font-bold text-forest sm:text-xl">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {topic.categoryPath && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <span className="text-xs font-medium text-foreground-secondary">
                Part of the <strong className="text-forest">{topic.category}</strong> section
              </span>
              <Link
                to={topic.categoryPath}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:text-forest"
              >
                <span>View Full {topic.category} Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </Container>
      </Section>

      <CTABanner />
    </>
  );
}
