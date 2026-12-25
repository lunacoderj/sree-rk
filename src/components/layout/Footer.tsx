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
            Reliable and budget-friendly mobile repair services in Tagarapuvalasa, Visakhapatnam.
            Android-certified technician with over 5 years of experience and advanced repair
            equipment.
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
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Our Services</h3>
          <ul>
            <li>
              <Link to="/services#service-display-screen">Display Repair</Link>
            </li>
            <li>
              <Link to="/services#service-battery-replacement">Battery Repair</Link>
            </li>
            <li>
              <Link to="/services#service-charging-port">Charging Repair</Link>
            </li>
            <li>
              <Link to="/services#service-motherboard-ic">Motherboard Repair</Link>
            </li>
            <li>
              <Link to="/services#service-water-damage">Water Damage Service</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <ul className="footer-contact-list">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
            </li>
            <li>
              <MessageCircle size={16} aria-hidden="true" />
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp Enquiry
              </a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <a href={BUSINESS.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                {BUSINESS.streetAddress}, {BUSINESS.area} – {BUSINESS.postalCode}
              </a>
            </li>
          </ul>

          <div className="footer-legal-links">
            <h4>Legal</h4>
            <ul>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              </li>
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
