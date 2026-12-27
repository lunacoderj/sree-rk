import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  Wallet,
  Settings,
  Smartphone,
  Clock,
  ArrowRight,
  MessageCircle,
  Phone,
  Navigation,
  MapPin,
  Wrench,
  CheckCircle2,
  MessageSquareHeart,
  ExternalLink,
  HeartHandshake,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { EQUIPMENT } from '../data/equipment';
import { HOME_FAQS } from '../data/faqs';
import { getGeneralWhatsAppUrl, getServiceWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import { buildFaqSchema, buildLocalBusinessSchema } from '../components/seo/schema';
import { HomeHero } from '../components/home/HomeHero';
import { DualCarousel } from '../components/home/DualCarousel';
import { ServiceIcon } from '../components/common/ServiceIcon';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { TiltCard3D } from '../components/common/TiltCard3D';
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { MapSection } from '../components/common/MapSection';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Reveal } from '../components/common/Reveal';
import { SkeletonReveal } from '../components/common/Skeletons';
import './HomePage.css';

const TRUST_INDICATORS = [
  { icon: Award, cls: 'c1', title: 'Certified Android Technician', sub: 'Trained & qualified servicing' },
  { icon: Calendar, cls: 'c2', title: '5+ Years Experience', sub: 'Practical repair expertise' },
  { icon: HeartHandshake, cls: 'c3', title: 'Many Happy Customers', sub: 'Trusted across Tagarapuvalasa' },
  { icon: Wallet, cls: 'c4', title: 'Budget-Friendly Prices', sub: 'Honest, transparent estimates' },
];

const WHY_CHOOSE_HOME = [
  {
    icon: Award,
    grad: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    title: 'Certified Android Technician',
    desc: 'Skilled diagnostics and careful servicing handled by a certified Android specialist.',
  },
  {
    icon: Calendar,
    grad: 'linear-gradient(135deg, #f59e0b, #ea580c)',
    title: '5+ Years of Experience',
    desc: 'Proven hands-on expertise across screen replacements, batteries and board repairs.',
  },
  {
    icon: HeartHandshake,
    grad: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    title: 'Many Happy Customers',
    desc: 'Built on warm neighborhood trust, clear communication and careful phone handling.',
  },
  {
    icon: Wallet,
    grad: 'linear-gradient(135deg, #10b981, #0d9488)',
    title: 'Budget-Friendly Prices',
    desc: 'Honest, reasonable estimates explained before repair — zero hidden surprises.',
  },
  {
    icon: Wrench,
    grad: 'linear-gradient(135deg, #4f46e5, #2563eb)',
    title: 'Advanced Repair Equipment',
    desc: 'Trinocular microscope, SMD rework station, DC supply, ultrasonic cleaner & LCD separator.',
  },
  {
    icon: Smartphone,
    grad: 'linear-gradient(135deg, #f43f5e, #f59e0b)',
    title: 'Multiple Brands Serviced',
    desc: 'Support for Samsung, OnePlus, Redmi, realme, OPPO, vivo, Nokia, Motorola & Lenovo.',
  },
];

const REPAIR_STEPS = [
  { num: '01', grad: 'linear-gradient(135deg, #2563eb, #06b6d4)', title: 'Contact Us', desc: 'Call, WhatsApp or visit the shop and share your mobile issue.' },
  { num: '02', grad: 'linear-gradient(135deg, #7c3aed, #ec4899)', title: 'Device Diagnosis', desc: 'Our Certified Android Technician inspects your phone carefully.' },
  { num: '03', grad: 'linear-gradient(135deg, #f59e0b, #ea580c)', title: 'Budget Estimate', desc: 'Get a clear, budget-friendly estimate and parts update.' },
  { num: '04', grad: 'linear-gradient(135deg, #10b981, #0d9488)', title: 'Expert Repair', desc: 'Repair starts only after your full approval — never before.' },
  { num: '05', grad: 'linear-gradient(135deg, #0ea5e9, #4f46e5)', title: 'Testing & Handover', desc: 'Every key function is tested before handing your phone back.' },
];

