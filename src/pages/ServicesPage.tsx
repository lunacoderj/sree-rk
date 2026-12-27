import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  Wallet,
  Wrench,
  Smartphone,
  HeartHandshake,
  CheckCircle2,
  MessageCircle,
  Phone,
  Navigation,
  ArrowDown,
  ArrowRight,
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
import { TiltCard3D } from '../components/common/TiltCard3D';
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { EnquiryForm } from '../components/common/EnquiryForm';
import { Reveal } from '../components/common/Reveal';
import { SkeletonReveal } from '../components/common/Skeletons';
import './InnerPages.css';

const PROCESS_STEPS = [
  { num: '01', title: 'Tell Us Your Problem', desc: 'Contact us via WhatsApp, phone or visit the shop.' },
  { num: '02', title: 'Device Inspection', desc: 'Our Certified Android Technician identifies the actual fault.' },
  { num: '03', title: 'Budget Estimate', desc: 'Clear budget-friendly estimate and parts update.' },
  { num: '04', title: 'Expert Repair', desc: 'Work starts only after your full approval.' },
  { num: '05', title: 'Testing & Delivery', desc: 'Careful testing across key functions before handover.' },
];

const SERVICES_WHY = [
  { icon: Award, title: 'Certified Android Technician', sub: 'Trained diagnostic servicing' },
  { icon: Calendar, title: '5+ Years Experience', sub: 'Proven hands-on expertise' },
  { icon: HeartHandshake, title: 'Many Happy Customers', sub: 'Trusted local neighborhood care' },
  { icon: Wallet, title: 'Budget-Friendly Prices', sub: 'Honest, transparent estimates' },
  { icon: Wrench, title: 'Advanced Repair Equipment', sub: 'Microscope & IC-level setup' },
  { icon: Smartphone, title: 'Multiple Smartphone Brands', sub: 'Broad Android brand support' },
];

