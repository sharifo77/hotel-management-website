/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { LOCALIZED_SERVICES_DATA, UI_TRANSLATIONS } from '../data/translations';

interface ServicesSectionProps {
  lang: 'en' | 'am';
}

export default function ServicesSection({ lang }: ServicesSectionProps) {
  // Simple helper to resolve icons from lucide-react dynamically
  const renderIcon = (name: string) => {
    const IconComponent = (Icons as any)[name];
    if (IconComponent) {
      return <IconComponent className="w-7 h-7 text-gold-500 group-hover:scale-110 transition-transform duration-300" />;
    }
    return <Icons.HelpCircle className="w-7 h-7 text-gold-500" />;
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const servicesSource = LOCALIZED_SERVICES_DATA[lang];

  return (
    <section id="services" className="py-24 md:py-32 bg-navy-900 text-white overflow-hidden relative">
      {/* Visual background atmospheric lights */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-gold-400 uppercase tracking-[0.3em] font-sans text-xs font-semibold block mb-2 animate-pulse">
            {UI_TRANSLATIONS[lang].servicesSub}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-gold-50 tracking-tight leading-tight mb-4">
            {UI_TRANSLATIONS[lang].servicesTitle}
          </h2>
          <p className="text-sm text-white/50 font-light leading-relaxed">
            {UI_TRANSLATIONS[lang].servicesDesc}
          </p>
        </div>

        {/* Services Matrix */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesSource.map((srv) => (
            <motion.div
              variants={itemVariants}
              key={srv.id}
              className="group bg-navy-950/60 hover:bg-navy-950/90 border border-gold-500/10 hover:border-gold-500/35 p-8 rounded-xl transition-all duration-300 shadow-xl"
            >
              <div className="mb-6 flex">
                <div className="p-4 bg-navy-900 border border-gold-500/10 group-hover:border-gold-500/30 rounded-lg shadow-inner group-hover:bg-gold-500/5 transition-colors duration-300">
                  {renderIcon(srv.iconName)}
                </div>
              </div>

              <h3 className="font-serif text-xl text-gold-200 mb-3 group-hover:text-gold-400 transition-colors duration-300">
                {srv.name}
              </h3>

              <p className="text-xs md:text-sm text-white/60 font-light leading-relaxed">
                {srv.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