export function HomePage() {
  return (
    <>
      <SEOHead
        title="Sree RK Mobile Service & Accessories | Certified Android Repair in Tagarapuvalasa"
        description="Trusted budget-friendly mobile repair in Tagarapuvalasa, Visakhapatnam by a Certified Android Technician with 5+ years experience and many happy customers. Call 9885951833."
        canonicalPath="/"
        jsonLd={[buildLocalBusinessSchema(), buildFaqSchema(HOME_FAQS)]}
      />

      {/* Section 01: Bright Colorful 3D Hero */}
      <HomeHero />

      {/* Section 02: Vibrant Trust Strip */}
      <section className="trust-strip" aria-label="Key business highlights">
        <div className="container">
          <div className="trust-grid">
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="trust-item">
                  <div className={`trust-icon-box ${item.cls}`}>
                    <Icon size={21} aria-hidden="true" />
                  </div>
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

      {/* Section 03: About Preview (REAL Technician Photo + Indian Customer Trust) */}
      <section className="section section-sky" id="about-preview">
        <div className="orb orb-gold" style={{ top: '-40px', right: '-60px' }} />
        <div className="container">
          <div className="about-preview-grid">
            <Reveal>
              <div className="about-media-stack">
                <TiltCard3D maxTilt={5}>
                  <div className="about-main-photo">
                    <OptimizedImage
                      src="/images/technician/technician-workstation.webp"
                      alt="Certified Android Technician seated beside trinocular microscope at Sree RK Mobile Service workshop"
                      aspectRatio="4 / 3"
                      objectPosition="center top"
                    />
                  </div>
                </TiltCard3D>
                <div className="about-inset-photo">
                  <OptimizedImage
                    src="/images/shop/indian-customer-trust.webp"
                    alt="Happy Indian customer receiving freshly repaired smartphone at bright Sree RK counter"
                    aspectRatio="4 / 3"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="about-preview-copy">
                <span className="section-eyebrow gold">
                  <Award size={14} aria-hidden="true" />
                  About Sree RK
                </span>
                <h2 className="section-title">
                  Your Trusted Mobile Repair Destination in{' '}
                  <span className="text-gradient-vivid">Tagarapuvalasa.</span>
                </h2>
                <p>
                  {BUSINESS.name} serves customers across Tagarapuvalasa and Visakhapatnam with
                  honest, dependable and <strong>budget-friendly prices</strong>. Located near
                  Ganesh Theatre on Bheemili Road, our bright, well-equipped shop handles everything
                  from cracked screens to delicate IC-level repairs.
                </p>
                <p>
                  Backed by a <strong>Certified Android Technician</strong> with{' '}
                  <strong>5+ years of experience</strong> and <strong>many happy customers</strong>,
                  we focus on transparent diagnosis and caring service.
                </p>
                <div className="about-badges-row">
                  <span className="info-chip">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Certified Android Tech
                  </span>
                  <span className="info-chip">
                    <Clock size={15} aria-hidden="true" />
                    5+ Years Experience
                  </span>
                  <span className="info-chip">
                    <MapPin size={15} aria-hidden="true" />
                    Tagarapuvalasa, AP
                  </span>
                </div>
                <div>
                  <Link to="/about" className="btn btn-primary btn-lg">
                    Read More About Us
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 04: 8 Bright 3D Service Cards Linking to Individual Detail Pages */}
      <section className="section section-white" id="services">
        <div className="orb orb-violet" style={{ top: '40px', left: '-90px' }} />
        <div className="orb orb-mint" style={{ bottom: '20px', right: '-80px' }} />
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">
              <Settings size={14} aria-hidden="true" />
              Our 8 Core Services
            </span>
            <h2 className="section-title">
              Complete Mobile Repair <span className="text-gradient-vivid">Solutions.</span>
            </h2>
            <p className="section-subtitle">
              Click <strong>How We Do It</strong> on any service to see our exact step-by-step
              repair procedure — all offered at <strong>budget-friendly prices</strong>.
            </p>
          </div>

          <SkeletonReveal delayMs={260} cards={4}>
            <div className="home-services-grid">
              {SERVICES.map((svc, idx) => (
                <Reveal key={svc.id} delay={(idx % 4) * 0.05}>
                  <TiltCard3D>
                    <article className="home-svc-card">
                      <div className="home-svc-accent-bar" style={{ background: svc.gradient }} />
                      <div className="home-svc-media">
                        <OptimizedImage
                          src={svc.image}
                          alt={`${svc.title} at Sree RK Mobile Service in Tagarapuvalasa`}
                          aspectRatio="4 / 3"
                        />
                        <span className="home-svc-icon-badge" style={{ background: svc.gradient }}>
                          <ServiceIcon name={svc.icon} size={18} />
                        </span>
                      </div>
                      <div className="home-svc-body">
                        <h3>{svc.title}</h3>
                        <p>{svc.shortDescription}</p>
                        <div className="home-svc-actions">
                          <Link
                            to={`/services/${svc.slug}`}
                            className="btn btn-primary btn-sm btn-full"
                          >
                            How We Do It
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                          <a
                            href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp btn-sm btn-full"
                          >
                            <MessageCircle size={14} aria-hidden="true" />
                            Enquire on WhatsApp
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </Reveal>
              ))}
            </div>
          </SkeletonReveal>

          <div className="home-svc-footer">
            <Link to="/services" className="btn btn-violet btn-lg">
              View All Services &amp; Repair Guides
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 05: Why Choose Sree RK (Vibrant Sunrise Light Surface!) */}
      <section className="section section-sunrise" id="why-choose">
        <div className="orb orb-coral" style={{ top: '-40px', right: '-40px' }} />
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow gold">Why Choose Us</span>
            <h2 className="section-title">
              Why Customers Trust <span className="text-gradient-gold">Sree RK.</span>
            </h2>
            <p className="section-subtitle">
              Real technical expertise, modern workshop equipment and warm neighborhood care at
              budget-friendly prices.
            </p>
          </div>

          <div className="why-home-grid">
            {WHY_CHOOSE_HOME.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.05}>
                  <TiltCard3D>
                    <article className="why-home-card">
                      <div className="why-home-num" style={{ background: item.grad }}>
                        <Icon size={21} aria-hidden="true" />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                      </div>
                    </article>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 06: Advanced Repair Equipment + Accessories Teaser */}
      <section className="section section-mint" id="equipment">
        <div className="orb orb-blue" style={{ bottom: '-50px', left: '-60px' }} />
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow emerald">Our Workshop Setup</span>
            <h2 className="section-title">Advanced Technology. Precise Repairs.</h2>
            <p className="section-subtitle">
              Dedicated diagnostic and repair machines that help our Certified Android Technician
              service smartphones safely and accurately.
            </p>
          </div>

          <div className="equip-grid">
            {EQUIPMENT.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <TiltCard3D maxTilt={6}>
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
              </Reveal>
            ))}
          </div>

          <TiltCard3D maxTilt={3}>
            <div className="accessories-teaser">
              <div className="accessories-teaser-media">
                <img
                  src="/images/accessories/accessories-bench.webp"
                  alt="Mobile accessories including headphones, earbuds, chargers, cables, stands, cases and screen guards"
                  loading="lazy"
                />
              </div>
              <div className="accessories-teaser-copy">
                <span className="section-eyebrow gold">Also Available In-Store</span>
                <h3>All Types of Mobile Accessories Available</h3>
                <p>
                  Pick up quality chargers, cables, wireless earbuds, headphones, stands, protective
                  covers and tempered glass right alongside your mobile service.
                </p>
                <Link to="/services#accessories" className="btn btn-primary btn-sm">
                  Explore Workshop &amp; Accessories
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </section>

      {/* Section 07: Mobile Brands */}
      <section className="section section-white" id="brands">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Multi-Brand Support</span>
            <h2 className="section-title">We Repair Multiple Smartphone Brands.</h2>
            <p className="section-subtitle">
              From popular Android phones to everyday models — message us on WhatsApp with your
              model number to confirm parts availability.
            </p>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      {/* Section 08: Separate Desktop & Mobile 5-Image Indian Carousels */}
      <DualCarousel />

      {/* Section 09: 5-Step Process */}
      <section className="section section-sky" id="process">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">How It Works</span>
            <h2 className="section-title">Our Simple 5-Step Repair Process.</h2>
            <p className="section-subtitle">
              Honest inspection, budget-friendly estimate and customer approval before any repair
              work begins.
            </p>
          </div>

          <div className="process-row">
            {REPAIR_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.05}>
                <TiltCard3D maxTilt={6}>
                  <article className="process-step-card">
                    <div className="process-badge" style={{ background: step.grad }}>
                      {step.num}
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </article>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>

          <div className="home-svc-footer">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Enquire About Your Repair
            </a>
          </div>
        </div>
      </section>

      {/* Section 10: Genuine Customer Feedback Invitation */}
      <section className="section section-peach" id="testimonials">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow gold">Many Happy Customers</span>
            <h2 className="section-title">What Our Customers Say.</h2>
          </div>

          <Reveal>
            <div className="feedback-invite-card">
              <div className="feedback-icon-ring">
                <MessageSquareHeart size={30} aria-hidden="true" />
              </div>
              <h3>We Publish Only Genuine Customer Feedback</h3>
              <p>
                Many happy customers across Tagarapuvalasa trust {BUSINESS.name} for friendly,
                budget-friendly repairs. We never publish fake reviews or invented ratings — if you
                visited our shop recently, we would love to hear from you!
              </p>
              <div className="feedback-actions">
                <a
                  href={BUSINESS.googleReviewUrl || BUSINESS.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {BUSINESS.googleReviewUrl ? 'Leave a Google Review' : 'Find Us on Google Maps'}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href={getServiceWhatsAppUrl('sharing feedback about my recent visit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Share Feedback on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 11: Google Maps */}
      <MapSection surface="white" />

      {/* Section 12: Homepage FAQ */}
      <section className="section section-iris" id="faq">
        <div className="container-narrow">
          <div className="section-heading centered">
            <span className="section-eyebrow violet">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions.</h2>
            <p className="section-subtitle">
              Quick answers about our Certified Android Technician, services, budget-friendly prices
              and Tagarapuvalasa location.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* Section 13: Vibrant Final CTA */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <div className="final-cta-tags">
              <span className="final-cta-tag">Certified Android Technician</span>
              <span className="final-cta-tag">5+ Years Experience</span>
              <span className="final-cta-tag">Many Happy Customers</span>
              <span className="final-cta-tag">Budget-Friendly Prices</span>
            </div>
            <h2>Don&apos;t Let Mobile Problems Slow You Down!</h2>
            <p>
              Visit {BUSINESS.name} near Ganesh Theatre, Bheemili Road, Tagarapuvalasa for friendly
              and reliable mobile care.
            </p>
            <div className="final-cta-phone">Call {BUSINESS.phoneDisplay}</div>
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
                WhatsApp Us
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
