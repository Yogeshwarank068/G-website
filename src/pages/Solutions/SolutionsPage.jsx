import { ArrowRight, CheckCircle2, Droplets, ExternalLink, GraduationCap, Leaf, Recycle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { CERTIFICATIONS_AND_SERVICES_DATA } from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const CERT_ICONS = [Recycle, Droplets, Leaf];

/**
 * Dedicated Solutions & Services page surfacing CII-Godrej GBC's 6 technical
 * advisory services, 3 specialized certifications, and training modules.
 */
export default function SolutionsPage() {
  useDocumentTitle(
    'Solutions & Services',
    'Advisory, specialized certifications, LCA, net-zero roadmaps, CBAM readiness, and training by CII-Godrej GBC.'
  );

  const { certifications, services, servicesDescription } = CERTIFICATIONS_AND_SERVICES_DATA;

  return (
    <>
      <PageHeader
        eyebrow="Solutions & Services"
        title="Advisory, Certifications & Implementation Support."
        description={servicesDescription}
        breadcrumbLabel="Solutions & Services"
        anchors={[
          { label: 'Advisory & Technical Services', href: '#advisory' },
          { label: 'Specialized Certifications', href: '#certifications' },
          { label: 'Training & Implementation', href: '#training' },
        ]}
        actions={
          <>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link to={`${ROUTES.CONTACT}?service=Green+Strategy+and+Roadmap`}>
                Request a Consultation
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Apply for GreenCo Rating
                <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </>
        }
      />

      {/* Section 1: Advisory & Technical Services */}
      <Section id="advisory" surface="white" spacing="lg">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Advisory & Technical Services"
              title="Expert Sustainability Practice."
              description="Direct engineering and advisory engagements helping Indian enterprises quantify baselines, meet export regulations, and operationalize net-zero transitions."
            />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.code}>
                <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface-natural p-6 transition-all hover:border-primary/40 hover:bg-white hover:shadow-md">
                  <WaveHoverLayer />
                  <div className="space-y-3">
                    <span className="font-mono text-xs font-bold text-primary">{service.code}</span>
                    <h3 className="font-display text-lg font-bold leading-snug text-forest">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/70">
                    <Link
                      to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest transition-colors hover:text-primary"
                    >
                      <span>Request a Consultation</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      {/* Section 2: Specialized Certifications */}
      <Section id="certifications" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={CERTIFICATIONS_AND_SERVICES_DATA.certificationsEyebrow}
              title={CERTIFICATIONS_AND_SERVICES_DATA.certificationsTitle}
              description="Standalone facility-level verification pathways recognizing breakthroughs in waste diversion, water stewardship, and operational carbon."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {certifications.map((cert, idx) => {
              const Icon = CERT_ICONS[idx] || Leaf;
              return (
                <Reveal key={cert.title} delay={idx * 0.06}>
                  <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
                    <WaveHoverLayer />
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/20 bg-surface-mist text-forest">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <Badge variant="mint">{cert.tier}</Badge>
                      </div>
                      <h3 className="font-display text-xl font-bold leading-snug text-forest">
                        {cert.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-secondary">
                        {cert.description}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-4">
                      <Link
                        to={`${ROUTES.RATING}#certifications`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-primary"
                      >
                        <span>View Criteria</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Section 3: Training & Implementation */}
      <Section id="training" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Training & Implementation"
                title="Capacity Building & Technical Modules"
                description="Structured 2-day advanced workshops and self-paced e-learning modules aligned to the 1,000-point GreenCo Version 3 framework."
              />
            </Reveal>
            <Button asChild variant="outline" className="rounded-full shrink-0">
              <a href={EXTERNAL_PORTALS.ELEARNING} target="_blank" rel="noopener noreferrer">
                <GraduationCap className="mr-1.5 h-4 w-4" aria-hidden="true" />
                Open CII E-Learning Portal
                <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RATING_PAGE_DATA.process.trainingModules.map((module) => (
              <div
                key={module}
                className="flex items-start gap-3 rounded-2xl border border-border bg-surface-natural px-5 py-4"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-sm font-medium text-forest">{module}</span>
              </div>
            ))}
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Work With CII-Godrej GBC"
            title="Need Advisory or Rating Readiness Support?"
            description="Connect with our technical team to scope LCA, CBAM, net-zero roadmaps, or facility-level GreenCo registration."
            primaryAction={{
              label: 'Request a Consultation',
              to: `${ROUTES.CONTACT}?service=Green+Strategy+and+Roadmap`,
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
