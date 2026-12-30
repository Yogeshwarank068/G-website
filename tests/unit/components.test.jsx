import { describe, expect, it } from 'vitest';
import { render, screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TextLink } from '@/components/ui/TextLink';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { StatsGrid } from '@/components/sections/StatBlock';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { CertificationCard } from '@/components/sections/CertificationCard';
import { CTABanner } from '@/components/sections/CTABanner';
import { MediaTextSection } from '@/components/sections/MediaTextSection';

describe('Design System Reusable Components', () => {
  it('opens and closes mobile menu with persistent Apply for GreenCo Rating CTA', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
    await user.click(toggle);

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile Navigation' });
    expect(mobileNav).toBeInTheDocument();
    expect(mobileNav.querySelector('a[href="https://green-co.cubegtp.com"]')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }));
    await waitForElementToBeRemoved(() =>
      screen.queryByRole('navigation', { name: 'Mobile Navigation' })
    );
  });

  it('renders 6 click-only desktop dropdowns, opens one at a time, and closes on Escape, outside click, or link click', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <div>
          <Header />
          <div data-testid="outside-target">Outside</div>
        </div>
      </MemoryRouter>
    );

    const expectedMenus = [
      'About Us',
      'GreenCo Rating',
      'Solutions & Services',
      'Impact & Initiatives',
      'Knowledge Centre',
      'Events & Engagement',
    ];

    for (const label of expectedMenus) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }

    const aboutTrigger = screen.getByRole('button', { name: 'About Us' });
    const ratingTrigger = screen.getByRole('button', { name: 'GreenCo Rating' });

    // Hover must NOT open the dropdown
    await user.hover(aboutTrigger);
    expect(aboutTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('menu', { name: 'About Us submenu' })).not.toBeInTheDocument();

    // Click opens the dropdown
    await user.click(aboutTrigger);
    expect(aboutTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: 'About Us submenu' })).toBeInTheDocument();

    // Clicking another menu closes the first
    await user.click(ratingTrigger);
    expect(aboutTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(ratingTrigger).toHaveAttribute('aria-expanded', 'true');

    // Escape closes the open dropdown
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(ratingTrigger).toHaveAttribute('aria-expanded', 'false');
    });

    // Outside click closes the open dropdown
    await user.click(ratingTrigger);
    expect(ratingTrigger).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByTestId('outside-target'));
    await waitFor(() => {
      expect(ratingTrigger).toHaveAttribute('aria-expanded', 'false');
    });

    // Choosing a link closes the open dropdown
    await user.click(aboutTrigger);
    await user.click(screen.getByRole('menuitem', { name: /Council overview & purpose/i }));
    await waitFor(() => {
      expect(aboutTrigger).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('renders UI primitives, layout sections, and content cards accurately', () => {
    render(
      <MemoryRouter>
        <Button variant="forest">Forest CTA</Button>
        <Badge variant="gold">Gold Tier</Badge>
        <TextLink to="/rating" showArrow>
          Explore Framework
        </TextLink>
        <SectionHeading eyebrow="Overview" title="GreenCo System" description="Framework summary" />
        <StatsGrid items={[{ value: '737+', label: 'Rated Companies' }]} />
        <FeatureGrid
          items={[
            {
              icon: <Leaf className="h-5 w-5" />,
              title: 'Energy Efficiency',
              description: 'Benchmarking thermal and electrical consumption.',
            },
          ]}
        />
        <CertificationCard
          tierLabel="Platinum"
          tierVariant="platinum"
          title="Sample Facility"
          meta={[{ label: 'Validity', value: '36 Months' }]}
        />
        <MediaTextSection
          eyebrow="Case Study"
          title="Circular Water Stewardship"
          description="Zero liquid discharge transformation."
          media={<div data-testid="media-slot" />}
          mediaCaption="Verified industrial implementation"
        />
        <CTABanner
          title="Begin Certification"
          primaryAction={{ label: 'Apply Now', href: 'https://portal.greenco.in/' }}
        />
        <Footer />
      </MemoryRouter>
    );

    expect(screen.getByRole('button', { name: 'Forest CTA' })).toBeInTheDocument();
    expect(screen.getByText('Gold Tier')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore Framework' })).toBeInTheDocument();
    expect(screen.getByText('737+')).toBeInTheDocument();
    expect(screen.getByText('Energy Efficiency')).toBeInTheDocument();
    expect(screen.getByText('Sample Facility')).toBeInTheDocument();
    expect(screen.getByTestId('media-slot')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Apply Now' })).toBeInTheDocument();
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
    expect(screen.getByText('Social')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Scroll back to top' })).toBeInTheDocument();
  });
});
