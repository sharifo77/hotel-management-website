/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { LOCALIZED_GALLERY_DATA, UI_TRANSLATIONS } from '../data/translations';

interface GallerySectionProps {
  lang: 'en' | 'am';
}

export default function GallerySection({ lang }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'room' | 'wellness' | 'dining' | 'lobby'>('all');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Grouped menu categories
  const categories: { id: typeof selectedCategory; label: string }[] = [
    { id: 'all', label: UI_TRANSLATIONS[lang].allCategories },
    { id: 'room', label: UI_TRANSLATIONS[lang].visualRoom },
    { id: 'dining', label: UI_TRANSLATIONS[lang].visualDining },
    { id: 'wellness', label: UI_TRANSLATIONS[lang].visualWellness },
    { id: 'lobby', label: UI_TRANSLATIONS[lang].visualLobby },
  ];

  const gallerySource = LOCALIZED_GALLERY_DATA[lang];

  const filteredItems = selectedCategory === 'all'
    ? gallerySource
    : gallerySource.filter(item => item.category === selectedCategory);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, filteredItems]);

  const handleNextPhoto = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prevIndex) => 
      prevIndex === null ? null : (prevIndex + 1) % filteredItems.length
    );
  };

  const handlePrevPhoto = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prevIndex) => 
      prevIndex === null ? null : (prevIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'room': return UI_TRANSLATIONS[lang].visualRoom;
      case 'dining': return UI_TRANSLATIONS[lang].visualDining;
      case 'wellness': return UI_TRANSLATIONS[lang].visualWellness;
      case 'lobby': return UI_TRANSLATIONS[lang].visualLobby;
      default: return cat;
    }
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-gold-50/30 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-600 uppercase tracking-[0.3em] font-sans text-xs font-semibold block mb-2">
            {UI_TRANSLATIONS[lang].gallerySub}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight mb-4">
            {UI_TRANSLATIONS[lang].galleryTitle}
          </h2>
          <p className="text-sm text-navy-900/60 font-light leading-relaxed">
            {UI_TRANSLATIONS[lang].galleryDesc}
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 border-b border-gold-500/10 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setActivePhotoIndex(null); // Reset index mapping
              }}
              className={`px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 pointer-events-auto cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gold-500 text-navy-900 shadow-md shadow-gold-500/15'
                  : 'text-navy-900/70 hover:text-navy-900 hover:bg-gold-100 hover:text-gold-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setActivePhotoIndex(idx)}
                className="group relative h-72 rounded-xl overflow-hidden shadow-md hover:shadow-xl cursor-zoom-in border border-gold-500/5 select-none pointer-events-auto"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Overlay with Title */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="p-2 border border-gold-500/40 bg-navy-950/80 backdrop-blur-md rounded text-white self-center mb-4 transition-transform translate-y-3 group-hover:translate-y-0 duration-300">
                    <Maximize2 className="w-4 h-4 text-gold-400" />
                  </div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-gold-300 font-bold mb-1">
                    {getCategoryLabel(item.category)}
                  </span>
                  <h4 className="font-serif text-base text-white font-medium leading-snug">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Interactive Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy-950/98 backdrop-blur-md flex flex-col justify-between p-6 select-none"
          >
            {/* Header / Actions */}
            <div className="flex items-center justify-between text-white max-w-7xl mx-auto w-full pt-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gold-400 font-sans font-bold">
                  {UI_TRANSLATIONS[lang].artGallery}
                </span>
                <span className="mx-2 text-white/30">•</span>
                <span className="text-xs text-white/60 font-mono">
                  {activePhotoIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="p-2 border border-white/10 hover:border-gold-400 rounded bg-white/5 hover:bg-white/15 text-white hover:text-gold-400 transition-all duration-300 cursor-pointer pointer-events-auto"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Immersive Photo Core Frame */}
            <div className="relative flex-1 flex items-center justify-center max-w-6xl mx-auto w-full my-6">
              {/* Previous Photo Button */}
              <button
                onClick={handlePrevPhoto}
                className="absolute left-0 z-10 p-3 border border-white/15 hover:border-gold-400 bg-navy-950/40 hover:bg-navy-950/80 text-white rounded-full hover:scale-105 active:scale-95 duration-300 cursor-pointer pointer-events-auto"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Central Dynamic Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhotoIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="relative max-h-[70vh] md:max-h-[80vh] w-auto h-auto rounded-lg overflow-hidden border border-white/5 shadow-2xl"
                >
                  <img
                    src={filteredItems[activePhotoIndex].image}
                    alt={filteredItems[activePhotoIndex].title}
                    className="max-h-[70vh] md:max-h-[80vh] w-full object-contain pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Next Photo Button */}
              <button
                onClick={handleNextPhoto}
                className="absolute right-0 z-10 p-3 border border-white/15 hover:border-gold-400 bg-navy-950/40 hover:bg-navy-950/80 text-white rounded-full hover:scale-105 active:scale-95 duration-300 cursor-pointer pointer-events-auto"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Footer / Caption */}
            <div className="text-center text-white pb-6 max-w-2xl mx-auto">
              <h3 className="font-serif text-lg md:text-xl text-gold-300 mb-1">
                {filteredItems[activePhotoIndex].title}
              </h3>
              <p className="text-xs uppercase tracking-widest text-white/50 font-sans font-medium">
                {UI_TRANSLATIONS[lang].categoryLabel}: {getCategoryLabel(filteredItems[activePhotoIndex].category)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
