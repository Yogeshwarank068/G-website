import { ArrowRight, Mail, Phone, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { COMPANIES_PAGE_DATA } from '@/data/companies';
import { ABOUT_GREENCO_DATA } from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * Initiatives page consolidating verified collective action platforms:
 * GreenCo Regional Forums, MSME adoption metrics, and State SPCB partnerships.
 */
export default function InitiativesPage() {
  useDocumentTitle(
    'Initiatives',
    'GreenCo Regional Forums, MSME sustainability adoption, and State Pollution Control Board partnerships.'
  );

  const { forums } = COMPANIES_PAGE_DATA;
  const msmeStats = ABOUT_GREENCO_DATA.adoptionGrid.filter((stat) =>
    stat.label.toLowerCase().includes('sme')
  );

  return (
    <>
      <PageHeader
        eyebrow="Initiatives & Collective Action"
        title="Forums, MSME Adoption & Regulatory Partnerships."
        description="Industry-led platforms advancing peer learning, clean technology deployment, and voluntary sustainability transformation across India."
        breadcrumbLabel="Initiatives"
        anchors={[
          { label: 'GreenCo Forums', href: '#forums' },
          { label: 'MSME Adoption', href: '#msme' },
          { label: 'State Partnerships', href: '#partnerships' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link to={`${ROUTES.CONTACT}?service=GreenCo+Forum+Membership`}>
              Partner / Get Involved
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      {/* Section 1: GreenCo Regional Forums */}
      <Section id="forums" surface="white" spacing="lg">
        <Container size="wide" className="space-y-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-5 lg:col-span-7">
              <SectionHeading
                eyebrow={forums.eyebrow}
                title={forums.title}
                description={forums.description}
              />
              {forums.paragraphs.map((text) => (
                <p key={text} className="text-sm leading-relaxed text-foreground-secondary">
                  {text}
                </p>
              ))}
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                {forums.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-surface-natural p-5"
                  >
                    <p className="font-display text-2xl font-bold text-forest">{stat.value}</p>
                    <p className="mt-1 text-xs font-medium text-foreground-secondary">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-[#12261A] p-7 text-white space-y-4">
                <div className="flex items-center gap-2 text-[#4ADE80]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider">Forum Coordinator</span>
                </div>
                <p className="font-display text-xl font-bold">{forums.contactLead.name}</p>
                <p className="text-sm text-white/75">{forums.contactLead.role}</p>
                <div className="space-y-2 border-t border-white/15 pt-4 text-sm">
                  <a
                    href={`mailto:${forums.contactLead.email}`}
                    className="flex items-center gap-2 text-white/85 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>{forums.contactLead.email}</span>
                  </a>
                  <a
                    href={`tel:${forums.contactLead.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 text-white/85 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>{forums.contactLead.phone}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Section 2: MSME Adoption Snapshot */}
      <Section id="msme" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="MSME & SME Programmes"
              title="Driving Sustainability Across Small & Medium Enterprises"
              description="Verified GreenCo participation and annual savings reported by SMEs adopting the voluntary life-cycle framework."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {msmeStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-border bg-white p-7 shadow-sm"
              >
                <p className="font-display text-4xl font-bold text-forest">
                  {stat.prefix ?? ''}
                  {stat.value.toLocaleString()}
                  {stat.suffix ?? ''}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 3: State Regulatory Partnerships */}
      <Section id="partnerships" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Regulatory Collaborations"
              title="State Pollution Control Board Alliances"
              description="Co-created incentive frameworks supporting voluntary industrial greening in Rajasthan and Karnataka."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[RATING_PAGE_DATA.statePrograms.rspcb, RATING_PAGE_DATA.statePrograms.kspcb].map(
              (program) => (
                <div
                  key={program.name}
                  className="rounded-3xl border border-border bg-surface-natural p-7 space-y-4"
                >
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wider">SPCB Partnership</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-forest">{program.name}</h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {program.summary}
                  </p>
                  <Link
                    to={`${ROUTES.RATING}#programs`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-primary"
                  >
                    <span>Explore Program Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )
            )}
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Get Involved"
            title="Collaborate With the GreenCo Council"
            description="Join a regional GreenCo Forum or connect with CII-Godrej GBC to explore partnership and sector-level opportunities."
            primaryAction={{
              label: 'Contact the GreenCo Team',
              to: ROUTES.CONTACT,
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
