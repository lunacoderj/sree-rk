import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  Wallet,
  Wrench,
  Smartphone,
  Clock,
  CheckCircle2,
  MessageCircle,
  Phone,
  Navigation,
  ArrowDown,
  ShoppingBag,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { EQUIPMENT } from '../data/equipment';
import { SERVICES_FAQS } from '../data/faqs';
import { getGeneralWhatsAppUrl, getServiceWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildServicesSchema,
} from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ServiceIcon } from '../components/common/ServiceIcon';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { EnquiryForm } from '../components/common/EnquiryForm';
import { Reveal } from '../components/common/Reveal';
import './InnerPages.css';

const PROCESS_STEPS = [
  { num: '01', title: 'Tell Us Your Problem', desc: 'Contact us through WhatsApp, phone or visit the shop.' },
  { num: '02', title: 'Device Inspection', desc: 'Our technician checks the device to identify the actual fault.' },
  { num: '03', title: 'Repair Estimate', desc: 'Understand repair requirements, estimated cost and parts availability.' },
  { num: '04', title: 'Professional Repair', desc: 'Repair work begins only after your clear approval.' },
  { num: '05', title: 'Testing & Delivery', desc: 'Device is tested carefully before delivery or collection.' },
];

const SERVICES_WHY = [
  { icon: Award, title: 'Android-Certified Technician', sub: 'Trained diagnostic servicing' },
  { icon: Calendar, title: '5+ Years of Experience', sub: 'Hands-on repair background' },
  { icon: Wallet, title: 'Budget-Friendly Charges', sub: 'Reasonable service pricing' },
  { icon: Wrench, title: 'Advanced Repair Equipment', sub: 'Microscope & IC-level tools' },
  { icon: Smartphone, title: 'Multiple Smartphone Brands', sub: 'Broad Android brand support' },
  { icon: Clock, title: 'Efficient Service Delivery', sub: 'Status updates at every stage' },
];