export function ServicesPage() {
  return (
    <>
      <SEOHead
        title="Mobile Repair Services in Tagarapuvalasa | Sree RK Mobile Service"
        description="Explore all 8 mobile repair services with step-by-step repair guides in Tagarapuvalasa. Certified Android Technician, 5+ years experience, many happy customers & budget-friendly prices."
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

      <section className="inner-hero">
        <div className="orb orb-violet" style={{ top: '-70px', right: '-60px' }} />
        <div className="orb orb-blue" style={{ bottom: '-80px', left: '-50px' }} />
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <div className="inner-hero-grid">
            <div className="inner-hero-content">
              <span className="section-eyebrow violet">Our Mobile Repair Services</span>
              <h1>
                Your Mobile Problem.{' '}
                <span className="text-gradient-vivid">Our Repair Expertise.</span>
              </h1>
              <p className="inner-hero-subhead">
                All Types of Mobiles · Step-by-Step Repair Guides · Budget-Friendly Prices
              </p>
              <p className="inner-hero-lead">
                Explore how each service is performed by our <strong>Certified Android Technician</strong>{' '}
                with <strong>5+ years of experience</strong> and <strong>many happy customers</strong>.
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
              </div>
              <div className="inner-hero-ctas">
                <a href="#repair-categories" className="btn btn-primary btn-lg">
                  Browse All 8 Services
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

            <TiltCard3D maxTilt={6}>
              <div className="hero-photo-frame">
                <OptimizedImage
                  src="/images/services/motherboard-ic.webp"
                  alt="Indian technician performing motherboard repair under trinocular microscope"
                  aspectRatio="4 / 3"
                  eager
                />
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      <section className="section section-sky" id="repair-categories">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">8 Core Categories</span>
            <h2 className="section-title">Choose Your Repair Service</h2>
            <p className="section-subtitle">
              Tap <strong>Full Repair Steps</strong> to open the dedicated detail page showing
              exactly how we perform that service — always at <strong>budget-friendly prices</strong>.
            </p>
          </div>

          <SkeletonReveal delayMs={240} cards={4}>
            <div className="svc-cat-grid">
              {SERVICES.map((svc, idx) => (
                <Reveal key={svc.id} delay={(idx % 4) * 0.04}>
                  <TiltCard3D>
                    <article className="svc-cat-card">
                      <div style={{ height: 5, background: svc.gradient }} />
                      <div className="svc-cat-media">
                        <OptimizedImage src={svc.image} alt={svc.title} aspectRatio="4 / 3" />
                        <span className="svc-cat-badge" style={{ background: svc.gradient }}>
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
                          <Link
                            to={`/services/${svc.slug}`}
                            className="btn btn-primary btn-sm btn-full"
                          >
                            Full Repair Steps
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                          <a
                            href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp btn-sm btn-full"
                          >
                            <MessageCircle size={14} aria-hidden="true" />
                            Enquire Now
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </Reveal>
              ))}
            </div>
          </SkeletonReveal>
        </div>
      </section>

      {/* Alternating Service Highlights Linking to Full Detail Pages */}
      <div id="detailed-services">
        {SERVICES.map((svc, idx) => {
          const isReverse = idx % 2 === 1;
          const surface =
            idx % 3 === 0 ? 'section-white' : idx % 3 === 1 ? 'section-iris' : 'section-sunrise';
          return (
            <section
              key={svc.id}
              id={`service-${svc.slug}`}
              className={`svc-detail-band ${surface} ${isReverse ? 'reverse' : ''}`}
            >
              <div className="container">
                <div className="svc-detail-grid">
                  <Reveal className="svc-detail-media">
                    <OptimizedImage src={svc.image} alt={svc.title} aspectRatio="4 / 3" />
                  </Reveal>

                  <Reveal delay={0.06} className="svc-detail-copy">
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
                    <div className="svc-detail-btns">
                      <Link to={`/services/${svc.slug}`} className="btn btn-primary">
                        See How We Do It ({svc.howWeDoIt.length} Steps)
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      <a
                        href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp"
                      >
                        <MessageCircle size={16} aria-hidden="true" />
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

      {/* Accessories Showcase */}
      <section className="section section-mint" id="accessories">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow emerald">
              <ShoppingBag size={14} aria-hidden="true" />
              Mobile Accessories
            </span>
            <h2 className="section-title">All Types of Mobile Accessories Available</h2>
            <p className="section-subtitle">
              Visit our store near Ganesh Theatre for everyday mobile essentials alongside friendly,
              budget-friendly repairs.
            </p>
          </div>
          <div className="accessories-grid">
            <TiltCard3D maxTilt={4}>
              <div className="accessories-banner-card">
                <img
                  src="/images/accessories/accessories-bench.webp"
                  alt="Headphones, wireless earbuds, chargers, cables, phone stand, cases and tempered glass"
                  loading="lazy"
                />
                <p>Chargers, Cables, Earbuds, Headphones, Phone Stands &amp; Covers</p>
              </div>
            </TiltCard3D>
            <TiltCard3D maxTilt={4}>
              <div className="accessories-banner-card">
                <img
                  src="/images/accessories/accessories-lineup.webp"
                  alt="Power banks, cases, screen guards, adapters and Bluetooth speakers"
                  loading="lazy"
                />
                <p>Power Banks, Protective Cases, Tempered Glass &amp; Audio Accessories</p>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      <section className="section section-iris" id="equipment-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow violet">Technical Setup</span>
            <h2 className="section-title">Advanced Equipment for Precision Repairs.</h2>
          </div>
          <div className="equip-grid">
            {EQUIPMENT.map((item) => (
              <TiltCard3D key={item.id} maxTilt={6}>
                <article className="equip-card">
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
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Brands We Support</span>
            <h2 className="section-title">Multiple Brands. One Trusted Shop.</h2>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      <section className="section section-sunrise">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow gold">How We Work</span>
            <h2 className="section-title">Our Repair Process</h2>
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

      <section className="section section-sky">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 className="section-title">Quality Service at Budget-Friendly Prices</h2>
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

      <section className="section section-white" id="service-enquiry">
        <div className="container">
          <div className="enquiry-split">
            <div className="enquiry-aside">
              <span className="section-eyebrow emerald">Quick Enquiry</span>
              <h2 className="section-title">Need a Quick Repair Estimate?</h2>
              <p className="section-subtitle">
                Share your smartphone brand, model and problem. Submitting opens WhatsApp directly
                with your message ready to send to {BUSINESS.phoneDisplay}.
              </p>
              <ul className="enquiry-aside-points">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Direct communication with our Certified Android Technician.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Honest budget-friendly estimate before you visit.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    Prefer calling?{' '}
                    <a href={BUSINESS.phoneHref} style={{ color: 'var(--cobalt-700)', fontWeight: 700 }}>
                      {BUSINESS.phoneDisplay}
                    </a>{' '}
                    or <Link to="/contact" style={{ color: 'var(--cobalt-700)', fontWeight: 600 }}>visit Contact page</Link>.
                  </span>
                </li>
              </ul>
            </div>

            <EnquiryForm idPrefix="svc-form" showPreferredContact={false} />
          </div>
        </div>
      </section>

      <section className="section section-iris">
        <div className="container-narrow">
          <div className="section-heading centered">
            <span className="section-eyebrow violet">FAQ</span>
            <h2 className="section-title">Services Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={SERVICES_FAQS} />
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <div className="final-cta-tags">
              <span className="final-cta-tag">Call: {BUSINESS.phoneDisplay}</span>
              <span className="final-cta-tag">Budget-Friendly Prices</span>
            </div>
            <h2>Mobile Problems? Let&apos;s Fix Them!</h2>
            <p>
              Certified Android Technician · 5+ Years Experience · Many Happy Customers at{' '}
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
