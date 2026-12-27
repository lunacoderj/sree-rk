import {
  Phone,
  MessageCircle,
  MapPin,
  Navigation,
  Award,
  Calendar,
  Wallet,
  HeartHandshake,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CONTACT_FAQS } from '../data/faqs';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { TiltCard3D } from '../components/common/TiltCard3D';
import { MapSection } from '../components/common/MapSection';
import { EnquiryForm } from '../components/common/EnquiryForm';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Reveal } from '../components/common/Reveal';
import './InnerPages.css';

const CONTACT_TRUST = [
  { icon: Award, cls: '', title: 'Certified Android Technician', desc: 'Professional servicing by a certified Android specialist.' },
  { icon: Calendar, cls: 'gold', title: '5+ Years Experience', desc: 'Experienced in handling all types of mobile repairs.' },
  { icon: Wallet, cls: 'emerald', title: 'Budget-Friendly Prices', desc: 'Honest, affordable repair estimates with zero surprises.' },
  { icon: HeartHandshake, cls: 'coral', title: 'Many Happy Customers', desc: 'Trusted across Tagarapuvalasa & Visakhapatnam.' },
];

export function ContactPage() {
  return (
    <>
      <SEOHead
        title="Contact Sree RK Mobile Service & Accessories | Tagarapuvalasa"
        description="Contact Sree RK Mobile Service & Accessories in Tagarapuvalasa, Visakhapatnam. Certified Android Technician, 5+ years experience, many happy customers & budget-friendly prices. Call 9885951833."
        canonicalPath="/contact"
        jsonLd={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <section className="inner-hero">
        <div className="orb orb-blue" style={{ top: '-80px', right: '-60px' }} />
        <div className="orb orb-gold" style={{ bottom: '-60px', left: '-40px' }} />
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="inner-hero-grid">
            <div className="inner-hero-content">
              <span className="section-eyebrow emerald">Get In Touch</span>
              <h1>
                Need Mobile Repair <span className="text-gradient-vivid">Assistance?</span>
              </h1>
              <p className="inner-hero-lead">
                Talk directly with our <strong>Certified Android Technician</strong> (5+ years
                experience, many happy customers) for honest guidance at{' '}
                <strong>budget-friendly prices</strong>.
              </p>
              <div className="inner-hero-highlights">
                <span className="hero-pill">
                  <Award size={14} aria-hidden="true" />
                  Certified Android Tech
                </span>
                <span className="hero-pill">
                  <Calendar size={14} aria-hidden="true" />
                  5+ Years Experience
                </span>
                <span className="hero-pill gold">
                  <Wallet size={14} aria-hidden="true" />
                  Budget-Friendly Prices
                </span>
                <span className="hero-pill">
                  <Clock size={14} aria-hidden="true" />
                  Quick Service
                </span>
              </div>
              <div className="inner-hero-ctas">
                <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                  <Phone size={18} aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp Us
                </a>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  <Navigation size={18} aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>

            <TiltCard3D maxTilt={6}>
              <div className="hero-photo-frame">
                <OptimizedImage
                  src="/images/shop/indian-customer-trust.webp"
                  alt="Smiling Indian technician helping a happy customer at Sree RK counter"
                  aspectRatio="4 / 3"
                  eager
                />
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      <section className="section section-sky">
        <div className="container">
          <div className="contact-cards-grid">
            <Reveal>
              <TiltCard3D>
                <article className="contact-info-card">
                  <div className="contact-card-icon">
                    <Phone size={24} aria-hidden="true" />
                  </div>
                  <h2>Call Us Directly</h2>
                  <div className="contact-highlight-value">{BUSINESS.phoneDisplay}</div>
                  <p>
                    Speak directly with our technician regarding your mobile issue, parts
                    availability and budget-friendly repair estimates.
                  </p>
                  <a href={BUSINESS.phoneHref} className="btn btn-primary btn-full">
                    <Phone size={16} aria-hidden="true" />
                    Call Now
                  </a>
                </article>
              </TiltCard3D>
            </Reveal>

            <Reveal delay={0.06}>
              <TiltCard3D>
                <article className="contact-info-card">
                  <div className="contact-card-icon green">
                    <MessageCircle size={24} aria-hidden="true" />
                  </div>
                  <h2>WhatsApp Enquiry</h2>
                  <div className="contact-highlight-value" style={{ color: '#059669' }}>
                    +91 {BUSINESS.phoneDisplay}
                  </div>
                  <p>
                    Send your phone brand, model and problem on WhatsApp for quick guidance on the
                    next steps.
                  </p>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-full"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </article>
              </TiltCard3D>
            </Reveal>

            <Reveal delay={0.12}>
              <TiltCard3D>
                <article className="contact-info-card">
                  <div className="contact-card-icon amber">
                    <MapPin size={24} aria-hidden="true" />
                  </div>
                  <h2>Visit Our Store</h2>
                  <div className="contact-highlight-value" style={{ fontSize: '0.98rem', color: 'var(--azure-ink)' }}>
                    {BUSINESS.shortAddress}
                  </div>
                  <p>
                    Visit our shop in {BUSINESS.city} for professional repairs at budget-friendly
                    prices and everyday mobile accessories.
                  </p>
                  <a
                    href={BUSINESS.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-yellow btn-full"
                  >
                    <Navigation size={16} aria-hidden="true" />
                    Get Directions
                  </a>
                </article>
              </TiltCard3D>
            </Reveal>
          </div>
        </div>
      </section>

      <MapSection
        heading="Find Our Mobile Service Center"
        description={`Visit ${BUSINESS.name} at ${BUSINESS.streetAddress}, ${BUSINESS.area}.`}
        surface="white"
      />

      <section className="section section-iris" id="enquiry-form">
        <div className="container">
          <div className="enquiry-split">
            <div className="enquiry-aside">
              <span className="section-eyebrow violet">Service Enquiry</span>
              <h2 className="section-title">Tell Us About Your Mobile Problem</h2>
              <p className="section-subtitle">
                Fill in your device details below. Submitting opens WhatsApp with a prefilled
                message ready to send — no website storage or delays!
              </p>
              <ul className="enquiry-aside-points">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Choose whether you prefer a WhatsApp reply or a direct phone call.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Instant validated WhatsApp handoff — zero server wait.</span>
                </li>
              </ul>
            </div>

            <EnquiryForm idPrefix="contact-form" showPreferredContact />
          </div>
        </div>
      </section>

      <section className="section section-sunrise">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow gold">Why Contact Us</span>
            <h2 className="section-title">Why Contact Sree RK?</h2>
          </div>
          <div className="contact-trust-grid">
            {CONTACT_TRUST.map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard3D key={item.title} maxTilt={6}>
                  <div className="contact-trust-card">
                    <div className={`about-why-icon ${item.cls}`}>
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container-narrow">
          <div className="section-heading centered">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <h2>Your Mobile Deserves Expert Care!</h2>
            <p>
              Get reliable mobile repair services at budget-friendly prices. Contact us today!
            </p>
            <div className="final-cta-buttons">
              <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                <Phone size={18} aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Now
              </a>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-lg"
              >
                <Navigation size={18} aria-hidden="true" />
                Visit Our Shop
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
