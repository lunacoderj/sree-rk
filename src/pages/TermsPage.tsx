import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { SEOHead } from '../components/seo/SEOHead';
import { buildBreadcrumbSchema } from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';

const TOC = [
  { id: 't-intro', label: '1. Introduction' },
  { id: 't-info', label: '2. Website Information' },
  { id: 't-services', label: '3. Mobile Repair Services' },
  { id: 't-pricing', label: '4. Repair Estimates and Pricing' },
  { id: 't-approval', label: '5. Inspection and Approval' },
  { id: 't-resp', label: '6. Customer Responsibilities' },
  { id: 't-data', label: '7. Data and Device Security' },
  { id: 't-parts', label: '8. Spare Parts & Limitations' },
  { id: 't-timelines', label: '9. Service Timelines' },
  { id: 't-whatsapp', label: '10. Enquiries and WhatsApp' },
  { id: 't-links', label: '11. Third-Party Links' },
  { id: 't-ip', label: '12. Content & IP' },
  { id: 't-limit', label: '13. Limitation of Information' },
  { id: 't-changes', label: '14. Changes to Terms' },
  { id: 't-law', label: '15. Governing Law' },
  { id: 't-contact', label: '16. Contact Information' },
];

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions | Sree RK Mobile Service & Accessories"
        description="Terms & Conditions governing website use, repair estimates, device inspection, customer responsibilities and WhatsApp enquiries for Sree RK Mobile Service & Accessories."
        canonicalPath="/terms-and-conditions"
        ogType="article"
        jsonLd={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ])}
      />

      <section className="section section-ice" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
          />
          <h1 className="section-title">Terms &amp; Conditions</h1>
          <p className="section-subtitle">
            <strong>{BUSINESS.name}</strong> · Last Updated: {BUSINESS.lastUpdated}
          </p>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: '2.5rem' }}>
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="Terms and Conditions table of contents">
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
            <section className="legal-section" id="t-intro">
              <h2>1. Introduction</h2>
              <p>Welcome to the website of {BUSINESS.name}.</p>
              <p>
                By accessing or using this website, you agree to these Terms &amp; Conditions.
                Please read them carefully before using the website or contacting us through its
                enquiry features.
              </p>
            </section>

            <section className="legal-section" id="t-info">
              <h2>2. Website Information</h2>
              <p>
                This website provides general information about our mobile repair services, business
                location, contact details and available service categories. Information displayed on
                the website is intended for general guidance and does not constitute a confirmed
                repair quotation.
              </p>
            </section>

            <section className="legal-section" id="t-services">
              <h2>3. Mobile Repair Services</h2>
              <p>We provide mobile servicing and repair assistance for various smartphone brands and models, including:</p>
              <ul>
                <li>Display and screen replacement.</li>
                <li>Battery replacement.</li>
                <li>Charging port repair.</li>
                <li>Camera repair.</li>
                <li>Speaker and microphone repair.</li>
                <li>Software troubleshooting and supported unlocking (with ownership verification).</li>
                <li>Water damage inspection.</li>
                <li>Motherboard and IC-level repair.</li>
              </ul>
              <p>
                Actual service availability depends on the device model, nature of the problem,
                technical feasibility and spare-parts availability.
              </p>
            </section>

            <section className="legal-section" id="t-pricing">
              <h2>4. Repair Estimates and Pricing</h2>
              <p>We aim to provide budget-friendly and reasonable repair charges. However:</p>
              <ul>
                <li>Repair charges vary according to the device model and issue.</li>
                <li>Final estimates may change after device inspection.</li>
                <li>Spare-parts availability can affect the price.</li>
                <li>Customers should approve the applicable estimate before repair work begins.</li>
              </ul>
              <p>
                No fixed repair price or delivery time is guaranteed unless specifically confirmed
                by the business.
              </p>
            </section>

            <section className="legal-section" id="t-approval">
              <h2>5. Device Inspection and Customer Approval</h2>
              <p>
                Customers should provide accurate information about their device and its known
                issues. Repair work proceeds after the customer has been informed of the applicable
                estimate and has approved the required work. Additional issues discovered during
                servicing may require further discussion and approval.
              </p>
            </section>

            <section className="legal-section" id="t-resp">
              <h2>6. Customer Responsibilities</h2>
              <p>Customers are encouraged to:</p>
              <ul>
                <li>Back up important personal data before submitting a device for repair.</li>
                <li>Remove sensitive information where practical.</li>
                <li>Disclose previous repair attempts or known device damage.</li>
                <li>Provide accurate contact information.</li>
                <li>Collect their devices according to arrangements made with the business.</li>
              </ul>
            </section>

            <section className="legal-section" id="t-data">
              <h2>7. Data and Device Security</h2>
              <p>
                Mobile repair may involve diagnostic procedures or software-related work. Customers
                should back up important data before servicing. Data preservation cannot be
                guaranteed in every repair situation, especially when a device has storage,
                motherboard or software faults. Any specific data-related arrangements should be
                discussed before repair.
              </p>
            </section>

            <section className="legal-section" id="t-parts">
              <h2>8. Spare Parts and Repair Limitations</h2>
              <p>
                Repair feasibility depends on device condition, technical requirements and
                availability of compatible components. Replacement parts and repair outcomes may
                vary by model. Any applicable part warranty or service warranty must be communicated
                separately at the time of the repair; do not assume all repairs carry the same
                warranty.
              </p>
            </section>

            <section className="legal-section" id="t-timelines">
              <h2>9. Service Timelines</h2>
              <p>
                Repair completion times depend on the nature of the issue, diagnosis, parts
                availability and repair complexity. Any estimated delivery time communicated by the
                business is an estimate and may change when unexpected technical issues arise.
              </p>
            </section>

            <section className="legal-section" id="t-whatsapp">
              <h2>10. Website Enquiries and WhatsApp</h2>
              <p>
                Website enquiry forms open WhatsApp with a prefilled message. Sending an enquiry
                does not automatically confirm:
              </p>
              <ul>
                <li>A repair appointment.</li>
                <li>Spare-parts availability.</li>
                <li>A confirmed quotation.</li>
                <li>A repair completion date.</li>
              </ul>
              <p>The business must confirm relevant arrangements separately.</p>
            </section>

            <section className="legal-section" id="t-links">
              <h2>11. Third-Party Links</h2>
              <p>
                The website may contain links to external services such as WhatsApp, Google Maps and
                social media platforms. Sree RK does not control the independent terms, availability
                or privacy practices of those external services.
              </p>
            </section>

            <section className="legal-section" id="t-ip">
              <h2>12. Website Content and Intellectual Property</h2>
              <p>
                Website text, original branding, graphics and other business materials should not be
                reproduced or commercially reused without appropriate permission. Third-party
                trademarks and logos remain the property of their respective owners and are
                displayed for identification purposes.
              </p>
            </section>

            <section className="legal-section" id="t-limit">
              <h2>13. Limitation of Website Information</h2>
              <p>
                We aim to maintain accurate website information. However, service availability,
                pricing, contact details and other business information may change. Customers should
                contact the business to confirm current service details. Nothing in these terms is
                intended to exclude rights or remedies that cannot legally be excluded under
                applicable law.
              </p>
            </section>

            <section className="legal-section" id="t-changes">
              <h2>14. Changes to These Terms</h2>
              <p>
                These Terms &amp; Conditions may be updated from time to time. The latest revision
                date will be displayed on this page.
              </p>
            </section>

            <section className="legal-section" id="t-law">
              <h2>15. Governing Law</h2>
              <p>
                These terms are intended to be governed by applicable laws of India. Any disputes
                will be addressed in accordance with applicable law and jurisdictional requirements.
              </p>
            </section>

            <section className="legal-section" id="t-contact">
              <h2>16. Contact Information</h2>
              <p>For questions about these Terms &amp; Conditions:</p>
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
                See also our{' '}
                <Link to="/privacy-policy" className="accordion-link">
                  Privacy Policy
                </Link>{' '}
                or visit our{' '}
                <Link to="/contact" className="accordion-link">
                  Contact page
                </Link>
                .
              </p>
            </section>

            <div className="legal-note">
              These are practical website policy drafts, not a substitute for legal review. Confirm
              actual business practices and applicable legal requirements before publishing.
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
