'use client';

import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { CPR_CLASSES_ENABLED, SERVICES, SITE_INFO } from '../../data/siteData';

export interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface InquiryFormProps {
  variant?: 'contact' | 'enrollment' | 'referral';
  defaultService?: string;
}

export function InquiryForm({ variant = 'contact', defaultService = '' }: InquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    service: defaultService || 'General Care Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) next.name = 'Please enter your full name.';
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.phone.trim() || values.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a 10-digit phone number.';
    }
    if (!values.message.trim()) {
      next.message =
        variant === 'referral'
          ? 'Please include brief care needs or preferred contact times.'
          : 'Please tell us how our team can help.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-[#F2F6F5] border border-[#D3DFDC] rounded-xl p-8 space-y-4"
      >
        <div className="w-11 h-11 rounded-lg bg-[#1D4E45] text-white flex items-center justify-center">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="text-[24px] font-bold tracking-[-0.02em] text-[#102026]">
          Thank you, {values.name.split(' ')[0]}.
        </h3>
        <p className="text-[15px] text-[#43565B] leading-relaxed">
          Your inquiry about <span className="font-semibold text-[#102026]">{values.service}</span> is ready. For immediate scheduling, please call our Clermont office at{' '}
          <a href={SITE_INFO.phoneHref} className="font-semibold text-[#1D4E45] underline font-mono">
            {SITE_INFO.phone}
          </a>{' '}
          or email{' '}
          <a href={SITE_INFO.emailHref} className="font-semibold text-[#1D4E45] underline break-all">
            {SITE_INFO.email}
          </a>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setValues({ name: '', email: '', phone: '', service: 'General Care Inquiry', message: '' });
          }}
          className="text-[14px] font-semibold text-[#1D4E45] hover:underline cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-[#C9D8D4] bg-white px-4 py-3 text-[15px] text-[#102026] placeholder:text-[#788C91] focus:border-[#1D4E45] focus:ring-2 focus:ring-[#1D4E45]/15 outline-none transition-all';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${variant}-name`} className="block text-[13px] font-semibold text-[#102026] mb-1.5">
            Full name
          </label>
          <input
            id={`${variant}-name`}
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder="Your full name"
            className={inputClass}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="text-[12px] font-medium text-[#C81E2B] mt-1.5">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`${variant}-phone`} className="block text-[13px] font-semibold text-[#102026] mb-1.5">
            Phone number
          </label>
          <input
            id={`${variant}-phone`}
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="(352) 555-0142"
            className={`${inputClass} font-mono text-[14px]`}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="text-[12px] font-medium text-[#C81E2B] mt-1.5">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${variant}-email`} className="block text-[13px] font-semibold text-[#102026] mb-1.5">
            Email address
          </label>
          <input
            id={`${variant}-email`}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@example.com"
            className={inputClass}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="text-[12px] font-medium text-[#C81E2B] mt-1.5">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`${variant}-service`} className="block text-[13px] font-semibold text-[#102026] mb-1.5">
            Service or inquiry type
          </label>
          <select
            id={`${variant}-service`}
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="General Care Inquiry">General Care Inquiry</option>
            <option value="Physician / Client Referral">Physician / Client Referral</option>
            {CPR_CLASSES_ENABLED && <option value="AHA CPR / BLS Classes">AHA CPR / BLS Classes</option>}
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${variant}-message`} className="block text-[13px] font-semibold text-[#102026] mb-1.5">
          {variant === 'referral' ? 'Care notes & preferred callback window' : 'How can we help?'}
        </label>
        <textarea
          id={`${variant}-message`}
          rows={4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Please avoid including private medical record numbers. Share the care needed and best time to reach you."
          className={`${inputClass} resize-none`}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="text-[12px] font-medium text-[#C81E2B] mt-1.5">{errors.message}</p>}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#1D4E45] text-white text-[14px] font-semibold hover:bg-[#0F2E28] transition-colors cursor-pointer min-h-[48px]"
        >
          <span>
            {variant === 'enrollment'
              ? 'Request Consultation'
              : variant === 'referral'
              ? 'Submit Referral Inquiry'
              : 'Send Message'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[12px] text-[#5F7378]">
          Mon–Fri office hours · 9:00 AM – 5:00 PM
        </p>
      </div>
    </form>
  );
}