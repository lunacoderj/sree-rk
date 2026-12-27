import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wallet,
  Wrench,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { EQUIPMENT } from '../data/equipment';
import { SERVICES, getServiceBySlug } from '../data/services';
import { getServiceWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import { buildServiceDetailSchema } from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ServiceIcon } from '../components/common/ServiceIcon';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { TiltCard3D } from '../components/common/TiltCard3D';
import { BrandLogoGrid } from '../components/common/BrandLogoGrid';
import { EnquiryForm } from '../components/common/EnquiryForm';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Reveal } from '../components/common/Reveal';
import { SkeletonReveal } from '../components/common/Skeletons';
import './ServiceDetailPage.css';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <section className="section section-aurora" style={{ minHeight: '62vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 620 }}>
          <h1 className="section-title">Service Not Found</h1>
          <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
            We could not find that specific repair service. Browse all eight services below.
          </p>
          <Link to="/services" className="btn btn-primary btn-lg">
            <ArrowLeft size={17} aria-hidden="true" />
            View All Services
          </Link>
        </div>
      </section>
    );
  }

  const tools = EQUIPMENT.filter((eq) => service.toolsUsed.includes(eq.id));
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  const faqItems = service.faqs.map((f, i) => ({
    id: `${service.id}-faq-${i}`,
    question: f.question,
    answer: f.answer,
  }));

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        jsonLd={buildServiceDetailSchema(service)}
      />

      {/* Bright Vibrant Service Detail Hero */}
      <section className="sd-hero">
        <div className="orb orb-blue" style={{ top: '-90px', left: '-60px' }} />
        <div className="orb orb-gold" style={{ bottom: '-80px', right: '-40px' }} />
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="sd-hero-grid">
            <div className="sd-hero-copy">
              <div
                className="sd-service-chip"
                style={{ background: service.gradient }}
              >
                <ServiceIcon name={service.icon} size={17} />
                <span>Repair Service Guide</span>
              </div>

              <h1>{service.title}</h1>
              <p className="sd-hero-lead">{service.detailedDescription}</p>

              <div className="sd-trust-row">
                <span className="sd-trust-pill">
                  <Award size={15} aria-hidden="true" />
                  Certified Android Technician
                </span>
                <span className="sd-trust-pill">
                  <Calendar size={15} aria-hidden="true" />
                  5+ Years Experience
                </span>
                <span className="sd-trust-pill">
                  <HeartHandshake size={15} aria-hidden="true" />
                  Many Happy Customers
                </span>
                <span className="sd-trust-pill gold">
                  <Wallet size={15} aria-hidden="true" />
                  Budget-Friendly Prices
                </span>
              </div>

              <div className="sd-hero-ctas">
                <a
                  href={getServiceWhatsAppUrl(service.whatsappServiceLabel)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  {service.ctaLabel}
                </a>
                <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                  <Phone size={18} aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <TiltCard3D maxTilt={6} className="sd-hero-media-tilt">
              <div className="sd-hero-media-card">
                <OptimizedImage
                  src={service.image}
                  alt={`${service.title} in Tagarapuvalasa at Sree RK Mobile Service`}
                  aspectRatio="4 / 3"
                  eager
                />
                <div className="sd-hero-media-caption" style={{ background: service.gradient }}>
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Transparent inspection before any repair · Budget-friendly prices</span>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Common Warning Signs */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Warning Signs</span>
            <h2 className="section-title">When Does Your Phone Need {service.shortTitle}?</h2>
            <p className="section-subtitle">
              Spot any of these symptoms? Reach out on WhatsApp before the problem worsens.
            </p>
          </div>

          <div className="sd-symptoms-grid">
            {service.symptoms.map((sym, idx) => (
              <Reveal key={sym} delay={idx * 0.05}>
                <TiltCard3D>
                  <div className="sd-symptom-card">
                    <span className="sd-sym-icon" style={{ background: service.gradient }}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                    </span>
                    <p>{sym}</p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step: How We Do This Service */}
      <section className="section section-sky" id="how-we-do-it">
        <div className="orb orb-violet" style={{ top: '20px', right: '-80px' }} />
        <div className="orb orb-mint" style={{ bottom: '10px', left: '-70px' }} />
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow violet">Step-by-Step Process</span>
            <h2 className="section-title">
              How We Perform <span className="text-gradient-vivid">{service.shortTitle}</span>
            </h2>
            <p className="section-subtitle">
              Every smartphone receives patient, methodical care from our Certified Android
              Technician — and work only begins after your approval.
            </p>
          </div>

          <SkeletonReveal delayMs={220} cards={Math.min(service.howWeDoIt.length, 4)}>
            <div className="sd-steps-grid">
              {service.howWeDoIt.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.05}>
                  <TiltCard3D>
                    <article className="sd-step-card">
                      <div className="sd-step-badge" style={{ background: service.gradient }}>
                        {item.step}
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </article>
                  </TiltCard3D>
                </Reveal>
              ))}
            </div>
          </SkeletonReveal>

          <p className="sd-honest-note">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>
              Exact repair steps, parts compatibility and completion time depend on your smartphone
              model and inspection findings. We always communicate clearly and keep our prices
              budget-friendly.
            </span>
          </p>
        </div>
      </section>

      {/* Tools Used & Care Tips */}
      <section className="section section-iris">
        <div className="container">
          <div className="sd-two-col">
            <div>
              <span className="section-eyebrow">
                <Wrench size={14} aria-hidden="true" />
                Workshop Tools
              </span>
              <h2 className="section-title">Equipment Used for This Service</h2>
              <div className="sd-tools-list">
                {tools.map((tool) => (
                  <TiltCard3D key={tool.id} maxTilt={5}>
                    <div className="sd-tool-card">
                      <div className="sd-tool-img">
                        <OptimizedImage
                          src={tool.image}
                          alt={tool.name}
                          aspectRatio="1 / 1"
                          objectFit="contain"
                        />
                      </div>
                      <div>
                        <h3>{tool.name}</h3>
                        <p>{tool.description}</p>
                      </div>
                    </div>
                  </TiltCard3D>
                ))}
              </div>
            </div>

            <div>
              <span className="section-eyebrow gold">Helpful Advice</span>
              <h2 className="section-title">Quick Care Tips</h2>
              <div className="sd-tips-card">
                <ul>
                  {service.careTips.map((tip) => (
                    <li key={tip}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                <div className="sd-pricing-banner">
                  <Wallet size={22} aria-hidden="true" />
                  <div>
                    <strong>Budget-Friendly Prices</strong>
                    <span>
                      No fixed online charges — share your phone model on WhatsApp for an honest,
                      budget-friendly estimate after inspection.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Supported */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow emerald">Multi-Brand Support</span>
            <h2 className="section-title">Brands We Service</h2>
          </div>
          <BrandLogoGrid />
        </div>
      </section>

      {/* Service FAQ */}
      {faqItems.length > 0 && (
        <section className="section section-sunrise">
          <div className="container-narrow">
            <div className="section-heading centered">
              <span className="section-eyebrow gold">Questions</span>
              <h2 className="section-title">{service.shortTitle} FAQs</h2>
            </div>
            <FaqAccordion items={faqItems} />
          </div>
        </section>
      )}

      {/* Direct Pre-Selected WhatsApp Enquiry Form */}
      <section className="section section-sky" id="enquire-service">
        <div className="container">
          <div className="enquiry-split">
            <div className="enquiry-aside">
              <span className="section-eyebrow emerald">Instant WhatsApp Enquiry</span>
              <h2 className="section-title">Enquire About {service.title}</h2>
              <p className="section-subtitle">
                Enter your mobile brand and model below. Submitting opens WhatsApp directly with{' '}
                <strong>{service.title}</strong> already selected — zero waiting!
              </p>
              <ul className="enquiry-aside-points">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Handled by our Certified Android Technician (5+ years experience).</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Transparent, budget-friendly prices explained before repair begins.</span>
                </li>
              </ul>
            </div>
            <EnquiryForm
              idPrefix={`detail-${service.id}`}
              defaultService={service.formOption}
              showPreferredContact
            />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow violet">Explore More</span>
            <h2 className="section-title">Other Mobile Repair Services</h2>
          </div>
          <div className="sd-related-grid">
            {related.map((rel) => (
              <TiltCard3D key={rel.id}>
                <Link to={`/services/${rel.slug}`} className="sd-related-card">
                  <OptimizedImage src={rel.image} alt={rel.title} aspectRatio="4 / 3" />
                  <div className="sd-related-body">
                    <span className="sd-related-badge" style={{ background: rel.gradient }}>
                      <ServiceIcon name={rel.icon} size={15} />
                    </span>
                    <h3>{rel.title}</h3>
                    <p>{rel.shortDescription}</p>
                    <span className="sd-related-link">
                      View Repair Steps <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