export function ServicesPage() {
  return (
    <>
      <SEOHead
        title="Mobile Repair Services in Tagarapuvalasa | Sree RK Mobile Service"
        description="Looking for mobile repair in Tagarapuvalasa? Sree RK offers display, battery, charging, camera, audio, motherboard, software and water damage repair services with an Android-certified technician."
        canonicalPath="/services"
        jsonLd={[
          buildLocalBusinessSchema(),
          buildServicesSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          buildFaqSchema(SERVICES_FAQS),
        ]}
      />

      {/* Section 01: Services Hero */}
      <section className="inner-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} onDark />
          <div className="inner-hero-grid">
            <div className="inner-hero-content">
              <span className="section-eyebrow" style={{ color: 'var(--yellow-400)' }}>
                Our Mobile Repair Services
              </span>
              <h1>Your Mobile Problem. Our Repair Expertise.</h1>
              <p className="inner-hero-subhead">All Types of Mobiles Are Repaired Here.</p>
              <p className="inner-hero-lead">
                Professional mobile servicing with an Android-certified technician, 5+ years of
                experience, advanced diagnostic equipment and budget-friendly charges in{' '}
                {BUSINESS.area}.
              </p>
              <div className="inner-hero-highlights">
                <span className="hero-pill">
                  <Award size={14} aria-hidden="true" />
                  Android Certified
                </span>
                <span className="hero-pill">
                  <Calendar size={14} aria-hidden="true" />
                  5+ Years Experience
                </span>
                <span className="hero-pill">
                  <Wallet size={14} aria-hidden="true" />
                  Budget Friendly
                </span>
              </div>
              <div className="inner-hero-ctas">
                <a href="#repair-categories" className="btn btn-yellow btn-lg">
                  Explore Repair Services
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>

            <div className="inner-hero-media">
              <div className="hero-photo-frame">
                <OptimizedImage
                  src="/images/hero/microscope-workstation.webp"
                  alt="Precision smartphone motherboard repair under trinocular microscope"
                  aspectRatio="16 / 10"
                  eager
                  dark
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: 8 Mobile Repair Categories (Cropped 1st image banners) */}
      <section className="section section-ice" id="repair-categories">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Repair Categories</span>
            <h2 className="section-title">Eight Core Mobile Repair Services</h2>
            <p className="section-subtitle">
              Select your issue to inspect common symptoms or send a direct WhatsApp enquiry with
              your service prefilled.
            </p>
          </div>

          <div className="svc-cat-grid">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={(idx % 4) * 0.04}>
                <article className="svc-cat-card">
                  <div className="svc-cat-media">
                    <OptimizedImage
                      src={svc.bgImage}
                      alt={`${svc.title} service banner`}
                      aspectRatio="512 / 376"
                      dark
                    />
                    <span className="svc-cat-badge">
                      <ServiceIcon name={svc.icon} size={18} />
                    </span>
                  </div>
                  <div className="svc-cat-body">
                    <h3>{svc.title}</h3>
                    <p>{svc.shortDescription}</p>
                    <ul className="svc-symptom-list">
                      {svc.symptoms.slice(0, 3).map((sym) => (
                        <li key={sym}>
                          <CheckCircle2 size={13} aria-hidden="true" />
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="svc-card-btns">
                      <a
                        href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm btn-full"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        Enquire Now
                      </a>
                      <a href={`#service-${svc.slug}`} className="btn btn-outline-dark btn-sm btn-full">
                        View Details
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: Detailed Alternating Repair Services */}
      <div id="detailed-services">
        {SERVICES.map((svc, idx) => {
          const isReverse = idx % 2 === 1;
          const surface =
            idx % 3 === 0 ? 'section-white' : idx % 3 === 1 ? 'section-lavender' : 'section-ice';
          return (
            <section
              key={svc.id}
              id={`service-${svc.slug}`}
              className={`svc-detail-band ${surface} ${isReverse ? 'reverse' : ''}`}
            >
              <div className="container">
                <div className="svc-detail-grid">
                  <Reveal className="svc-detail-media">
                    <OptimizedImage
                      src={svc.bgImage}
                      alt={`${svc.title} — ${svc.shortDescription}`}
                      aspectRatio="512 / 376"
                      dark
                    />
                  </Reveal>

                  <Reveal delay={0.07} className="svc-detail-copy">
                    <span className="section-eyebrow">
                      <ServiceIcon name={svc.icon} size={15} />
                      Service 0{idx + 1}
                    </span>
                    <h2>{svc.title}</h2>
                    <p>{svc.detailedDescription}</p>
                    <ul className="svc-detail-symptoms">
                      {svc.symptoms.map((sym) => (
                        <li key={sym}>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="svc-caveat">
                      Repair feasibility, turnaround time and estimated charges depend on your
                      device model, actual fault diagnosis and spare-parts availability.
                    </p>
                    <div>
                      <a
                        href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp"
                      >
                        <MessageCircle size={17} aria-hidden="true" />
                        {svc.ctaLabel}
                      </a>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Accessories Showcase Band */}
      <section className="section section-white" id="accessories">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">
              <ShoppingBag size={14} aria-hidden="true" />
              Mobile Accessories
            </span>
            <h2 className="section-title">All Types of Mobile Accessories Available</h2>
            <p className="section-subtitle">
              Visit our store near Ganesh Theatre for everyday mobile essentials alongside expert
              repairs.
            </p>
          </div>
          <div className="accessories-grid">
            <div className="accessories-banner-card">
              <img
                src="/images/accessories/accessories-bench.webp"
                alt="Headphones, wireless earbuds, chargers, cables, phone stand, cases and tempered glass"
                loading="lazy"
              />
              <p>Chargers, Cables, Earbuds, Headphones, Phone Stands &amp; Covers</p>
            </div>
            <div className="accessories-banner-card">
              <img
                src="/images/accessories/accessories-lineup.webp"
                alt="Power banks, cases, screen guards, adapters and Bluetooth speakers"
                loading="lazy"
              />
              <p>Power Banks, Protective Cases, Tempered Glass &amp; Audio Accessories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Advanced Repair Equipment */}
      <section className="section section-lavender" id="equipment-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Technical Setup</span>
            <h2 className="section-title">Advanced Equipment for Precision Mobile Repairs.</h2>
            <p className="section-subtitle">
              Dedicated hardware tools supporting accurate fault finding and clean component-level
              work.
            </p>
          </div>
          <div className="equip-grid">
            {EQUIPMENT.map((item) => (
              <article key={item.id} className="equip-card">
                <div className="equip-img-frame">
                  <OptimizedImage
                    src={item.image}
                    alt={item.name}
                    aspectRatio="380 / 320"
                    objectFit="contain"
                  />
                </div>
                <div className="equip-body">
                  <h3>{item.name}</h3>
                  <span>{item.purpose}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Supported Mobile Brands */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Brands We Support</span>
            <h2 className="section-title">Multiple Brands. One Trusted Repair Destination.</h2>
            <p className="section-subtitle">
              From popular Android smartphones to different mobile models, we provide repair support
              across multiple brands. Contact us to confirm service availability for your device.
            </p>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      {/* Section 06: Our Repair Process (Horizontal desktop / Vertical mobile) */}
      <section className="section section-navy">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">How We Work</span>
            <h2 className="section-title">Our Repair Process</h2>
            <p className="section-subtitle">
              Repair duration depends on the issue and spare-parts availability — we always keep you
              informed before proceeding.
            </p>
          </div>
          <div className="svc-timeline">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="svc-tl-step">
                <div className="svc-tl-num">{step.num}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07: Why Choose Our Services (Distinct left-accent layout) */}
      <section className="section section-ice">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 className="section-title">Trusted Repair Quality at Budget-Friendly Prices</h2>
          </div>
          <div className="svc-why-grid">
            {SERVICES_WHY.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="svc-why-card">
                  <Icon size={24} aria-hidden="true" />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* General Service Enquiry Form (WhatsApp direct) */}
      <section className="section section-white" id="service-enquiry">
        <div className="container">
          <div className="enquiry-split">
            <div className="enquiry-aside">
              <span className="section-eyebrow">Quick Enquiry</span>
              <h2 className="section-title">Need a Quick Repair Estimate?</h2>
              <p className="section-subtitle">
                Share your smartphone brand, model and problem. Submitting opens WhatsApp directly
                with your message ready to send to {BUSINESS.phoneDisplay}.
              </p>
              <ul className="enquiry-aside-points">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Direct communication with our Android-certified technician.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Honest estimate guidance before you visit the shop.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    Prefer talking? Call{' '}
                    <a href={BUSINESS.phoneHref} style={{ color: 'var(--royal-600)', fontWeight: 700 }}>
                      {BUSINESS.phoneDisplay}
                    </a>{' '}
                    or <Link to="/contact" style={{ color: 'var(--royal-600)', fontWeight: 600 }}>visit Contact page</Link>.
                  </span>
                </li>
              </ul>
            </div>

            <EnquiryForm idPrefix="svc-form" showPreferredContact={false} />
          </div>
        </div>
      </section>

      {/* Section 08: Services FAQ */}
      <section className="section section-lavender">
        <div className="container-narrow">
          <div className="section-heading centered">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Services Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={SERVICES_FAQS} />
        </div>
      </section>

      {/* Section 09: Final CTA */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <div className="final-cta-tags">
              <span className="final-cta-tag">Call: {BUSINESS.phoneDisplay}</span>
              <span className="final-cta-tag">{BUSINESS.area}</span>
            </div>
            <h2>Mobile Problems? Let&apos;s Fix Them!</h2>
            <p>
              Experienced technician. Advanced equipment. Budget-friendly mobile repair services at{' '}
              {BUSINESS.name}.
            </p>
            <div className="final-cta-buttons">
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
                WhatsApp Enquiry
              </a>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-lg"
              >
                <Navigation size={18} aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
