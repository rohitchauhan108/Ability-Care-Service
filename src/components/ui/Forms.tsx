'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, HeartHandshake, Mail, Phone, User, type LucideIcon } from 'lucide-react';
import { CPR_CLASSES_ENABLED, SERVICES, SITE_INFO } from '../../data/siteData';
import { EDITORIAL_EASE } from './SectionEffects';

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
  /** Shows the form as a letter coming out of an envelope. Use on a dark background. */
  envelope?: boolean;
}

const LABEL = 'block text-[16px] font-semibold text-[#102026] mb-1.5';

function FieldIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <Icon
      aria-hidden="true"
      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2A6E61]"
    />
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="text-[16px] font-medium text-[#C81E2B] mt-1.5">
      {text}
    </p>
  );
}

export function InquiryForm({ variant = 'contact', defaultService = '', envelope = false }: InquiryFormProps) {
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
        <h3 className="text-title-medium font-bold tracking-[-0.02em] text-[#102026]">
          Thank you, {values.name.split(' ')[0]}.
        </h3>
        <p className="text-[16px] text-[#43565B] leading-relaxed">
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
          className="text-[16px] font-semibold text-[#1D4E45] hover:underline cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const fieldClass = (error?: string) =>
    `w-full rounded-[14px] border-2 px-4 py-3.5 text-[16px] text-[#102026] placeholder:text-[#5C726D] outline-none transition-colors focus:bg-white focus:border-[#17433B] focus:ring-4 focus:ring-[#F5B841]/40 ${
      error ? 'border-[#C81E2B] bg-[#FDF3F3]' : 'border-[#CBDCD7] bg-[#F4F9F7] hover:border-[#8FB3A9]'
    }`;
  const describedBy = (field: keyof FormValues) => (errors[field] ? `${variant}-${field}-error` : undefined);

  const fields = (
    <>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${variant}-name`} className={LABEL}>
            Full name
          </label>
          <div className="relative">
            <FieldIcon icon={User} />
            <input
              id={`${variant}-name`}
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              placeholder="Your full name"
              className={`${fieldClass(errors.name)} pl-12`}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy('name')}
            />
          </div>
          <FieldError id={`${variant}-name-error`} text={errors.name} />
        </div>

        <div>
          <label htmlFor={`${variant}-phone`} className={LABEL}>
            Phone number
          </label>
          <div className="relative">
            <FieldIcon icon={Phone} />
            <input
              id={`${variant}-phone`}
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
              placeholder="(352) 555-0142"
              className={`${fieldClass(errors.phone)} pl-12`}
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy('phone')}
            />
          </div>
          <FieldError id={`${variant}-phone-error`} text={errors.phone} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${variant}-email`} className={LABEL}>
            Email address
          </label>
          <div className="relative">
            <FieldIcon icon={Mail} />
            <input
              id={`${variant}-email`}
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              placeholder="you@example.com"
              className={`${fieldClass(errors.email)} pl-12`}
              aria-invalid={!!errors.email}
              aria-describedby={describedBy('email')}
            />
          </div>
          <FieldError id={`${variant}-email-error`} text={errors.email} />
        </div>

        <div>
          <label htmlFor={`${variant}-service`} className={LABEL}>
            Service or inquiry type
          </label>
          <div className="relative">
            <FieldIcon icon={HeartHandshake} />
            <select
              id={`${variant}-service`}
              value={values.service}
              onChange={(e) => setValues({ ...values, service: e.target.value })}
              className={`${fieldClass()} pl-12 pr-12 appearance-none cursor-pointer`}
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
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#17433B]"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor={`${variant}-message`} className={LABEL}>
          {variant === 'referral' ? 'Care notes & preferred callback window' : 'How can we help?'}
        </label>
        <textarea
          id={`${variant}-message`}
          rows={4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Please avoid including private medical record numbers. Share the care needed and best time to reach you."
          className={`${fieldClass(errors.message)} block resize-none`}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message')}
        />
        <FieldError id={`${variant}-message-error`} text={errors.message} />
      </div>
    </>
  );

  const submit = (
    <button
      type="submit"
      className="group inline-flex items-center justify-center gap-2.5 px-8 min-h-[54px] rounded-[14px] bg-[#17433B] text-white text-[16px] font-semibold hover:bg-[#0D2924] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0D2924]"
    >
      <span>
        {variant === 'enrollment'
          ? 'Request Consultation'
          : variant === 'referral'
          ? 'Submit Referral Inquiry'
          : 'Send Message'}
      </span>
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </button>
  );

  if (envelope) {
    return (
      <form onSubmit={handleSubmit} noValidate className="relative">
        {/* Inside of the envelope, behind the letter */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[300px] rounded-[24px] bg-[#C98508]" />
        <motion.div
          initial={{ y: 110 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="relative mx-3 sm:mx-8 rounded-t-[20px] bg-white px-5 sm:px-9 pt-8 sm:pt-10 pb-[124px] space-y-5"
        >
          {fields}
        </motion.div>
        {/* Front of the envelope, holding the send button */}
        <div className="relative -mt-[96px] h-[228px] flex items-end justify-center pb-9">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full rounded-b-[24px]"
          >
            <path d="M0 0 50 42 100 0V100H0Z" fill="#F5B841" />
            <path d="M0 100 44 37 50 42 56 37 100 100Z" fill="#E9A823" />
          </svg>
          <div className="relative">{submit}</div>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {fields}
      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {submit}
        <p className="text-[16px] text-[#5F7378]">Mon–Fri office hours · 9:00 AM – 5:00 PM</p>
      </div>
    </form>
  );
}
