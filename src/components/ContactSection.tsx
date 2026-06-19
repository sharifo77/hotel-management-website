/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, RefreshCw } from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';

interface ContactSectionProps {
  lang: 'en' | 'am';
}

export default function ContactSection({ lang }: ContactSectionProps) {
  // Input fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Local state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    if (!fullName.trim() || fullName.trim().length < 3) {
      errs.fullName = UI_TRANSLATIONS[lang].nameValidation;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email)) {
      errs.email = UI_TRANSLATIONS[lang].emailValidation;
    }

    if (!phone.trim()) {
      errs.phone = UI_TRANSLATIONS[lang].phoneValidation;
    }

    if (!subject.trim()) {
      errs.subject = UI_TRANSLATIONS[lang].subjectValidation;
    }

    if (!message.trim() || message.trim().length < 10) {
      errs.message = UI_TRANSLATIONS[lang].messageValidation;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate mock API delivery delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form variables
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setErrors({});
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Info Side column (5 grid spans) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-gold-600 uppercase tracking-[0.3em] font-sans text-xs font-semibold block mb-2">
                {UI_TRANSLATIONS[lang].contactSub}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight mb-6">
                {UI_TRANSLATIONS[lang].contactTitleLine1} <br />
                <span className="italic font-light text-gold-700">{UI_TRANSLATIONS[lang].contactTitleLine2}</span>
              </h2>
              <p className="text-sm text-navy-900/60 font-light leading-relaxed mb-10">
                {UI_TRANSLATIONS[lang].contactDesc}
              </p>

              {/* Information listings */}
              <div className="space-y-6">
                {/* Physical address */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gold-100 rounded text-gold-700 shadow-sm shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-sans tracking-widest text-[#a88d63] font-bold block mb-0.5">
                      {UI_TRANSLATIONS[lang].locationLabel}
                    </span>
                    <p className="text-sm font-serif text-navy-900 font-bold">
                      {UI_TRANSLATIONS[lang].locationValue}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gold-100 rounded text-gold-700 shadow-sm shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-sans tracking-widest text-[#a88d63] font-bold block mb-0.5">
                      {UI_TRANSLATIONS[lang].telephonyLabel}
                    </span>
                    <p className="text-sm font-sans text-navy-900 font-bold">
                      {UI_TRANSLATIONS[lang].phoneValue}
                    </p>
                    <p className="text-xs text-navy-900/50">{UI_TRANSLATIONS[lang].phoneToll}</p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gold-100 rounded text-gold-700 shadow-sm shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-sans tracking-widest text-[#a88d63] font-bold block mb-0.5">
                      {UI_TRANSLATIONS[lang].emailLabel}
                    </span>
                    <p className="text-sm font-sans text-navy-900 font-bold">
                      {UI_TRANSLATIONS[lang].emailValue}
                    </p>
                    <p className="text-xs text-navy-900/50">{UI_TRANSLATIONS[lang].emailToll}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom mini-credit */}
            <div className="hidden lg:block border-t border-gold-500/10 pt-6 mt-12 text-[10px] text-navy-900/35 uppercase tracking-widest font-sans font-medium">
              {UI_TRANSLATIONS[lang].contactHours}
            </div>
          </div>

          {/* Form Side column (7 grid spans) */}
          <div className="lg:col-span-7">
            <div className="bg-gold-50/50 border border-gold-500/10 p-8 md:p-10 rounded-xl shadow-xl relative overflow-hidden min-h-[500px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                    noValidate
                  >
                    <h3 className="font-serif text-2xl text-navy-900 font-medium mb-2 border-b border-gold-500/10 pb-3">
                      {UI_TRANSLATIONS[lang].inquireTitle}
                    </h3>

                    <div className="space-y-4">
                      {/* Name input */}
                      <div className="space-y-1.5 relative">
                        <label className="text-xs font-semibold tracking-wider text-navy-900/60 uppercase">{UI_TRANSLATIONS[lang].fullNameLabel}</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Helena Rostova"
                          className={`w-full p-3 text-sm rounded bg-white border outline-none focus:ring-1 focus:ring-gold-500 transition-colors ${errors.fullName ? 'border-red-500 bg-red-50/10' : 'border-gold-500/15'}`}
                        />
                        {errors.fullName && <span className="text-[10px] text-red-500 block mt-1">{errors.fullName}</span>}
                      </div>

                      {/* Email and Phone elements split row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Email address */}
                        <div className="space-y-1.5 relative">
                          <label className="text-xs font-semibold tracking-wider text-navy-900/60 uppercase">{UI_TRANSLATIONS[lang].emailAddressLabel}</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="helena@rostova.com"
                            className={`w-full p-3 text-sm rounded bg-white border outline-none focus:ring-1 focus:ring-gold-500 transition-colors ${errors.email ? 'border-red-500 bg-red-50/10' : 'border-gold-500/15'}`}
                          />
                          {errors.email && <span className="text-[10px] text-red-500 block mt-1">{errors.email}</span>}
                        </div>

                        {/* Phone number */}
                        <div className="space-y-1.5 relative">
                          <label className="text-xs font-semibold tracking-wider text-navy-900/60 uppercase">{UI_TRANSLATIONS[lang].phoneLabel}</label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+251 911 500-1100"
                            className={`w-full p-3 text-sm rounded bg-white border outline-none focus:ring-1 focus:ring-gold-500 transition-colors ${errors.phone ? 'border-red-500 bg-red-50/10' : 'border-gold-500/15'}`}
                          />
                          {errors.phone && <span className="text-[10px] text-red-500 block mt-1">{errors.phone}</span>}
                        </div>
                      </div>

                      {/* Subject input */}
                      <div className="space-y-1.5 relative">
                        <label className="text-xs font-semibold tracking-wider text-navy-900/60 uppercase">{UI_TRANSLATIONS[lang].subjectLabel}</label>
                        <input
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="e.g. Booking Reservation Extensions, VIP Spa Request..."
                          className={`w-full p-3 text-sm rounded bg-white border outline-none focus:ring-1 focus:ring-gold-500 transition-colors ${errors.subject ? 'border-red-500 bg-red-50/10' : 'border-gold-500/15'}`}
                        />
                        {errors.subject && <span className="text-[10px] text-red-500 block mt-1">{errors.subject}</span>}
                      </div>

                      {/* Message input */}
                      <div className="space-y-1.5 relative">
                        <label className="text-xs font-semibold tracking-wider text-navy-900/60 uppercase">{UI_TRANSLATIONS[lang].messageLabel}</label>
                        <textarea
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={UI_TRANSLATIONS[lang].messagePlaceholder}
                          className={`w-full p-3 text-sm rounded bg-white border outline-none focus:ring-1 focus:ring-gold-500 transition-colors ${errors.message ? 'border-red-500 bg-red-50/10' : 'border-gold-500/15'}`}
                        />
                        {errors.message && <span className="text-[10px] text-red-500 block mt-1">{errors.message}</span>}
                      </div>
                    </div>

                    {/* Submit action */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-navy-900 hover:bg-navy-800 disabled:bg-navy-900/60 text-gold-400 font-sans text-xs uppercase tracking-widest font-extrabold py-3.5 rounded shadow-lg transition-all flex items-center justify-center gap-2 pointer-events-auto cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-gold-400" />
                            <span>{UI_TRANSLATIONS[lang].transmitting}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5 text-gold-500" />
                            <span>{UI_TRANSLATIONS[lang].sendInquiry}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="submitted-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-center space-y-4"
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                    <h3 className="font-serif text-2xl text-navy-900 font-bold">
                      {UI_TRANSLATIONS[lang].successTitle}
                    </h3>
                    <p className="text-xs md:text-sm text-navy-900/70 max-w-sm mx-auto leading-relaxed">
                      {UI_TRANSLATIONS[lang].successDesc}
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="px-5 py-2 border border-gold-500/25 hover:border-gold-500 bg-white hover:bg-gold-50 rounded text-navy-900 font-sans text-xs uppercase tracking-widest font-semibold duration-305 pointer-events-auto cursor-pointer"
                      >
                        {UI_TRANSLATIONS[lang].inquireAgain}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
