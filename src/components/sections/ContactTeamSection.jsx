import { Mail, Phone } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';

const TEAM_CONTACTS = [
  {
    department: 'GreenCo Marketing',
    name: 'Madanmohan Reddy N',
    role: 'Senior Counsellor',
    organization: 'CII Sohrabji Godrej Green Business Centre',
    email: 'madan.reddy@cii.in',
    phone: '+91-9963551344',
  },
  {
    department: 'GreenCo Forums',
    name: 'A Sowjanya',
    role: 'Counsellor',
    organization: 'CII Sohrabji Godrej Green Business Centre',
    email: 'a.sowjanya@cii.in',
    phone: '+91-98852-54516',
  },
  {
    department: 'GreenCo Projects and Services',
    name: 'Shiny Samuel',
    role: 'Senior Counsellor',
    organization: 'CII Sohrabji Godrej Green Business Centre',
    email: 'shiny.samuel@cii.in',
    phone: '+91-73065-65122',
  },
  {
    department: 'GreenCo E-Learning and Events',
    name: 'DPV Suresh',
    role: 'Senior Manager',
    organization: 'CII Sohrabji Godrej Green Business Centre',
    email: 'suresh.dpv@cii.in',
    phone: '+91-9963883976',
  },
];

/**
 * Responsive GreenCo regional & departmental contact desk section placed above the footer.
 */
export function ContactTeamSection() {
  return (
    <Section id="contact-team" surface="white" spacing="lg" className="border-t border-border">
      <Container size="wide" className="px-4 sm:px-6 min-[1440px]:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Intro */}
          <Reveal className="space-y-3 lg:col-span-4">
            <span className="inline-block border-b-2 border-[#31744c] pb-1 text-xs font-semibold uppercase tracking-wider text-[#31744c]">
              For Any Queries
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#173d2a] sm:text-4xl">
              Contact Us
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-foreground-secondary">
              Connect directly with our CII Sohrabji Godrej Green Business Centre team for ratings,
              forums, advisory services, and training programmes.
            </p>
          </Reveal>

          {/* Right 2x2 Responsive Contact Grid */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#173d2a]/15 pt-8 sm:grid-cols-2 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {TEAM_CONTACTS.map((person, idx) => (
              <Reveal key={person.email} delay={idx * 0.05}>
                <div className="space-y-2 border-l-2 border-[#31744c] pl-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#31744c]">
                    {person.department}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#173d2a] sm:text-lg">
                    {person.name}
                  </h3>
                  <p className="text-xs font-medium text-foreground-secondary">
                    {person.role} · {person.organization}
                  </p>
                  <div className="space-y-1 pt-1 text-xs sm:text-sm">
                    <a
                      href={`mailto:${person.email}`}
                      className="flex items-center gap-2 text-[#173d2a] transition-colors hover:text-[#31744c]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#31744c]" aria-hidden="true" />
                      <span className="break-all">{person.email}</span>
                    </a>
                    <a
                      href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-2 text-[#173d2a] transition-colors hover:text-[#31744c]"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#31744c]" aria-hidden="true" />
                      <span>{person.phone}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
