/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, ShieldCheck, HeartHandshake, Quote } from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import managerImg from '../assets/images/hotel_manager_1781772777599.jpg';

interface AboutUsProps {
  lang: 'en' | 'am';
}

export default function AboutUs({ lang }: AboutUsProps) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const bannerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.0, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-gold-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Visual Side */}
          <motion.div variants={bannerVariants} className="lg:col-span-5 relative">
            <div className="absolute inset-0 border-2 border-gold-400 translate-x-4 translate-y-4 rounded-lg pointer-events-none z-0" />
            <div className="relative z-10 overflow-hidden rounded-lg shadow-2xl h-[450px] md:h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80"
                alt="Mataya Resort Lobby and Sculptures"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-navy-900/95 backdrop-blur-md p-6 rounded border border-gold-500/20 text-white shadow-xl">
                <div className="flex gap-1.5 mb-1 text-gold-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-gold-300 font-sans mb-1 font-semibold">
                  {UI_TRANSLATIONS[lang].established}
                </div>
                <div className="font-serif text-lg text-white">
                  {UI_TRANSLATIONS[lang].legacyHospitality}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text/Editorial Editorial Side */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div variants={itemVariants} className="mb-4">
              <span className="text-gold-600 uppercase tracking-[0.3em] font-sans text-xs font-semibold block mb-2">
                {UI_TRANSLATIONS[lang].aboutSub}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight">
                {UI_TRANSLATIONS[lang].aboutTitleLine1} <br />
                <span className="italic font-light text-gold-700">{UI_TRANSLATIONS[lang].aboutTitleLine2}</span>
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-navy-900/75 leading-relaxed text-sm md:text-base font-light mb-6">
              {UI_TRANSLATIONS[lang].aboutDesc1}
            </motion.p>

            <motion.p variants={itemVariants} className="text-navy-900/75 leading-relaxed text-sm md:text-base font-light mb-8">
              {UI_TRANSLATIONS[lang].aboutDesc2}
            </motion.p>

            {/* Mission / Values bullet matrix */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gold-500/25">
              <div className="flex gap-4 items-start">
                <div className="p-2 bg-gold-100 rounded text-gold-700 shadow-sm">
                  <HeartHandshake className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-navy-900 font-bold mb-1">{UI_TRANSLATIONS[lang].ourMission}</h4>
                  <p className="text-xs text-navy-900/70 leading-relaxed font-light">
                    {UI_TRANSLATIONS[lang].missionDesc}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2 bg-gold-100 rounded text-gold-700 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-navy-900 font-bold mb-1">{UI_TRANSLATIONS[lang].ourCommitment}</h4>
                  <p className="text-xs text-navy-900/70 leading-relaxed font-light">
                    {UI_TRANSLATIONS[lang].commitmentDesc}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* General Manager Spotlight (Spotlight Section for General Commander Sharfo Shakayto) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-28 pt-20 border-t border-gold-500/20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-8 md:p-14 border border-gold-500/10 shadow-xl relative overflow-hidden">
            {/* Ambient background decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-900/5 rounded-full blur-3xl pointer-events-none" />

            {/* Left Column: Manager Image Chamber */}
            <div className="lg:col-span-4 flex justify-center relative">
              <div className="absolute inset-0 border-2 border-gold-400 translate-x-3 translate-y-3 rounded-2xl pointer-events-none z-0" />
              <div className="relative z-10 w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden shadow-lg border border-gold-500/15">
                <img
                  src={managerImg}
                  alt="General Commander Sharfo Shakayto - General Manager"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right Column: Manager Message & Quote */}
            <div className="lg:col-span-8 space-y-6 relative z-10">
              <div className="flex flex-col gap-1 text-left">
                <span className="text-gold-600 uppercase tracking-[0.25em] font-sans text-xs font-bold block">
                  {UI_TRANSLATIONS[lang].managerTitle}
                </span>
                <p className="text-xs text-navy-900/50 font-medium">
                  {UI_TRANSLATIONS[lang].managerDesc}
                </p>
              </div>

              {/* Quote block */}
              <div className="relative">
                <Quote className="w-10 h-10 text-gold-500/25 absolute -top-5 -left-4 pointer-events-none" />
                <blockquote className="font-serif text-lg md:text-xl lg:text-2xl text-navy-900 leading-relaxed pl-6 italic text-left">
                  {UI_TRANSLATIONS[lang].managerQuote}
                </blockquote>
              </div>

              <div className="pt-4 border-t border-gold-500/10 flex items-center gap-4 justify-start">
                <div className="w-12 h-[1px] bg-gold-500" />
                <div className="text-left">
                  <h4 className="font-serif text-lg text-navy-900 font-bold leading-none">
                    General Commander Sharfo Shakayto
                  </h4>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold-700 font-semibold block mt-1.5">
                    {lang === 'en' ? 'GENERAL RESORT MANAGER' : 'የሪዞርቱ ሥራ አስኪያጅ'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
