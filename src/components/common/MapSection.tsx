import { MapPin, Phone, Navigation, ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import './MapSection.css';

interface MapSectionProps {
  heading?: string;
  description?: string;
  showWhatsApp?: boolean;
  surface?: 'white' | 'sky' | 'iris' | 'sunrise' | 'mint';
}

export function MapSection({
  heading = 'Visit Our Mobile Service Center.',
  description = `Located at ${BUSINESS.fullAddress}. Call or WhatsApp before visiting, or open Google Maps for directions.`,
  showWhatsApp = true,
  surface = 'white',
}: MapSectionProps) {
  return (
    <section className={`section section-${surface}`} id="location">
      <div className="orb orb-blue" style={{ top: '-50px', right: '-40px' }} />
      <div className="container">
        <div className="map-grid">
          <div className="map-info">
            <span className="section-eyebrow">
              <MapPin size={14} aria-hidden="true" />
              Find Us
            </span>
            <h2 className="section-title">{heading}</h2>
            <p className="section-subtitle">{description}</p>

            <div className="map-details-card">
              <div className="map-detail-row">
                <div className="map-detail-icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <strong>{BUSINESS.name}</strong>
                  <p>{BUSINESS.fullAddress}</p>
                </div>
              </div>
              <div className="map-detail-row">
                <div className="map-detail-icon">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <strong>Direct Phone &amp; WhatsApp</strong>
                  <p>
                    <a href={BUSINESS.phoneHref} className="map-phone-link">
                      +91 {BUSINESS.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="map-actions">
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions
              </a>
              <a href={BUSINESS.phoneHref} className="btn btn-yellow">
                <Phone size={17} aria-hidden="true" />
                Call Now
              </a>
              {showWhatsApp && (
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  WhatsApp Us
                </a>
              )}
            </div>

            <p className="map-note">
              <ExternalLink size={13} aria-hidden="true" />{' '}
              <a href={BUSINESS.mapsSearchUrl} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>{' '}
              (location search based on Ganesh Theatre, Bheemili Road, Tagarapuvalasa).
            </p>
          </div>

          <div className="map-frame-wrap">
            <iframe
              title="Sree RK Mobile Service & Accessories Location Map"
              src={BUSINESS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="map-iframe"
            />
            <div className="map-fallback-bar">
              <span>{BUSINESS.shortAddress}</span>
              <a href={BUSINESS.mapsSearchUrl} target="_blank" rel="noopener noreferrer">
                Open Map <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
