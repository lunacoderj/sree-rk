import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, ArrowRight, Images, MessageCircle } from 'lucide-react';
import { DESKTOP_CAROUSEL_SLIDES, MOBILE_CAROUSEL_SLIDES } from '../../data/carousels';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { OptimizedImage } from '../common/OptimizedImage';
import { TiltCard3D } from '../common/TiltCard3D';
import './DualCarousel.css';

function DesktopCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="dc-desktop" aria-label="Desktop repair gallery carousel">
      <div className="dc-controls-top">
        <button
          type="button"
          className="dc-arrow"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="dc-dots" role="tablist" aria-label="Desktop gallery slides">
          {DESKTOP_CAROUSEL_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIndex}
              aria-label={`Slide ${idx + 1}: ${s.title}`}
              className={`dc-dot ${idx === selectedIndex ? 'active' : ''}`}
              onClick={() => emblaApi?.scrollTo(idx)}
            />
          ))}
        </div>
        <button
          type="button"
          className="dc-arrow"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next slide"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {DESKTOP_CAROUSEL_SLIDES.map((slide) => (
            <article key={slide.id} className="embla__slide dc-slide-desktop">
              <TiltCard3D maxTilt={4}>
                <div className="dc-card">
                  <OptimizedImage
                    src={slide.image}
                    alt={slide.alt}
                    aspectRatio="16 / 9"
                  />
                  <div className="dc-card-body">
                    <h3>{slide.title}</h3>
                    <p>{slide.caption}</p>
                    {slide.serviceSlug ? (
                      <Link to={`/services/${slide.serviceSlug}`} className="dc-card-link">
                        How We Do It <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={getGeneralWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dc-card-link"
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        Enquire on WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard3D>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="dc-mobile" aria-label="Mobile repair gallery carousel">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {MOBILE_CAROUSEL_SLIDES.map((slide) => (
            <article key={slide.id} className="embla__slide dc-slide-mobile">
              <div className="dc-card dc-card-mobile">
                <OptimizedImage
                  src={slide.image}
                  alt={slide.alt}
                  aspectRatio="3 / 4"
                />
                <div className="dc-card-body">
                  <h3>{slide.title}</h3>
                  <p>{slide.caption}</p>
                  {slide.serviceSlug ? (
                    <Link
                      to={`/services/${slide.serviceSlug}`}
                      className="btn btn-primary btn-sm btn-full"
                    >
                      How We Do It <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={getGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm btn-full"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="dc-mobile-nav">
        <button
          type="button"
          className="dc-arrow dc-arrow-sm"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="dc-dots" role="tablist" aria-label="Mobile gallery slides">
          {MOBILE_CAROUSEL_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIndex}
              aria-label={`Slide ${idx + 1}: ${s.title}`}
              className={`dc-dot ${idx === selectedIndex ? 'active' : ''}`}
              onClick={() => emblaApi?.scrollTo(idx)}
            />
          ))}
        </div>
        <button
          type="button"
          className="dc-arrow dc-arrow-sm"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next slide"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function DualCarousel() {
  return (
    <section className="section section-iris" id="gallery">
      <div className="orb orb-coral" style={{ top: '-40px', right: '-60px' }} />
      <div className="orb orb-blue" style={{ bottom: '-60px', left: '-40px' }} />
      <div className="container">
        <div className="section-heading centered">
          <span className="section-eyebrow violet">
            <Images size={14} aria-hidden="true" />
            Inside Our Workshop
          </span>
          <h2 className="section-title">
            Real Indian Repair Care, <span className="text-gradient-vivid">Up Close</span>
          </h2>
          <p className="section-subtitle">
            Browse our bright, well-equipped Tagarapuvalasa mobile service center across desktop
            and mobile galleries.
          </p>
        </div>

        <DesktopCarousel />
        <MobileCarousel />
      </div>
    </section>
  );
}
