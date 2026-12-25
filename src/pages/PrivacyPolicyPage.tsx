import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { SEOHead } from '../components/seo/SEOHead';
import { buildBreadcrumbSchema } from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';

const TOC = [
  { id: 'intro', label: '1. Introduction' },
  { id: 'collect', label: '2. Information We May Collect' },
  { id: 'use', label: '3. How We Use Your Information' },
  { id: 'whatsapp', label: '4. WhatsApp Communication' },
  { id: 'storage', label: '5. Information Storage' },
  { id: 'cookies', label: '6. Cookies and Analytics' },
  { id: 'third-party', label: '7. Third-Party Services' },
  { id: 'security', label: '8. Data Security' },
  { id: 'rights', label: '9. Customer Rights and Requests' },
  { id: 'children', label: "10. Children's Privacy" },
  { id: 'updates', label: '11. Policy Updates' },
  { id: 'contact', label: '12. Contact Information' },
];

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Sree RK Mobile Service & Accessories"
        description="Privacy Policy explaining how Sree RK Mobile Service & Accessories handles enquiry details, WhatsApp communication and third-party services."
        canonicalPath="/privacy-policy"
        ogType="article"
        jsonLd={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />

      <section className="section section-ice" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
          <h1 className="section-title">Privacy Policy</h1>
          <p className="section-subtitle">
            <strong>{BUSINESS.name}</strong> · Last Updated: {BUSINESS.lastUpdated}
          </p>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: '2.5rem' }}>
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="Privacy Policy table of contents">
            <h2>On This Page</h2>
            <ul>
              {TOC.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="legal-doc">
            <section className="legal-section" id="intro">
              <h2>1. Introduction</h2>
              <p>
                {BUSINESS.name} respects the privacy of customers and website visitors. This
                Privacy Policy explains how information may be collected, used and handled when you
                visit our website or contact us regarding our mobile repair services.
              </p>
            </section>

            <section className="legal-section" id="collect">
              <h2>2. Information We May Collect</h2>
              <p>Depending on how you interact with our website, we may receive:</p>
              <ul>
                <li>Name and contact number.</li>
                <li>Mobile brand and model.</li>
                <li>Description of the repair issue.</li>
                <li>Information provided through WhatsApp enquiries.</li>
                <li>Information voluntarily shared through enquiry forms.</li>
              </ul>
              <p>We do not intentionally request unnecessary personal information.</p>
            </section>

            <section className="legal-section" id="use">
              <h2>3. How We Use Your Information</h2>
              <p>Information provided by customers may be used to:</p>
              <ul>
                <li>Respond to mobile repair enquiries.</li>
                <li>Understand device problems and service requirements.</li>
                <li>Communicate estimated repair costs.</li>
                <li>Confirm service availability.</li>
                <li>Coordinate customer communication.</li>
                <li>Improve customer service.</li>
              </ul>
            </section>

            <section className="legal-section" id="whatsapp">
              <h2>4. WhatsApp Communication</h2>
              <p>
                When you select a WhatsApp enquiry option or submit an enquiry form, the website
                opens WhatsApp with a prefilled message containing the information you entered.
              </p>
              <p>You control whether to send that message.</p>
              <p>
                WhatsApp communication is also subject to WhatsApp&apos;s own privacy policy and
                terms.
              </p>
            </section>

            <section className="legal-section" id="storage">
              <h2>5. Information Storage</h2>
              <p>
                This website&apos;s enquiry forms generate prefilled WhatsApp messages directly in
                your browser without storing submitted form data in a website database.
              </p>
              <p>
                If additional analytics, hosting logs, backend storage or other third-party services
                are introduced later, their applicable data handling practices will be disclosed in
                an updated version of this policy.
              </p>
            </section>

            <section className="legal-section" id="cookies">
              <h2>6. Cookies and Analytics</h2>
              <p>
                This website does not currently configure advertising cookies or third-party
                behavioral analytics scripts.
              </p>
              <p>
                If analytics or advertising technologies are configured in the future, this policy
                will be updated to accurately explain the providers, purposes and available consent
                controls.
              </p>
            </section>

            <section className="legal-section" id="third-party">
              <h2>7. Third-Party Services</h2>
              <p>Our website may link to or embed third-party services such as:</p>
              <ul>
                <li>WhatsApp.</li>
                <li>Google Maps.</li>
                <li>Google Business Profile (when linked).</li>
                <li>Verified social media platforms (when linked).</li>
              </ul>
              <p>These services operate under their own privacy policies and terms.</p>
            </section>

            <section className="legal-section" id="security">
              <h2>8. Data Security</h2>
              <p>
                Reasonable measures are taken to protect customer information handled through our
                business communication channels. However, no online communication or electronic
                storage method can be guaranteed completely secure.
              </p>
            </section>

            <section className="legal-section" id="rights">
              <h2>9. Customer Rights and Requests</h2>
              <p>
                Customers may contact us to ask about personal information they have shared with the
                business or request correction or deletion where applicable. Requests will be
                handled subject to applicable legal obligations and any necessary service records.
              </p>
            </section>

            <section className="legal-section" id="children">
              <h2>10. Children&apos;s Privacy</h2>
              <p>
                Our website is intended for general customers and is not specifically designed to
                collect personal information from children.
              </p>
            </section>

            <section className="legal-section" id="updates">
              <h2>11. Policy Updates</h2>
              <p>
                This Privacy Policy may be updated when website functionality, business practices or
                applicable legal requirements change. The latest revision date will be displayed on
                this page.
              </p>
            </section>

            <section className="legal-section" id="contact">
              <h2>12. Contact Information</h2>
              <p>For privacy-related questions, contact:</p>
              <p>
                <strong>{BUSINESS.name}</strong>
                <br />
                Phone:{' '}
                <a href={BUSINESS.phoneHref} className="accordion-link">
                  {BUSINESS.phoneDisplay}
                </a>
                <br />
                Address: {BUSINESS.fullAddress}.
              </p>
              <p>
                You may also review our{' '}
                <Link to="/terms-and-conditions" className="accordion-link">
                  Terms &amp; Conditions
                </Link>{' '}
                or visit our{' '}
                <Link to="/contact" className="accordion-link">
                  Contact page
                </Link>
                .
              </p>
            </section>

            <div className="legal-note">
              This policy is a practical website draft and not a substitute for formal legal review.
              Confirm actual business practices and applicable legal requirements before publishing.
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
