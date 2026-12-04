import React, {useEffect, useRef, useState} from 'react';
import {ArrowRight, ArrowUpRight, Check, Copy, ImagePlus, X} from 'lucide-react';
import {BRAND_LINKS} from '../data/rayPoolsData';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  serviceRequired: string;
  poolType: string;
  description: string;
  company_website: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  location: 'San Antonio, TX',
  serviceRequired: '',
  poolType: '',
  description: '',
  company_website: '',
};

export const EnquiryForm: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [csrfToken, setCsrfToken] = useState('');
  const [smtpConfigured, setSmtpConfigured] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    type: 'success' | 'routing-required' | 'error';
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (data?.csrfToken) setCsrfToken(data.csrfToken);
        if (typeof data?.smtpConfigured === 'boolean') {
          setSmtpConfigured(data.smtpConfigured);
        }
      })
      .catch(() => {
        // Token will be re-requested on submit if unavailable
      });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
    if (errors[name]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[name];
        return next;
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const valid: File[] = [];
    for (const file of selected) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          photos: 'Only JPG, PNG, or WEBP photographs are supported.',
        }));
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          photos: 'Each photograph must be 5 MB or smaller.',
        }));
        continue;
      }
      valid.push(file);
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 3));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validateClient = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[+()\d\s.-]{7,24}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.location.trim().length < 2) {
      nextErrors.location = 'Please provide your neighborhood or location in San Antonio.';
    }
    if (!form.serviceRequired) {
      nextErrors.serviceRequired = 'Please select the service required.';
    }
    if (!form.poolType) {
      nextErrors.poolType = 'Please select your pool type.';
    }
    if (form.description.trim().length < 10) {
      nextErrors.description = 'Please describe your pool and request (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const preparedSummary = [
    `Hello Ray Pools (@rayspoolservice),`,
    `Name: ${form.fullName || '—'}`,
    `Phone: ${form.phone || '—'}`,
    `Email: ${form.email || '—'}`,
    `Location: ${form.location || 'San Antonio, TX'}`,
    `Service Required: ${form.serviceRequired || '—'}`,
    `Pool Type: ${form.poolType || '—'}`,
    `Details: ${form.description || '—'}`,
  ].join('\n');

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNotice(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const csrfRes = await fetch('/api/csrf-token');
        const csrfData = await csrfRes.json();
        token = csrfData.csrfToken || '';
        setCsrfToken(token);
      }

      const payload = new FormData();
      payload.append('fullName', form.fullName.trim());
      payload.append('phone', form.phone.trim());
      payload.append('email', form.email.trim());
      payload.append('location', form.location.trim());
      payload.append('serviceRequired', form.serviceRequired);
      payload.append('poolType', form.poolType);
      payload.append('description', form.description.trim());
      payload.append('company_website', form.company_website);
      payload.append('_startedAt', String(startedAtRef.current));
      files.forEach((f) => payload.append('photos', f));

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'x-csrf-token': token,
        },
        body: payload,
      });

      const result = await res.json();

      if (res.ok && result.ok) {
        setStatusNotice({
          type: 'success',
          message: result.message || 'Your enquiry has been sent to Ray Pools.',
        });
        setForm(INITIAL_FORM);
        setFiles([]);
      } else if (result.code === 'SMTP_NOT_CONFIGURED') {
        setStatusNotice({
          type: 'routing-required',
          message:
            result.message ||
            'Online email delivery is awaiting an official Ray Pools destination address. Send your prepared summary directly on Instagram or Threads.',
        });
      } else {
        if (result.errors) setErrors(result.errors);
        setStatusNotice({
          type: 'error',
          message: result.message || 'Please review your enquiry details and try again.',
        });
      }
    } catch {
      setStatusNotice({
        type: 'error',
        message: 'Network error while reaching the enquiry endpoint. Please message @rayspoolservice directly on Instagram.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full bg-transparent border-b border-[#073B63]/25 py-3 text-[15px] text-[#073B63] placeholder:text-[#263A49]/45 focus:border-[#087FC0] focus:outline-none transition-colors rounded-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company_website}
          onChange={handleChange}
        />
      </div>

      {smtpConfigured === false && !statusNotice && (
        <div className="py-3 border-b border-[#087FC0]/30 text-sm text-[#263A49] leading-relaxed">
          <strong className="font-semibold text-[#073B63]">Direct Channel Notice:</strong>{' '}
          Official email routing is configurable via server SMTP settings. Once completed below,
          you can copy your validated enquiry directly to{' '}
          <a
            href={BRAND_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#087FC0] underline underline-offset-4 font-semibold"
          >
            Instagram ({BRAND_LINKS.handle})
          </a>{' '}
          or{' '}
          <a
            href={BRAND_LINKS.threads}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#087FC0] underline underline-offset-4 font-semibold"
          >
            Threads
          </a>
          .
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange}
            className={inputBaseClass}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
          >
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(210) 000-0000"
            value={form.phone}
            onChange={handleChange}
            className={inputBaseClass}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputBaseClass}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
          >
            Location (San Antonio Area) *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            placeholder="San Antonio, TX"
            value={form.location}
            onChange={handleChange}
            className={inputBaseClass}
          />
          {errors.location && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.location}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
          >
            Service Required *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={handleChange}
            className={inputBaseClass}
          >
            <option value="">Select a pool service</option>
            <option value="Pool Cleaning & Skimming">Pool Cleaning &amp; Skimming</option>
            <option value="Routine Pool Maintenance">Routine Pool Maintenance</option>
            <option value="Water Quality & Clarity Care">Water Quality &amp; Clarity Care</option>
            <option value="Equipment Pad & Circulation Check">Equipment Pad &amp; Circulation Check</option>
            <option value="Surface & Waterline Tile Care">Surface &amp; Waterline Tile Care</option>
            <option value="General Pool Service Enquiry">General Pool Service Enquiry</option>
          </select>
          {errors.serviceRequired && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.serviceRequired}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="poolType"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
          >
            Pool Type *
          </label>
          <select
            id="poolType"
            name="poolType"
            required
            value={form.poolType}
            onChange={handleChange}
            className={inputBaseClass}
          >
            <option value="">Select pool type</option>
            <option value="In-Ground Plaster / Pebble">In-Ground Plaster / Pebble</option>
            <option value="Saltwater Swimming Pool">Saltwater Swimming Pool</option>
            <option value="Chlorine Swimming Pool">Chlorine Swimming Pool</option>
            <option value="Pool & Spa Combination">Pool &amp; Spa Combination</option>
            <option value="Other / Unsure">Other / Unsure</option>
          </select>
          {errors.poolType && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.poolType}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-1"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          placeholder="Tell us about your swimming pool, current water condition, or what help you are looking for..."
          value={form.description}
          onChange={handleChange}
          className={`${inputBaseClass} resize-y`}
        />
        {errors.description && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.description}</p>
        )}
      </div>

      {/* Optional Project Photographs */}
      <div>
        <span className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#073B63]/75 mb-3">
          Optional Project Photographs (Up to 3 · JPG, PNG, WEBP · Max 5 MB)
        </span>
        <div className="flex flex-wrap items-center gap-6">
          <input
            ref={fileInputRef}
            id="projectPhotos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleFileSelect}
            className="sr-only"
          />
          <label
            htmlFor="projectPhotos"
            className="rp-cta-link text-[#087FC0] hover:text-[#073B63] cursor-pointer"
          >
            <ImagePlus className="w-4 h-4" />
            Attach Pool Photos
          </label>

          {files.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#263A49]">
              {files.map((file, idx) => (
                <span key={`${file.name}-${idx}`} className="inline-flex items-center gap-1.5 py-1 border-b border-[#073B63]/20">
                  <span>{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="text-[#073B63]/70 hover:text-red-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
        {errors.photos && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.photos}</p>
        )}
      </div>

      {/* Status Messages (Strict No-Fake-Success Policy) */}
      {statusNotice && (
        <div
          role="status"
          className={`py-4 border-t border-b ${
            statusNotice.type === 'success'
              ? 'border-[#087FC0] text-[#073B63]'
              : statusNotice.type === 'routing-required'
              ? 'border-[#087FC0]/50 text-[#073B63]'
              : 'border-red-700/40 text-red-800'
          }`}
        >
          <p className="text-sm font-medium leading-relaxed">{statusNotice.message}</p>

          {statusNotice.type === 'routing-required' && (
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={copySummary}
                className="rp-cta-link text-[#087FC0] hover:text-[#073B63]"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Summary Copied' : 'Copy Enquiry Summary'}
              </button>

              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
              >
                Message on Instagram
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>

              <a
                href={BRAND_LINKS.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
              >
                Message on Threads
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>
            </div>
          )}
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
        <button
          type="submit"
          disabled={submitting}
          className="rp-cta-link text-[#073B63] hover:text-[#087FC0] text-base disabled:opacity-50"
        >
          {submitting ? 'Validating Enquiry...' : 'Submit Service Enquiry'}
          <ArrowRight className="w-4 h-4 rp-arrow" />
        </button>

        <span className="text-xs text-[#263A49]/70">
          CSRF &amp; automated spam protection active
        </span>
      </div>
    </form>
  );
};
