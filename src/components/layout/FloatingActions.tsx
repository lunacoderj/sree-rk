import { useEffect, useState } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS } from '../../data/business';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import './FloatingActions.css';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fab-stack" aria-label="Quick contact actions">
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-btn fab-whatsapp"
        aria-label="Chat on WhatsApp with Sree RK"
        data-tooltip="WhatsApp Enquiry"
      >
        <MessageCircle size={23} aria-hidden="true" />
      </a>

      <a
        href={BUSINESS.phoneHref}
        className="fab-btn fab-call"
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
        data-tooltip={`Call ${BUSINESS.phoneDisplay}`}
      >
        <Phone size={21} aria-hidden="true" />
      </a>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="fab-btn fab-top"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            data-tooltip="Back to top"
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            transition={{ duration: 0.22 }}
          >
            <ArrowUp size={20} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
