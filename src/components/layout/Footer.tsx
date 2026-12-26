'use client';

import React from 'react';
import { ArrowUpRight, ExternalLink, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { EXTERNAL_RESOURCES, REAL_LINKS, SERVICES, SITE_INFO, SOCIAL_LINKS } from '../../data/siteData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const nav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0F2E28] text-white overflow-hidden">
      <div className="h-[3px] w-full logo-accent-bar" aria-hidden="true" />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-12">
        {/* Top Brand Row */}
        <div className="pb-14 border-b border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            {/* Real logo cleanly showcased on a crisp white brand plate */}
            <a
              href="/"
              onClick={nav('/')}
              className="inline-flex bg-white rounded-xl px-5 py-3 shadow-sm focus-light"
              aria-label="Ability Care Services home"
            >
              <img
                src={SITE_INFO.logo}
                alt="Ability Care Services — Finding the ability in disability"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="text-[15px] leading-relaxed text-white/78">
              Medicare-certified home health, personal home care, and AHA BLS CPR training serving Hernando, Lake, Sumter, and Citrus counties from Clermont, Florida.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/enrollment"
              onClick={nav('/enrollment')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D9910E] text-[#102026] text-[14px] font-bold hover:bg-[#F5B841] transition-colors focus-light min-h-[46px]"
            >
              <span>Set an Appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 text-white text-[14px] font-semibold hover:bg-white/10 transition-colors focus-light min-h-[46px] font-mono"
            >
              <Phone className="w-4 h-4 text-[#F5B841]" />
              <span>{SITE_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Sitemap Columns */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/12">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[13px] font-semibold text-[#F5B841]">Agency</h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Mission Statement', path: '/mission' },
                { label: 'Enrollment', path: '/enrollment' },
                { label: 'CPR Info', path: '/cpr-information' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Resources', path: '/resources' },
                { label: 'Client Stories', path: '/testimonials' },
                { label: 'Careers', path: '/careers' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a href={link.path} onClick={nav(link.path)} className="hover:text-white transition-colors focus-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[13px] font-semibold text-[#F5B841]">Care Services</h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={nav(`/services/${service.slug}`)}
                    className="hover:text-white transition-colors focus-light"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[13px] font-semibold text-[#F5B841]">Resources &amp; Portals</h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li>
                <a href={REAL_LINKS.cprCalendar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-light">
                  <span>CPR Course Calendar</span>
                  <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                </a>
              </li>
              <li>
                <a href={REAL_LINKS.ceuChoice} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-light">
                  <span>CEU Choice</span>
                  <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                </a>
              </li>
              <li>
                <a href={REAL_LINKS.weeklyForm} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-light">
                  <span>Employee Weekly Form</span>
                  <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                </a>
              </li>
              {EXTERNAL_RESOURCES.slice(0, 3).map((res) => (
                <li key={res.url}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-light"
                  >
                    <span>{res.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[13px] font-semibold text-[#F5B841]">Contact Information</h3>
            <div className="space-y-3 text-[14px] text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A9C4BD] mt-0.5 shrink-0" />
                <div>
                  <p>{SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}</p>
                  <a
                    href={SITE_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-[#F5B841] hover:underline inline-flex items-center gap-1 mt-0.5 focus-light"
                  >
                    <span>View Map & Directions</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#A9C4BD] mt-0.5 shrink-0" />
                <div className="font-mono text-[13px] space-y-0.5">
                  <p>Main: <a href={SITE_INFO.phoneHref} className="hover:text-white focus-light">{SITE_INFO.phone}</a></p>
                  <p>After Hours: <a href={SITE_INFO.afterHoursHref} className="hover:text-white focus-light">{SITE_INFO.afterHoursPhone}</a></p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#A9C4BD] mt-0.5 shrink-0" />
                <a href={SITE_INFO.emailHref} className="hover:text-white break-all focus-light">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#A9C4BD] mt-0.5 shrink-0" />
                <p>
                  {SITE_INFO.hoursWeekday} · {SITE_INFO.hoursWeekend}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Social Links & Licensure */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px] text-white/65">
          <p>© {new Date().getFullYear()} {SITE_INFO.name} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#F5B841] font-semibold transition-colors focus-light"
              >
                <span>{soc.label}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            ))}
          </div>
          <p className="font-mono text-[12px] flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{SITE_INFO.licenseAhca}</span>
            <span aria-hidden="true">·</span>
            <span>{SITE_INFO.medicareCcn}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}