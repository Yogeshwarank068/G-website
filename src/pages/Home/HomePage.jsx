import { AboutGreenCoSection } from '@/components/sections/AboutGreenCoSection';
import { CertificationsAndServicesSection } from '@/components/sections/CertificationsAndServicesSection';
import { ContactTeamSection } from '@/components/sections/ContactTeamSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { RatedCompaniesSection } from '@/components/sections/RatedCompaniesSection';
import { RatingFrameworkSection } from '@/components/sections/RatingFrameworkSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * Complete GreenCo Homepage assembling the approved bidirectional video hero
 * with organizational, rating, services, company, about, and contact sections.
 */
export default function HomePage() {
  useDocumentTitle(
    'GreenCo Rating System',
    'CII GreenCo Rating System — Holistic environmental sustainability rating framework for manufacturing and service enterprises.'
  );

  return (
    <>
      <HeroSection />
      <RatingFrameworkSection />
      <CertificationsAndServicesSection />
      <RatedCompaniesSection />
      <AboutGreenCoSection />
      <ContactTeamSection />
    </>
  );
}
