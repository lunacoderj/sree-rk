import { Link } from 'react-router-dom';
import { Home, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import './InnerPages.css';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found | Sree RK Mobile Service & Accessories"
        description="The requested page could not be found. Return to Sree RK Mobile Service & Accessories."
        canonicalPath="/404"
      />
      <section className="notfound-wrap">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="notfound-card">
            <div className="notfound-code">404</div>
            <h1>Page Not Found</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              The page you are looking for might have moved or does not exist. Use the links below
              to return to {BUSINESS.name}.
            </p>
            <div className="notfound-actions">
              <Link to="/" className="btn btn-primary">
                <Home size={16} aria-hidden="true" />
                Back to Home
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-yellow">
                <Phone size={16} aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
