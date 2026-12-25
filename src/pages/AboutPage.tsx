import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  Wallet,
  Wrench,
  Smartphone,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { EQUIPMENT } from '../data/equipment';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { Reveal } from '../components/common/Reveal';
import './InnerPages.css';

const ABOUT_WHY = [
  {
    icon: Award,
    title: 'Android-Certified Technician',
    desc: 'Technical expertise and certified training focused on safe Android smartphone servicing.',
  },
  {
    icon: Calendar,
    title: '5+ Years of Experience',
    desc: 'Practical experience resolving everyday display, battery, charging and board faults.',
  },
  {
    icon: Wallet,
    title: 'Budget-Friendly Pricing',
    desc: 'Reasonable repair charges without unnecessary expenses or hidden surprises.',
  },
  {
    icon: Wrench,
    title: 'Advanced Repair Equipment',
    desc: 'Dedicated tools including microscope, SMD station, DC supply and LCD separator.',
  },
  {
    icon: Smartphone,
    title: 'Multiple Mobile Brands',
    desc: 'Repair support across popular Android manufacturers and varied smartphone models.',
  },
  {
    icon: Clock,
    title: 'Efficient Service',
    desc: 'Careful inspection and timely communication throughout the repair process.',
  },
];

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Sree RK Mobile Service | Mobile Repair in Tagarapuvalasa"
        description="Learn about Sree RK Mobile Service & Accessories in Tagarapuvalasa, Visakhapatnam. Android-certified technician, 5+ years of experience and budget-friendly mobile repair services."
        canonicalPath="/about"
        jsonLd={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      {/* Section 01: Split-Layout About Hero */}
      <section className="inner-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} onDark />
          <div className="inner-hero-grid">
            <div className="inner-hero-content">
              <span className="section-eyebrow" style={{ color: 'var(--yellow-400)' }}>
                About Sree RK
              </span>
              <h1>Your Trusted Destination for Mobile Repairs</h1>
              <p className="inner-hero-lead">
                {BUSINESS.name} provides reliable and budget-friendly mobile repair solutions in{' '}
                {BUSINESS.area}. With an Android-certified technician and over 5 years of experience,
                we focus on delivering dependable service for different mobile brands and repair
                requirements.
              </p>
              <div className="inner-hero-ctas">
                <Link to="/services" className="btn btn-yellow btn-lg">
                  Explore Our Services
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="inner-hero-media">
              <div className="hero-photo-frame">
                <OptimizedImage
                  src="/images/technician/technician-workstation.webp"
                  alt="Android-certified technician seated at his real mobile repair workstation with trinocular microscope"
                  aspectRatio="4 / 3"
                  eager
                  dark
                  objectPosition="center top"
                />
              </div>
              <div className="floating-badge-row">
                <span className="hero-float-badge">
                  <Award size={15} aria-hidden="true" />
                  Android-Certified Technician
                </span>
                <span className="hero-float-badge">
                  <Calendar size={15} aria-hidden="true" />
                  5+ Years of Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Our Story */}
      <section className="section section-white">
        <div className="container">
          <div className="story-grid">
            <Reveal>
              <div className="story-media-pair">
                <div className="story-photo-card">
                  <OptimizedImage
                    src="/images/shop/repair-bench.webp"
                    alt="Smartphone repair workbench and diagnostic tools at Sree RK"
                    aspectRatio="595 / 280"
                    dark
                  />
                </div>
                <div className="story-photo-card">
                  <OptimizedImage
                    src="/images/hero/microscope-workstation.webp"
                    alt="Precision motherboard inspection under trinocular microscope"
                    aspectRatio="16 / 9"
                    dark
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="story-copy">
                <span className="section-eyebrow">Our Story</span>
                <h2 className="section-title">More Than Repairs, We Build Trust.</h2>
                <p>
                  {BUSINESS.name} is dedicated to helping customers keep their smartphones working
                  smoothly. Located near Ganesh Theatre on Bheemili Road, Tagarapuvalasa, we provide
                  mobile repair services for various smartphone brands alongside essential mobile
                  accessories.
                </p>
                <p>
                  With more than five years of practical experience and an Android-certified
                  technician, we aim to make mobile servicing accessible through reasonable pricing,
                  careful diagnosis and efficient service.
                </p>
                <p>
                  Whether your phone has a display issue, charging problem, battery issue, software
                  malfunction or another technical fault, our goal is to identify the problem and
                  provide a suitable repair solution.
                </p>
                <div>
                  <span className="info-chip">
                    <MapPin size={15} aria-hidden="true" />
                    {BUSINESS.area}, {BUSINESS.city}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 03: Experience and Trust Indicators */}
      <section className="section section-ice">
        <div className="container">
          <div className="about-stats-grid">
            <Reveal>
              <div className="about-stat-card">
                <div className="about-stat-value">5+</div>
                <div className="about-stat-label">Years</div>
                <div className="about-stat-sub">Practical repair experience</div>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="about-stat-card">
                <div className="about-stat-value">Certified</div>
                <div className="about-stat-label">Technician</div>
                <div className="about-stat-sub">Android certification</div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="about-stat-card">
                <div className="about-stat-value">Many</div>
                <div className="about-stat-label">Happy Customers</div>
                <div className="about-stat-sub">Local customer trust</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 04: Why Choose Sree RK (Distinct centered cards) */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Why Choose Sree RK</span>
            <h2 className="section-title">Dependable Care for Every Device</h2>
            <p className="section-subtitle">
              Practical training, honest estimates and specialized workshop tools working together
              for your smartphone.
            </p>
          </div>
          <div className="about-why-grid">
            {ABOUT_WHY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.05}>
                  <article className="about-why-card">
                    <div className="about-why-icon">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 05: Technical Expertise & Advanced Equipment */}
      <section className="section section-lavender" id="equipment">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Technical Expertise</span>
            <h2 className="section-title">Professional Tools. Precise Repairs.</h2>
            <p className="section-subtitle">
              Our workshop is equipped with dedicated tools for accurate diagnosis, clean board
              handling and careful display servicing.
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
        </div>
      </section>

      {/* Section 06: Brands We Service */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Supported Brands</span>
            <h2 className="section-title">We Service Multiple Smartphone Brands</h2>
            <p className="section-subtitle">
              Contact us with your brand and model number to confirm servicing support and parts
              availability.
            </p>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      {/* Section 07: Our Commitment */}
      <section className="section commitment-band">
        <div className="container">
          <div className="commitment-inner">
            <span className="section-eyebrow" style={{ color: 'var(--yellow-400)' }}>
              Our Commitment
            </span>
            <h2>Your Mobile Deserves the Right Care.</h2>
            <p>
              We believe quality mobile servicing should be accessible to everyone. Our commitment
              is to offer reasonable pricing, careful handling, transparent communication and
              dependable repair solutions for every customer.
            </p>
            <div className="commitment-pills">
              <span className="commitment-pill">
                <CheckCircle2 size={16} aria-hidden="true" />
                Fair and reasonable pricing
              </span>
              <span className="commitment-pill">
                <ShieldCheck size={16} aria-hidden="true" />
                Careful device handling
              </span>
              <span className="commitment-pill">
                <HeartHandshake size={16} aria-hidden="true" />
                Customer-focused service
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 08: Final CTA */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <h2>Need Your Mobile Fixed?</h2>
            <p>
              Visit {BUSINESS.name} in {BUSINESS.area} for reliable mobile servicing at
              budget-friendly prices.
            </p>
            <div className="final-cta-buttons">
              <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                <Phone size={18} aria-hidden="true" />
                Call Now – {BUSINESS.phoneDisplay}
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
