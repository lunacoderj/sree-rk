import { useState, type FormEvent } from 'react';
import { MessageCircle, AlertCircle, Phone, CheckCircle2 } from 'lucide-react';
import { FORM_BRAND_OPTIONS, FORM_SERVICE_OPTIONS } from '../../data/services';
import { BUSINESS } from '../../data/business';
import { getEnquiryFormWhatsAppUrl } from '../../utils/whatsapp';
import './EnquiryForm.css';

interface EnquiryFormProps {
  idPrefix: string;
  showPreferredContact?: boolean;
  defaultService?: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  service?: string;
  description?: string;
}

export function EnquiryForm({
  idPrefix,
  showPreferredContact = true,
  defaultService = '',
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [service, setService] = useState(defaultService);
  const [description, setDescription] = useState('');
  const [preferredContact, setPreferredContact] = useState<'WhatsApp' | 'Call'>('WhatsApp');
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = mobileNumber.replace(/\D/g, '');
    const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      next.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!service) {
      next.service = 'Please select the repair service required.';
    }
    if (!description.trim() || description.trim().length < 5) {
      next.description = 'Please briefly describe your mobile problem.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setWhatsappOpened(false);

    if (Object.keys(validationErrors).length > 0) return;

    const url = getEnquiryFormWhatsAppUrl({
      fullName,
      mobileNumber,
      brand,
      model,
      service,
      description,
      preferredContact: showPreferredContact ? preferredContact : undefined,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappOpened(true);
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-name`}>
            Full Name <span className="req">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
            }}
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            required
          />
          {errors.fullName && (
            <span className="field-error" role="alert">
              <AlertCircle size={13} aria-hidden="true" /> {errors.fullName}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-phone`}>
            Mobile Number <span className="req">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="tel"
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              if (errors.mobileNumber) setErrors((p) => ({ ...p, mobileNumber: undefined }));
            }}
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.mobileNumber)}
            required
          />
          {errors.mobileNumber && (
            <span className="field-error" role="alert">
              <AlertCircle size={13} aria-hidden="true" /> {errors.mobileNumber}
            </span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-brand`}>Mobile Brand</label>
          <select
            id={`${idPrefix}-brand`}
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          >
            <option value="">Select brand</option>
            {FORM_BRAND_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-model`}>Mobile Model</label>
          <input
            id={`${idPrefix}-model`}
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="e.g., Redmi Note 12, Galaxy A54"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`${idPrefix}-service`}>
          Service Required <span className="req">*</span>
        </label>
        <select
          id={`${idPrefix}-service`}
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
          }}
          aria-invalid={Boolean(errors.service)}
          required
        >
          <option value="">Select a repair service</option>
          {FORM_SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <span className="field-error" role="alert">
            <AlertCircle size={13} aria-hidden="true" /> {errors.service}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor={`${idPrefix}-desc`}>
          Describe Your Problem <span className="req">*</span>
        </label>
        <textarea
          id={`${idPrefix}-desc`}
          rows={4}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
          }}
          placeholder="Tell us what happened (e.g., cracked screen after drop, battery draining fast, not charging)..."
          aria-invalid={Boolean(errors.description)}
          required
        />
        {errors.description && (
          <span className="field-error" role="alert">
            <AlertCircle size={13} aria-hidden="true" /> {errors.description}
          </span>
        )}
      </div>

      {showPreferredContact && (
        <fieldset className="form-group contact-method-group">
          <legend>Preferred Contact Method</legend>
          <div className="radio-row">
            <label className={`radio-pill ${preferredContact === 'WhatsApp' ? 'active' : ''}`}>
              <input
                type="radio"
                name={`${idPrefix}-method`}
                value="WhatsApp"
                checked={preferredContact === 'WhatsApp'}
                onChange={() => setPreferredContact('WhatsApp')}
              />
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </label>
            <label className={`radio-pill ${preferredContact === 'Call' ? 'active' : ''}`}>
              <input
                type="radio"
                name={`${idPrefix}-method`}
                value="Call"
                checked={preferredContact === 'Call'}
                onChange={() => setPreferredContact('Call')}
              />
              <Phone size={16} aria-hidden="true" />
              Phone Call
            </label>
          </div>
        </fieldset>
      )}

      <div className="form-submit-row">
        <button type="submit" className="btn btn-whatsapp btn-lg btn-full">
          <MessageCircle size={19} aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>
        {showPreferredContact && preferredContact === 'Call' && (
          <a href={BUSINESS.phoneHref} className="btn btn-outline-dark btn-full">
            <Phone size={17} aria-hidden="true" />
            Or Call Directly: {BUSINESS.phoneDisplay}
          </a>
        )}
      </div>

      <p className="form-disclaimer">
        Clicking submit opens WhatsApp with your details prefilled — no data is stored on our
        website server. You choose whether to send the message.
      </p>

      {whatsappOpened && (
        <div className="form-info-banner" role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            WhatsApp has been opened in a new tab with your enquiry message ready to send to{' '}
            <strong>{BUSINESS.phoneDisplay}</strong>.
          </span>
        </div>
      )}
    </form>
  );
}
