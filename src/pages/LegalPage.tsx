import React from 'react';
import { COMPANY } from '../data/company';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <>
      <PageMeta
        title={
          isPrivacy
            ? 'Privacy Policy — Axentra Technologies'
            : 'Terms of Service — Axentra Technologies'
        }
        description={
          isPrivacy
            ? 'Privacy practices for Axentra Technologies website and project inquiry submissions.'
            : 'Terms governing use of the Axentra Technologies website and internship workspace.'
        }
      />

      <Section variant="white" className="pt-16 pb-24">
        <Container size="narrow">
          <Reveal direction="down" immediate>
            <SectionHeading
              eyebrow="Legal"
              title={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              align="left"
              as="h1"
            />
          </Reveal>

          <Reveal direction="up" immediate delay={0.1}>
            <div className="mt-10 space-y-6 text-[15px] leading-[1.7] text-[#6e6e73]">
            {isPrivacy ? (
              <>
                <p>
                  {COMPANY.legalName} ({COMPANY.tagline}) respects your privacy. Information
                  submitted through our project inquiry form—such as your name, company, email
                  address, optional phone or WhatsApp number, selected service, estimated budget
                  in INR, and project description—is used solely to review your request and respond
                  to you.
                </p>
                <p>
                  When direct email delivery is enabled on the server, inquiry details are
                  forwarded to our business inbox via the Resend email API. When unavailable, the
                  form lets you open a prefilled draft in your own email application instead.
                </p>
                <p>
                  Internship workspace preferences (selected domain track and sample or locally
                  saved certificate records) are stored locally in your browser via{' '}
                  <code className="text-[13.5px] bg-black/[0.05] px-1.5 py-0.5 rounded font-mono text-[#1d1d1f]">
                    localStorage
                  </code>{' '}
                  and are not synced to a centralized registry unless a backend database is added.
                </p>
                <p>
                  For any privacy questions or data removal requests, contact us at{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-[#0066cc] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing the {COMPANY.legalName} website, you agree to use its pages,
                  contact forms, and internship workspace tools responsibly and for lawful purposes.
                </p>
                <p>
                  Project engagements, timelines, deliverables, payment milestones, and pricing are
                  governed by separate written agreements executed between {COMPANY.legalName} and
                  each client.
                </p>
                <p>
                  Internship certificate record lookup currently checks browser-local sample and
                  saved records; official issuance confirmations should be requested directly via
                  email.
                </p>
                <p>
                  For questions regarding these terms, reach out to{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-[#0066cc] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            )}
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
