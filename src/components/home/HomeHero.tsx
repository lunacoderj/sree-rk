import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Award,
  Calendar,
  Wallet,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { SERVICES } from '../../data/services';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { ServiceIcon } from '../common/ServiceIcon';
import { OptimizedImage } from '../common/OptimizedImage';
import { TiltCard3D } from '../common/TiltCard3D';
import './HomeHero.css';

export function HomeHero() {
  return (
    <section className="bright-hero" aria-label="Sree RK Mobile Service Hero">
      <div className="orb orb-blue" style={{ top: '-80px', left: '-70px' }} />
      <div className="orb orb-gold" style={{ top: '20px', right: '-80px' }} />
      <div className="orb orb-violet" style={{ bottom: '-90px', left: '38%' }} />

      <div className="container">
        <div className="bh-grid">
          <div className="bh-copy">
            <span className="bh-eyebrow">
              <Sparkles size={15} aria-hidden="true" />
              Tagarapuvalasa&apos;s Trusted Mobile Care
            </span>

            <h1 className="bh-title">
              Your Mobile, <span className="text-gradient-vivid">Our Expertise.</span>
            </h1>

            <p className="bh-tagline">
              All Types of Mobiles. All Possible Repairs. <span>Budget-Friendly Prices.</span>
            </p>

            <p className="bh-desc">
              Visit <strong>{BUSINESS.name}</strong> near Ganesh Theatre, Bheemili Road for
              reliable smartphone repairs by a <strong>Certified Android Technician</strong> with{' '}
              <strong>5+ years of experience</strong> and <strong>many happy customers</strong>.
            </p>

            <div className="bh-trust-grid">
              <div className="bh-trust-chip chip-blue">
                <Award size={17} aria-hidden="true" />
                <span>Certified Android Tech</span>
              </div>
              <div className="bh-trust-chip chip-gold">
                <Calendar size={17} aria-hidden="true" />
                <span>5+ Years Experience</span>
              </div>
              <div className="bh-trust-chip chip-violet">
                <HeartHandshake size={17} aria-hidden="true" />
                <span>Many Happy Customers</span>
              </div>
              <div className="bh-trust-chip chip-emerald">
                <Wallet size={17} aria-hidden="true" />
                <span>Budget-Friendly Prices</span>
              </div>
            </div>

            <div className="bh-actions">
              <Link to="/services" className="btn btn-primary btn-lg">
                Explore Our Services
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
              <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                <Phone size={18} aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="bh-visual-col">
            <TiltCard3D maxTilt={6} className="bh-main-tilt">
              <div className="bh-visual-card">
                <OptimizedImage
                  src="/images/shop/indian-shop-interior.webp"
                  alt="Bright sunlit Sree RK Mobile Service & Accessories shop interior in Tagarapuvalasa with repair bench and accessories display"
                  aspectRatio="4 / 3"
                  eager
                />
                <div className="bh-visual-footer">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Genuine Care · Advanced Repair Equipment · Tagarapuvalasa</span>
                </div>
              </div>
            </TiltCard3D>

            <div className="bh-floating-row">
              <div className="bh-floating-card">
                <div className="bh-fc-icon gold">
                  <Award size={19} aria-hidden="true" />
                </div>
                <div>
                  <strong>Android Certified</strong>
                  <span>5+ Years Experience</span>
                </div>
              </div>

              <div className="bh-floating-card">
                <div className="bh-fc-thumb">
                  <img
                    src="/images/shop/indian-customer-trust.webp"
                    alt="Smiling Indian technician helping a happy customer"
                  />
                </div>
                <div>
                  <strong>Many Happy Customers</strong>
                  <span>Budget-Friendly Prices</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vibrant 3D Quick-Access Strip for All 8 Service Detail Pages */}
        <div className="bh-quick-services" aria-label="Quick links to all eight repair services">
          {SERVICES.map((svc) => (
            <Link
              key={svc.id}
              to={`/services/${svc.slug}`}
              className="bh-qs-card"
            >
              <span className="bh-qs-icon" style={{ background: svc.gradient }}>
                <ServiceIcon name={svc.icon} size={18} />
              </span>
              <strong>{svc.shortTitle}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
