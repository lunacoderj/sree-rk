import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import './Footer.css';

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="site-footer">
      <div className="footer-ribbon" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-col footer-brand-col">
          <Link to="/" className="footer-brand">
            <img src={BUSINESS.logo} alt="Sree RK logo" className="footer-logo" />
            <div>
              <strong>SREE RK</strong>
              <small>{BUSINESS.tagline}</small>
            </div>
          </Link>
          <p className="footer-desc">
            Reliable, budget-friendly mobile repair services in Tagarapuvalasa, Visakhapatnam by a{' '}
            <strong>Certified Android Technician</strong> with <strong>5+ years experience</strong>{' '}
            and <strong>many happy customers</strong>.
          </p>
          {(BUSINESS.instagramUrl || BUSINESS.facebookUrl) && (
            <div className="footer-socials">
              {BUSINESS.instagramUrl && (
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sree RK on Instagram"
                >
                  <InstagramIcon />
                </a>
              )}
              {BUSINESS.facebookUrl && (
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sree RK on Facebook"
                >
                  <FacebookIcon />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">All Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Repair Services</h3>
          <ul>
            <li><Link to="/services/display-screen-replacement">Display Replacement</Link></li>
            <li><Link to="/services/battery-replacement">Battery Replacement</Link></li>
            <li><Link to="/services/charging-port-repair">Charging Port Repair</Link></li>
            <li><Link to="/services/camera-repair">Camera Repair</Link></li>
            <li><Link to="/services/water-damage-service">Water Damage Service</Link></li>
            <li><Link to="/services/motherboard-ic-level-repair">Motherboard Repair</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Us</h3>
          <ul className="footer-contact-list">
            <li>
              <span className="fc-icon"><Phone size={15} aria-hidden="true" /></span>
              <a href={BUSINESS.phoneHref}>+91 {BUSINESS.phoneDisplay}</a>
            </li>
            <li>
              <span className="fc-icon green"><MessageCircle size={15} aria-hidden="true" /></span>
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp Enquiry
              </a>
            </li>
            <li>
              <span className="fc-icon gold"><MapPin size={15} aria-hidden="true" /></span>
              <a href={BUSINESS.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                {BUSINESS.streetAddress}, {BUSINESS.area} – {BUSINESS.postalCode}
              </a>
            </li>
          </ul>

          <div className="footer-legal-links">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} Sree RK. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span aria-hidden="true">•</span>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
