import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS } from '../../data/business';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const drawerOpen = openForPath === routeKey;
  const setDrawerOpen = (open: boolean) => setOpenForPath(open ? routeKey : null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawerOpen);
    return () => document.body.classList.remove('drawer-open');
  }, [drawerOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="nav-brand" aria-label={`${BUSINESS.name} Home`}>
            <img
              src={BUSINESS.logo}
              alt="Sree RK logo"
              className="nav-logo-img"
              width={58}
              height={36}
            />
            <span className="nav-brand-text">
              <strong>SREE RK</strong>
              <small>{BUSINESS.tagline}</small>
            </span>
          </Link>

          <nav className="nav-desktop-links" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-desktop-actions">
            <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-sm">
              <Phone size={15} aria-hidden="true" />
              Call Now
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </a>
          </div>

          <div className="nav-mobile-actions">
            <a
              href={BUSINESS.phoneHref}
              className="nav-mobile-call"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav-hamburger"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          className="nav-progress-track"
          aria-hidden="true"
        >
          <div className="nav-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="drawer-header">
                <Link to="/" className="nav-brand" onClick={() => setDrawerOpen(false)}>
                  <img src={BUSINESS.logo} alt="Sree RK logo" className="nav-logo-img" />
                  <span className="nav-brand-text">
                    <strong>SREE RK</strong>
                    <small>{BUSINESS.tagline}</small>
                  </span>
                </Link>
                <button
                  type="button"
                  className="drawer-close"
                  aria-label="Close navigation menu"
                  onClick={() => setDrawerOpen(false)}
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav className="drawer-links" aria-label="Drawer navigation links">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="drawer-ctas">
                <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-full">
                  <Phone size={18} aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-full"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>

              <div className="drawer-footer-info">
                <p>{BUSINESS.shortAddress}</p>
                <div className="drawer-legal">
                  <Link to="/privacy-policy" onClick={() => setDrawerOpen(false)}>
                    Privacy Policy
                  </Link>
                  <span>•</span>
                  <Link to="/terms-and-conditions" onClick={() => setDrawerOpen(false)}>
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
