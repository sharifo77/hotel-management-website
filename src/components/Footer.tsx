/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Compass, Mail, Phone, MapPin, Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';

interface FooterProps {
  onOpenBookings: () => void;
  lang: 'en' | 'am';
}

export default function Footer({ onOpenBookings, lang }: FooterProps) {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const navigationLinks = [
    { id: 'home', label: UI_TRANSLATIONS[lang].home },
    { id: 'about', label: UI_TRANSLATIONS[lang].about },
    { id: 'rooms', label: UI_TRANSLATIONS[lang].rooms },
    { id: 'services', label: UI_TRANSLATIONS[lang].services },
    { id: 'dining-heritage', label: UI_TRANSLATIONS[lang].dining },
    { id: 'gallery', label: UI_TRANSLATIONS[lang].gallery },
    { id: 'contact', label: UI_TRANSLATIONS[lang].contact },
  ];

  const brandName = lang === 'en' ? 'MATAYA RESORT' : 'ማታያ ሪዞርት';
  const footerDescText = lang === 'en'
    ? 'Nestled amidst the beautiful stone terraces of Konso Zone, Mataya Resort merges timeless cultural grandeur with ultra-luxurious guest spaces, bespoke wellness sanctuaries, and award-winning dining.'
    : 'በውቧ የኮንሶ ዞን የድንጋይ እርከኖች መካከል የሚገኘው ማታያ ሪዞርት ዘመናትን የተሻገረ ባህላዊ ግርማን ከከፍተኛ ቅንጦት እና ምቹ ክፍሎች ጋር ያዋህዳል።';

  return (
    <footer className="bg-navy-950 text-white border-t border-gold-500/15 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
        {/* Column 1: Brand (4 grid span) */}
        <div className="lg:col-span-4 space-y-6">
          <button
            onClick={() => handleScrollTo('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="p-2 border border-gold-500/25 bg-navy-900 rounded shadow-md flex">
              <Compass className="w-5 h-5 text-gold-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <span className="font-serif block text-lg tracking-widest text-gold-200 group-hover:text-gold-400 duration-300">
                {brandName}
              </span>
              <span className="text-[8px] block uppercase tracking-[0.25em] text-white/50 -mt-1 font-sans">
                {UI_TRANSLATIONS[lang].brandSub}
              </span>
            </div>
          </button>

          <p className="text-xs text-white/60 leading-relaxed font-light max-w-sm">
            {footerDescText}
          </p>

          {/* Social icons */}
          <div className="flex gap-4 items-center pt-2">
            {[
              { icon: <Instagram className="w-4 h-4" />, href: 'https://instagram.com/matayaresort' },
              { icon: <Facebook className="w-4 h-4" />, href: 'https://facebook.com/matayaresort' },
              { icon: <Youtube className="w-4 h-4" />, href: 'https://youtube.com/matayaresort' },
              { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com/matayaresort' },
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border border-white/10 hover:border-gold-500 bg-white/5 hover:bg-gold-500/10 hover:scale-105 active:scale-95 duration-300 text-white/80 hover:text-gold-400 flex"
                aria-label="Social Link"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links (3 grid span) */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold-300 font-semibold border-l-2 border-gold-400 pl-3">
            {lang === 'en' ? 'Quick Navigation' : 'ፈጣን ማውጫ'}
          </h4>
          <ul className="space-y-3">
            {navigationLinks.map((lnk) => (
              <li key={lnk.id}>
                <button
                  onClick={() => handleScrollTo(lnk.id)}
                  className="text-xs text-white/70 hover:text-gold-400 transition-colors duration-300 flex items-center gap-1.5 cursor-pointer font-sans"
                >
                  <span className="text-[10px] text-gold-600">▪</span> {lnk.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact details (5 grid span) */}
        <div className="lg:col-span-5 space-y-6">
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold-300 font-semibold border-l-2 border-gold-400 pl-3">
            {lang === 'en' ? 'Contact Gateway' : 'እኛን ለማግኘት'}
          </h4>
          <div className="space-y-4">
            {/* Address */}
            <div className="flex gap-3 leading-relaxed items-start text-xs">
              <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
              <div className="text-white/75 font-serif">
                {UI_TRANSLATIONS[lang].locationValue}
              </div>
            </div>

            {/* Tel */}
            <div className="flex gap-3 items-center text-xs font-sans">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <div className="text-white/75">
                {UI_TRANSLATIONS[lang].phoneValue} ({UI_TRANSLATIONS[lang].telephonyLabel})
              </div>
            </div>

            {/* Mail */}
            <div className="flex gap-3 items-center text-xs font-sans">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <div className="text-white/75">
                {UI_TRANSLATIONS[lang].emailValue}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenBookings}
              className="px-5 py-2.5 rounded bg-transparent border border-gold-500 text-gold-300 hover:bg-gold-500 hover:text-navy-950 font-sans text-[10px] uppercase tracking-widest font-bold duration-300 cursor-pointer pointer-events-auto"
            >
              {UI_TRANSLATIONS[lang].reservationsHub}
            </button>
          </div>
        </div>
      </div>

      {/* Copy bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/45 tracking-widest uppercase">
        <div>
          © {new Date().getFullYear()} {UI_TRANSLATIONS[lang].allRights}
        </div>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:text-gold-400">{UI_TRANSLATIONS[lang].privacy}</a>
          <span>•</span>
          <a href="#terms" className="hover:text-gold-400">{UI_TRANSLATIONS[lang].terms}</a>
        </div>
      </div>
    </footer>
  );
}
