import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Award,
  Calendar,
  Wallet,
  Settings,
} from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { SERVICES } from '../../data/services';
import { getGeneralWhatsAppUrl, getServiceWhatsAppUrl } from '../../utils/whatsapp';
import './HomeHero.css';

const HERO_TRUST = [
  { icon: Award, label: 'Android Certified Technician' },
  { icon: Calendar, label: '5+ Years Experience' },
  { icon: Wallet, label: 'Budget-Friendly Charges' },
  { icon: Settings, label: 'Advanced Repair Equipment' },
];

export function HomeHero() {
  return (
    <section className="home-hero" aria-label="Sree RK Mobile Service Hero">
      <h1 className="sr-only">
        Your Mobile, Our Expertise — Complete Mobile Repair Solutions at {BUSINESS.name} in{' '}
        {BUSINESS.area}, {BUSINESS.city}
      </h1>

      {/* Desktop Hero: Exact visual match of client's 2nd uploaded image */}
      <div className="hero-desktop-wrap">
        <div className="hero-desktop-stage">
          <img
            src="/images/hero/desktop-hero-exact.webp"
            alt="Sree RK Mobile Service & Repair Center — Complete Mobile Repair Solutions with microscope, certified technician, and all 8 mobile repair services"
            className="hero-desktop-img"
            width={1024}
            height={512}
            fetchPriority="high"
          />

          {/* Interactive transparent hotspots precisely aligned over the 8 bottom service cards */}
          <div className="hero-hotspots" aria-label="Quick repair category links">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services#service-${service.slug}`}
                className="hero-hotspot"
                style={{
                  left: `${service.heroHotspot.leftPct}%`,
                  width: `${service.heroHotspot.widthPct}%`,
                }}
                aria-label={`View ${service.title} details`}
                title={`${service.title} — Click to view details`}
              >
                <span className="sr-only">{service.title}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Sleek integrated CTA bar right below the exact hero artwork (zero overlap!) */}
        <div className="hero-action-strip">
          <div className="container hero-action-inner">
            <div className="hero-action-copy">
              <strong>Your Mobile, Our Expertise.</strong>
              <span>All Types of Mobiles. All Possible Repairs. — {BUSINESS.area}</span>
            </div>
            <div className="hero-action-buttons">
              <Link to="/services" className="btn btn-primary btn-sm">
                Explore Our Services
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
              <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-sm">
                <Phone size={15} aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Hero: Purpose-built vertical high-contrast layout */}
      <div className="hero-mobile-wrap">
        <div className="container hero-mobile-inner">
          <div className="hero-mobile-brand">
            <img
              src={BUSINESS.logo}
              alt="Sree RK Mobile Service"
              className="hero-mobile-logo"
              width={132}
              height={82}
            />
          </div>

          <p className="hero-mobile-eyebrow">All Types of Mobiles. All Possible Repairs.</p>
          <p className="hero-mobile-title" role="presentation">
            Complete Mobile Repair <span>Solutions</span>
          </p>
          <p className="hero-mobile-desc">
            Reliable and budget-friendly mobile repair services in Tagarapuvalasa by an
            Android-certified technician with 5+ years of experience.
          </p>

          <div className="hero-mobile-visual">
            <img
              src="/images/hero/microscope-workstation.webp"
              alt="Smartphone motherboard repair under trinocular microscope"
              width={900}
              height={565}
              fetchPriority="high"
            />
          </div>

          <div className="hero-mobile-trust">
            {HERO_TRUST.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="hero-mobile-trust-item">
                  <Icon size={17} aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="hero-mobile-ctas">
            <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-full">
              <Phone size={17} aria-hidden="true" />
              Call Now – {BUSINESS.phoneDisplay}
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-full"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp Enquiry
            </a>
            <Link to="/services" className="btn btn-outline-light btn-full">
              Explore Our Services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="hero-mobile-thumbs" aria-label="Quick repair categories">
            {SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={getServiceWhatsAppUrl(svc.whatsappServiceLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-mobile-thumb-card"
                aria-label={`Enquire about ${svc.title}`}
              >
                <img src={svc.heroThumb} alt={svc.title} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
