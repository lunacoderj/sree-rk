import { useEffect, useState, type ReactNode } from 'react';
import { BUSINESS } from '../../data/business';
import './Skeletons.css';

/** Premium bright colorful preloader that shows briefly (~360ms) on initial site load */
export function GlobalPreloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setFading(true), 320);
    const t2 = window.setTimeout(() => setVisible(false), 620);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`preloader-overlay ${fading ? 'is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Sree RK Mobile Service"
    >
      <div className="preloader-card">
        <div className="preloader-ring-wrap">
          <div className="preloader-ring" aria-hidden="true" />
          <img src={BUSINESS.logo} alt="" className="preloader-logo" />
        </div>
        <strong className="preloader-title">Sree RK Mobile Service</strong>
        <span className="preloader-sub">Certified Android Technician · 5+ Yrs Experience</span>
        <div className="preloader-bar" aria-hidden="true">
          <div className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
}

/** Colorful shimmer card skeleton */
export function CardSkeleton() {
  return (
    <div className="sk-card" aria-hidden="true">
      <div className="sk-block sk-card-img" />
      <div className="sk-card-body">
        <div className="sk-block sk-line sk-w-70" />
        <div className="sk-block sk-line sk-w-95" />
        <div className="sk-block sk-line sk-w-80" />
        <div className="sk-btn-row">
          <div className="sk-block sk-pill" />
          <div className="sk-block sk-pill" />
        </div>
      </div>
    </div>
  );
}

/** Full-page premium colorful skeleton for fast route transitions */
export function PageSkeleton() {
  return (
    <div className="sk-page" aria-busy="true" aria-label="Loading page content">
      <div className="container">
        <div className="sk-hero">
          <div className="sk-hero-left">
            <div className="sk-block sk-chip" />
            <div className="sk-block sk-title-lg" />
            <div className="sk-block sk-title-md" />
            <div className="sk-block sk-line sk-w-90" />
            <div className="sk-block sk-line sk-w-75" />
            <div className="sk-hero-btns">
              <div className="sk-block sk-btn-sk" />
              <div className="sk-block sk-btn-sk" />
            </div>
          </div>
          <div className="sk-block sk-hero-media" />
        </div>

        <div className="sk-grid-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    </div>
  );
}

/** Section-level colorful skeleton reveal (brief millisecond shimmer before smooth fade-in!) */
interface SkeletonRevealProps {
  children: ReactNode;
  delayMs?: number;
  cards?: number;
  className?: string;
}

export function SkeletonReveal({
  children,
  delayMs = 260,
  cards = 4,
  className = '',
}: SkeletonRevealProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), delayMs);
    return () => window.clearTimeout(t);
  }, [delayMs]);

  if (!ready) {
    return (
      <div className={`sk-inline-grid sk-cols-${Math.min(cards, 4)} ${className}`} aria-hidden="true">
        {Array.from({ length: cards }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return <div className={`sk-fade-in ${className}`}>{children}</div>;
}
