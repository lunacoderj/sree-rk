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
import { TiltCard3D } from '../components/common/TiltCard3D';
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { Reveal } from '../components/common/Reveal';
import './InnerPages.css';

const ABOUT_WHY = [
  { icon: Award, cls: '', title: 'Certified Android Technician', desc: 'Trained technical expertise dedicated to safe, dependable smartphone repairs.' },
  { icon: Calendar, cls: 'gold', title: '5+ Years of Experience', desc: 'Practical experience resolving everyday display, battery, charging and board faults.' },
  { icon: HeartHandshake, cls: 'coral', title: 'Many Happy Customers', desc: 'Trusted by local families and students across Tagarapuvalasa & Visakhapatnam.' },
  { icon: Wallet, cls: 'emerald', title: 'Budget-Friendly Prices', desc: 'Reasonable, honest charges explained transparently before work begins.' },
  { icon: Wrench, cls: '', title: 'Advanced Repair Equipment', desc: 'Trinocular microscope, SMD station, DC supply, ultrasonic cleaner & LCD separator.' },
  { icon: Clock, cls: 'gold', title: 'Careful & Timely Service', desc: 'Thorough testing and clear communication throughout every repair step.' },
];

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Sree RK Mobile Service | Certified Android Technician in Tagarapuvalasa"
        description="Meet Sree RK Mobile Service & Accessories in Tagarapuvalasa, Visakhapatnam. Certified Android Technician, 5+ years experience, many happy customers & budget-friendly prices."
        canonicalPath="/about"
        jsonLd={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <section className="inner-hero">
        <div className="orb orb-blue" style={{ top: '-80px', left: '-60px' }} />
        <div className="orb orb-gold" style={{ bottom: '-70px', right: '-40px' }} />
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="inner-hero-grid">
            <div className="inner-hero-content">
              <span className="section-eyebrow gold">About Sree RK</span>
              <h1>
                Your Trusted Destination for <span className="text-gradient-vivid">Mobile Repairs</span>
              </h1>
              <p className="inner-hero-lead">
                {BUSINESS.name} provides reliable repairs at <strong>budget-friendly prices</strong>{' '}
                in {BUSINESS.area}. Led by a <strong>Certified Android Technician</strong> with{' '}
                <strong>5+ years of experience</strong> and <strong>many happy customers</strong>,
                we treat every smartphone with genuine care.
              </p>
              <div className="inner-hero-ctas">
                <Link to="/services" className="btn btn-primary btn-lg">
                  Explore Our Services
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn-outline-dark btn-lg">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="inner-hero-media">
              <TiltCard3D maxTilt={6}>
                <div className="hero-photo-frame">
                  <OptimizedImage
                    src="/images/technician/technician-workstation.webp"
                    alt="Certified Android Technician seated at his real mobile repair workstation with trinocular microscope"
                    aspectRatio="4 / 3"
                    eager
                    objectPosition="center top"
                  />
                </div>
              </TiltCard3D>
              <div className="floating-badge-row">
                <span className="hero-float-badge">
                  <Award size={15} aria-hidden="true" />
                  Certified Android Technician
                </span>
                <span className="hero-float-badge">
                  <Calendar size={15} aria-hidden="true" />
                  5+ Years Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="story-grid">
            <Reveal>
              <div className="story-media-pair">
                <TiltCard3D maxTilt={4}>
                  <div className="story-photo-card">
                    <OptimizedImage
                      src="/images/shop/indian-shop-interior.webp"
                      alt="Bright sunlit Sree RK mobile service and accessories shop interior"
                      aspectRatio="4 / 3"
                    />
                  </div>
                </TiltCard3D>
                <TiltCard3D maxTilt={4}>
                  <div className="story-photo-card">
                    <OptimizedImage
                      src="/images/shop/indian-customer-trust.webp"
                      alt="Friendly Indian technician handing repaired smartphone to happy customer"
                      aspectRatio="4 / 3"
                    />
                  </div>
                </TiltCard3D>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="story-copy">
                <span className="section-eyebrow">Our Story</span>
                <h2 className="section-title">
                  More Than Repairs, <span className="text-gradient-vivid">We Build Trust.</span>
                </h2>
                <p>
                  {BUSINESS.name} serves customers across Tagarapuvalasa and Visakhapatnam with a
                  warm, neighborhood-first approach. Located near Ganesh Theatre on Bheemili Road,
                  we combine dependable repairs with everyday mobile accessories under one roof.
                </p>
                <p>
                  With more than five years of practical experience and a Certified Android
                  Technician handling diagnostics personally, we focus on clear explanations,
                  careful workmanship and <strong>budget-friendly prices</strong>.
                </p>
                <p>
                  From cracked screens and batteries to charging ports, cameras, audio, software,
                  water damage and complex motherboard faults — every device receives honest care.
                </p>
                <span className="info-chip">
                  <MapPin size={15} aria-hidden="true" />
                  {BUSINESS.area}, {BUSINESS.city}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-sky">
        <div className="container">
          <div className="about-stats-grid">
            <Reveal>
              <TiltCard3D>
                <div className="about-stat-card">
                  <div className="about-stat-value">5+ Years</div>
                  <div className="about-stat-label">Experience</div>
                  <div className="about-stat-sub">Hands-on smartphone servicing</div>
                </div>
              </TiltCard3D>
            </Reveal>
            <Reveal delay={0.06}>
              <TiltCard3D>
                <div className="about-stat-card s2">
                  <div className="about-stat-value">Certified</div>
                  <div className="about-stat-label">Android Technician</div>
                  <div className="about-stat-sub">Qualified diagnostic specialist</div>
                </div>
              </TiltCard3D>
            </Reveal>
            <Reveal delay={0.12}>
              <TiltCard3D>
                <div className="about-stat-card s3">
                  <div className="about-stat-value">Many</div>
                  <div className="about-stat-label">Happy Customers</div>
                  <div className="about-stat-sub">Budget-friendly local trust</div>
                </div>
              </TiltCard3D>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-sunrise">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow gold">Why Choose Sree RK</span>
            <h2 className="section-title">Dependable Care for Every Device</h2>
          </div>
          <div className="about-why-grid">
            {ABOUT_WHY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.05}>
                  <TiltCard3D>
                    <article className="about-why-card">
                      <div className={`about-why-icon ${item.cls}`}>
                        <Icon size={24} aria-hidden="true" />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </article>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-iris" id="equipment">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow violet">Technical Expertise</span>
            <h2 className="section-title">Professional Tools. Precise Repairs.</h2>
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
            <span className="section-eyebrow emerald">
              <Smartphone size={14} aria-hidden="true" />
              Supported Brands
            </span>
            <h2 className="section-title">We Service Multiple Smartphone Brands</h2>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      <section className="section commitment-band">
        <div className="container">
          <div className="commitment-inner">
            <h2>Your Mobile Deserves the Right Care.</h2>
            <p>
              Quality mobile servicing should be accessible to everyone. Our promise is honest
              budget-friendly prices, careful handling, transparent updates and dependable repair
              solutions for every customer.
            </p>
            <div className="commitment-pills">
              <span className="commitment-pill">
                <CheckCircle2 size={16} aria-hidden="true" />
                Budget-Friendly Prices
              </span>
              <span className="commitment-pill">
                <ShieldCheck size={16} aria-hidden="true" />
                Careful Device Handling
              </span>
              <span className="commitment-pill">
                <HeartHandshake size={16} aria-hidden="true" />
                Many Happy Customers
              </span>
            </div>
          </div>
        </div>
      </section>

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
