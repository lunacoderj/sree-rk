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
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { MapSection } from '../components/common/MapSection';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Reveal } from '../components/common/Reveal';
import './HomePage.css';

const TRUST_INDICATORS = [
  { icon: Award, title: 'Android Certified Technician', sub: 'Trained & qualified servicing' },
  { icon: Calendar, title: '5+ Years Experience', sub: 'Practical repair expertise' },
  { icon: Wallet, title: 'Budget-Friendly Charges', sub: 'Transparent & affordable pricing' },
  { icon: Settings, title: 'Advanced Repair Equipment', sub: 'Microscope & IC-level setup' },
];

const WHY_CHOOSE_HOME = [
  {
    icon: Award,
    title: 'Android-Certified Technician',
    desc: 'Skilled diagnostics and dependable servicing handled by a certified mobile technician.',
  },
  {
    icon: Calendar,
    title: '5+ Years of Experience',
    desc: 'Hands-on experience across everyday hardware replacements and complex board repairs.',
  },
  {
    icon: Wallet,
    title: 'Budget-Friendly Charges',
    desc: 'Honest, reasonable repair estimates without unnecessary expenses or hidden surprises.',
  },
  {
    icon: Wrench,
    title: 'Advanced Repair Equipment',
    desc: 'Equipped with trinocular microscope, SMD rework station, DC supply and LCD separator.',
  },
  {
    icon: Smartphone,
    title: 'Multiple Brands Serviced',
    desc: 'Repair assistance for Samsung, OnePlus, Redmi, realme, OPPO, vivo, Nokia and more.',
  },
  {
    icon: Clock,
    title: 'Efficient Service Delivery',
    desc: 'Clear communication on inspection, estimated cost and turnaround before repair begins.',
  },
];

const REPAIR_STEPS = [
  { num: '01', title: 'Contact Us', desc: 'Call, WhatsApp or visit the shop and explain your mobile issue.' },
  { num: '02', title: 'Device Diagnosis', desc: 'Our technician inspects your phone carefully to identify the fault.' },
  { num: '03', title: 'Cost Estimation', desc: 'Understand the estimated repair charge and spare-parts availability.' },
  { num: '04', title: 'Repair', desc: 'Servicing begins only after you approve the repair plan and estimate.' },
  { num: '05', title: 'Testing & Delivery', desc: 'Device functions are tested carefully before delivery or pickup.' },
];

export function HomePage() {
  return (
    <>
      <SEOHead
        title="Sree RK Mobile Service & Accessories | Mobile Repair in Tagarapuvalasa"
        description="Looking for budget-friendly mobile repair in Tagarapuvalasa? Visit Sree RK Mobile Service & Accessories for professional servicing by an Android-certified technician with 5+ years of experience."
        canonicalPath="/"
        jsonLd={[buildLocalBusinessSchema(), buildFaqSchema(HOME_FAQS)]}
      />

      {/* Section 01: Hero (Exact 2nd image on desktop + tailored mobile hero) */}
      <HomeHero />

      {/* Section 02: Trust Indicators */}
      <section className="trust-strip" aria-label="Key business highlights">
        <div className="container">
          <div className="trust-grid">
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="trust-item">
                  <div className="trust-icon-box">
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

      {/* Section 03: About Sree RK */}
      <section className="section section-ice" id="about-preview">
        <div className="container">
          <div className="about-preview-grid">
            <Reveal>
              <div className="about-media-stack">
                <div className="about-main-photo">
                  <OptimizedImage
                    src="/images/technician/technician-workstation.webp"
                    alt="Android-certified technician beside trinocular microscope at Sree RK Mobile Service workshop"
                    aspectRatio="4 / 3"
                    objectPosition="center top"
                  />
                </div>
                <div className="about-inset-photo">
                  <OptimizedImage
                    src="/images/hero/microscope-workstation.webp"
                    alt="Smartphone motherboard inspection under precision microscope"
                    aspectRatio="16 / 10"
                    dark
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="about-preview-copy">
                <span className="section-eyebrow">About Sree RK</span>
                <h2 className="section-title">
                  Your Trusted Mobile Repair Destination in Tagarapuvalasa.
                </h2>
                <p>
                  {BUSINESS.name} is committed to providing dependable and affordable mobile
                  servicing solutions. Located near Ganesh Theatre on Bheemili Road, Tagarapuvalasa,
                  we help customers with a wide range of smartphone repair requirements.
                </p>
                <p>
                  Our Android-certified technician brings over five years of practical experience,
                  supported by advanced repair equipment and a customer-focused approach.
                </p>
                <div className="about-badges-row">
                  <span className="info-chip">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Android-Certified
                  </span>
                  <span className="info-chip">
                    <MapPin size={15} aria-hidden="true" />
                    Tagarapuvalasa, Visakhapatnam
                  </span>
                </div>
                <div>
                  <Link to="/about" className="btn btn-primary">
                    Read More About Us
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 04: Our Popular Services (Uses cropped 1st image banners) */}
      <section className="section section-white" id="services">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Our Services</span>
            <h2 className="section-title">Complete Mobile Repair Solutions.</h2>
            <p className="section-subtitle">
              From cracked displays and fast-draining batteries to water damage and motherboard
              repairs — tap any service to enquire directly on WhatsApp.
            </p>
          </div>

          <div className="home-services-grid">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={(idx % 4) * 0.05}>
                <article className="home-svc-card">
                  <div className="home-svc-media">
                    <OptimizedImage
                      src={svc.bgImage}
                      alt={`${svc.title} at Sree RK Mobile Service`}
                      aspectRatio="512 / 376"
                      dark
                    />
                    <span className="home-svc-icon-badge">
                      <ServiceIcon name={svc.icon} size={18} />
                    </span>
                  </div>
                  <div className="home-svc-body">
                    <h3>{svc.title}</h3>
                    <p>{svc.shortDescription}</p>
                    <div className="home-svc-actions">
                      <a
                        href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm btn-full"
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        Enquire Now
                      </a>
                      <Link
                        to={`/services#service-${svc.slug}`}
                        className="btn btn-outline-dark btn-sm btn-full"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="home-svc-footer">
            <Link to="/services" className="btn btn-primary btn-lg">
              View All Services
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 05: Why Choose Sree RK */}
      <section className="section section-navy" id="why-choose">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 className="section-title">Why Customers Choose Sree RK.</h2>
            <p className="section-subtitle">
              Practical expertise, specialized workshop tools and honest budget-friendly pricing for
              local customers across Tagarapuvalasa and Visakhapatnam.
            </p>
          </div>

          <div className="why-home-grid">
            {WHY_CHOOSE_HOME.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.06}>
                  <article className="why-home-card">
                    <div className="why-home-num">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 06: Advanced Repair Equipment + Accessories preview */}
      <section className="section section-lavender" id="equipment">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Our Equipment</span>
            <h2 className="section-title">Advanced Technology. Precise Repairs.</h2>
            <p className="section-subtitle">
              Dedicated diagnostic and repair tools that help us handle delicate mobile servicing
              safely and accurately.
            </p>
          </div>

          <div className="equip-grid">
            {EQUIPMENT.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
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
              </Reveal>
            ))}
          </div>

          <div className="accessories-teaser">
            <div className="accessories-teaser-media">
              <img
                src="/images/accessories/accessories-bench.webp"
                alt="Mobile accessories including headphones, earbuds, chargers, cables, stands, cases and screen guards"
                loading="lazy"
              />
            </div>
            <div className="accessories-teaser-copy">
              <span className="section-eyebrow">Also Available In-Store</span>
              <h3>All Types of Mobile Accessories Available</h3>
              <p>
                Along with mobile servicing, pick up chargers, data cables, earphones, Bluetooth
                earbuds, phone stands, protective covers and tempered glass.
              </p>
              <div>
                <Link to="/services#equipment-section" className="btn btn-primary btn-sm">
                  Explore Our Expertise
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 07: Mobile Brands */}
      <section className="section section-white" id="brands">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Multi-Brand Support</span>
            <h2 className="section-title">We Repair Multiple Smartphone Brands.</h2>
            <p className="section-subtitle">
              From popular Android devices to everyday models — reach out with your phone model to
              confirm servicing and parts availability.
            </p>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      {/* Section 08: Separate Desktop & Mobile 5-Image Carousels */}
      <DualCarousel />

      {/* Section 09: Our Repair Process */}
      <section className="section section-ice" id="process">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">How It Works</span>
            <h2 className="section-title">Our Simple 5-Step Repair Process.</h2>
            <p className="section-subtitle">
              Transparent inspection and customer approval at every step before work begins.
            </p>
          </div>

          <div className="process-row">
            {REPAIR_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.05}>
                <article className="process-step-card">
                  <div className="process-badge">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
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

      {/* Section 10: Honest Customer Feedback Invitation (no fake reviews) */}
      <section className="section section-lavender" id="testimonials">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Customer Feedback</span>
            <h2 className="section-title">What Our Customers Say.</h2>
          </div>

          <Reveal>
            <div className="feedback-invite-card">
              <div className="feedback-icon-ring">
                <MessageSquareHeart size={28} aria-hidden="true" />
              </div>
              <h3>We Value Genuine Customer Feedback</h3>
              <p>
                We publish only real, verified customer reviews — never fabricated ratings or
                names. If you recently visited {BUSINESS.name}, we would love to hear about your
                experience!
              </p>
              <div className="feedback-actions">
                {BUSINESS.googleReviewUrl ? (
                  <a
                    href={BUSINESS.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Leave a Google Review
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={BUSINESS.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Find Us on Google Maps
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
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
      <section className="section section-ice" id="faq">
        <div className="container-narrow">
          <div className="section-heading centered">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions.</h2>
            <p className="section-subtitle">
              Quick answers about our mobile repair services, pricing, certification and location.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* Section 13: Final CTA */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <div className="final-cta-tags">
              <span className="final-cta-tag">5+ Years Experience</span>
              <span className="final-cta-tag">Android Certified</span>
              <span className="final-cta-tag">Tagarapuvalasa</span>
            </div>
            <h2>Don&apos;t Let Mobile Problems Slow You Down!</h2>
            <p>
              Get professional mobile repair assistance at budget-friendly prices from an
              experienced Android-certified technician. Visit {BUSINESS.name}.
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
