/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Wind, 
  Sun, 
  Compass, 
  Utensils, 
  Clock,
  Music,
  X,
  Radio
} from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import luxuryResortBg from '../assets/images/mataya_luxury_resort_1781772216590.jpg';

interface HeroProps {
  onBookNow: () => void;
  lang: 'en' | 'am';
}

export default function Hero({ onBookNow, lang }: HeroProps) {
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [showMusicPlayer, setShowMusicPlayer] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<any[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);
  const [localTime, setLocalTime] = useState('');

  // Live timer for authentic local time experience in Ethiopia (GMT+3)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Addis_Ababa',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setLocalTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Web Audio Wind & Meditation Drone Sound Synthesis
  const toggleAmbientSound = () => {
    if (isSoundOn) {
      // Fade out and stop sound
      if (gainNodeRef.current && audioContextRef.current) {
        gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, audioContextRef.current.currentTime);
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 1.2);
        setTimeout(() => {
          oscillatorsRef.current.forEach(osc => {
            try { osc.stop(); } catch(e) {}
          });
          oscillatorsRef.current = [];
          setIsSoundOn(false);
          setShowMusicPlayer(false);
        }, 1200);
      }
    } else {
      try {
        // Initialize Audio
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioContextRef.current = ctx;

        // Master Gain Node for soft volume
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;

        // Custom synthesizer configuration for deep meditative drone
        const frequencies = [110, 165, 220, 275]; // Custom harmonic frequencies in A (110Hz root)
        
        frequencies.forEach((freq, index) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          
          osc.type = index % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          
          // Micro-modulation for realistic breeze wind drone effect
          oscGain.gain.setValueAtTime(0.015 / frequencies.length, ctx.currentTime);
          
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start();
          oscillatorsRef.current.push(osc);

          // Gently modulate individual gain for soft wave-like swells
          const animateSwelling = () => {
            if (!gainNodeRef.current) return;
            const delay = Math.random() * 4000 + 3000;
            const targetVolume = (Math.random() * 0.02 + 0.005) / frequencies.length;
            
            try {
              oscGain.gain.setValueAtTime(oscGain.gain.value, ctx.currentTime);
              oscGain.gain.linearRampToValueAtTime(targetVolume, ctx.currentTime + delay / 1000);
            } catch (e) {}

            setTimeout(animateSwelling, delay);
          };
          animateSwelling();
        });

        // Add soft soothing wind chime sounds at higher registers periodically
        const playChime = () => {
          if (!gainNodeRef.current || ctx.state === 'closed') return;
          const randomFreqs = [587.33, 659.25, 783.99, 880.00, 987.77, 1174.66]; // Pentatonic scale (peaceful)
          const randomPitch = randomFreqs[Math.floor(Math.random() * randomFreqs.length)];
          
          const chimeOsc = ctx.createOscillator();
          const chimeGain = ctx.createGain();
          
          chimeOsc.type = 'sine';
          chimeOsc.frequency.setValueAtTime(randomPitch, ctx.currentTime);
          
          chimeGain.gain.setValueAtTime(0.01, ctx.currentTime);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + Math.random() * 4 + 2);
          
          chimeOsc.connect(chimeGain);
          chimeGain.connect(masterGain);
          chimeOsc.start();
          
          setTimeout(() => {
            try { chimeOsc.stop(); } catch (e) {}
          }, 6000);

          setTimeout(playChime, Math.random() * 6000 + 4000);
        };
        playChime();

        // Safe fade-in of the comprehensive master soundscape
        masterGain.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 1.5);
        setIsSoundOn(true);
        setShowMusicPlayer(true); // Automatically open song window for immersive traditional music!
      } catch (err) {
        console.error('Failed to craft Web Audio experience: ', err);
        // Fallback to still showing player even if browser blocks standard web audio auto-initialization
        setIsSoundOn(true);
        setShowMusicPlayer(true);
      }
    }
  };

  // Clean elements on unmount
  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop(); } catch(e) {}
      });
    };
  }, []);

  const handleScrollToRooms = () => {
    const element = document.getElementById('rooms');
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

  const featureCards = [
    {
      icon: <Compass className="w-5 h-5 text-gold-400" />,
      title: lang === 'en' ? 'HISTORIC TERRACES' : 'የድንጋይ እርከኖች',
      desc: lang === 'en' ? 'In alignment with UNESCO Heritage conservation limits.' : 'ከተባበሩት መንግስታት ዩኔስኮ ታሪካዊ ጥበቃ ጋር የተጣጣመ።',
    },
    {
      icon: <Utensils className="w-5 h-5 text-emerald-400" />,
      title: lang === 'en' ? 'SHIFARA GASTRONOMY' : 'የሽፋራ ሞሪንጋ ማዕድ',
      desc: lang === 'en' ? '100% organic local crops cooked with ancient recipes.' : '100% ተፈጥሯዊ የሞሪንጋ ምግብና የቼካ ባህላዊ መጠጦች።',
    },
    {
      icon: <Wind className="w-5 h-5 text-sky-400" />,
      title: lang === 'en' ? 'BIOCLIMATIC SUITES' : 'ንጹህ የተራራ አየር',
      desc: lang === 'en' ? 'Naturally vented luxury chambers, zero carbon footprint.' : 'በእርከኖቹ ንፋስና በአረንጓዴ ስነ-ምህዳር የተገነቡ ቅንጡ አዳራሾች።',
    }
  ];

  return (
    <section id="home" className="relative w-full h-screen flex flex-col justify-between overflow-hidden bg-navy-950 pb-8 pt-20">
      {/* Background Image with Zoom Motion */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 2.8, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      >
        <img
          src={luxuryResortBg}
          alt="Mataya Luxury Resort and Konso Landscape"
          className="w-full h-full object-cover select-none filter brightness-95"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Decorative Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/85 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-navy-950/75 z-0 pointer-events-none" />

      {/* Dynamic Background Glowing Lightblobs for Visual Luxury */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none select-none z-0 animate-pulse duration-10000" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none select-none z-0 animate-pulse duration-7000" />

      {/* Hero Header Line (Live Weather, Time, and Ambient Audio triggers) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap gap-4 items-center justify-between pointer-events-auto">
        {/* Dynamic Status Badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center gap-4 bg-navy-950/70 backdrop-blur-md border border-gold-500/20 px-4 py-2 rounded-xl text-white/90 text-xs shadow-xl"
        >
          <div className="flex items-center gap-2 text-gold-400">
            <Sun className="w-4 h-4 animate-spin-slow text-amber-500" />
            <span className="font-extrabold uppercase tracking-widest font-sans">Konso: 24°C</span>
          </div>
          <div className="w-[1px] h-3 bg-gold-500/30" />
          <div className="flex items-center gap-1.5 font-mono text-white/70">
            <Clock className="w-3.5 h-3.5 text-gold-500" />
            <span>{localTime || '00:00:00 AM'} (EAT)</span>
          </div>
        </motion.div>

        {/* Ambient Sound Soundscape Immersive Controller (Interactive highlight!) */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          onClick={toggleAmbientSound}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border text-xs font-sans font-bold uppercase tracking-wider cursor-pointer duration-300 backdrop-blur-md shadow-lg ${
            isSoundOn 
              ? 'bg-gold-500 border-gold-400 text-navy-950 animate-pulse scale-102 font-extrabold' 
              : 'bg-navy-950/60 border-white/10 text-white/80 hover:text-white hover:border-gold-500/50'
          }`}
          title="Toggle peaceful highlands breeze sound drone and authentic folk music"
        >
          {isSoundOn ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-navy-950" />
              <span>{lang === 'en' ? 'Hearing Highlands Breeze' : 'የደጋው ነፋስ ይሰማል'}</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-gold-500" />
              <span>{lang === 'en' ? 'Hear The Highlands' : 'የኮንሶ ደጋን ስማ'}</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Primary Hero Centerpiece (Grid Layout to show Music Player elegantly on the right) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Text and CTA Chamber */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Elite hospitality small upper banner with stagger */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 border border-gold-500/25 bg-navy-900/60 backdrop-blur-md px-5 py-2 rounded-full shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] font-sans font-extrabold text-gold-200">
              {UI_TRANSLATIONS[lang].pinnacle}
            </span>
          </motion.div>

          {/* Breathtaking luxury title */}
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1.2, ease: 'easeOut' }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-[1.05] text-gold-50"
          >
            {UI_TRANSLATIONS[lang].experienceLuxury} <br />
            <span className="italic font-light gold-gradient-text drop-shadow-md">{UI_TRANSLATIONS[lang].andComfort}</span>
          </motion.h1>

          {/* Elegant summary text with micro spacer */}
          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.0 }}
            className="font-sans text-sm md:text-base text-white/85 max-w-xl font-light tracking-wide leading-relaxed"
          >
            {UI_TRANSLATIONS[lang].heroSub}
          </motion.p>

          {/* Calls to action */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto pt-4"
          >
            <button
              onClick={onBookNow}
              className="w-full sm:w-auto bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 active:scale-95 text-navy-950 px-9 py-4 rounded-xl font-sans font-extrabold tracking-widest uppercase text-xs transition-all duration-300 shadow-xl shadow-gold-500/15 hover:shadow-gold-500/30 cursor-pointer border border-gold-400/30"
            >
              {UI_TRANSLATIONS[lang].bookSanctuary}
            </button>
            
            <button
              onClick={handleScrollToRooms}
              className="w-full sm:w-auto border border-white/20 hover:border-gold-500 bg-white/5 hover:bg-white/12 active:scale-95 text-white hover:text-gold-300 px-9 py-4 rounded-xl font-sans font-bold tracking-widest uppercase text-xs transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              {UI_TRANSLATIONS[lang].exploreRooms}
            </button>
          </motion.div>
        </div>

        {/* Right Side: Floating High-End Traditional Music Player Widget */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
          <AnimatePresence>
            {showMusicPlayer && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="w-full max-w-[420px] bg-navy-950/85 backdrop-blur-xl border border-gold-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
              >
                {/* Visual glow decoration inside player */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                {/* Close Button / Minimize */}
                <button 
                  onClick={() => setShowMusicPlayer(false)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white cursor-pointer duration-200 z-10"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header Information */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 bg-gold-500/10 border border-gold-500/20 rounded-xl text-gold-400">
                    <Music className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-400 flex items-center gap-1.5">
                      <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                      {lang === 'en' ? 'Mataya Soundscape Station' : 'ማታያ የድምፅ ስርጭት'}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white leading-tight">
                      {lang === 'en' ? 'Traditional Konso Folk Song' : 'የኮንሶ እረኞችና ገበሬዎች ባህላዊ ዜማ'}
                    </h3>
                  </div>
                </div>

                {/* Custom Responsive YouTube Embed wrapper (The requested Song wNhz3I_YyHk!) */}
                <div className="w-full aspect-video rounded-xl overflow-hidden shadow-inner border border-white/10 bg-black/40 mb-4 relative group">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/wNhz3I_YyHk?autoplay=1&mute=0&enablejsapi=1&rel=0" 
                    title="Traditional Konso Songs" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Equalizer Visualizer & Ambient labels */}
                <div className="flex items-center justify-between pt-1 border-t border-white/5">
                  <div className="flex gap-1.5 items-end h-5 px-1 pb-1">
                    {/* Pulsing bars mimic realistic audio telemetry */}
                    <div className="w-[3px] bg-gold-400 animate-[pulse_0.8s_infinite_alternate]" style={{ height: '35%' }} />
                    <div className="w-[3px] bg-gold-500 animate-[pulse_1.2s_infinite_alternate]" style={{ height: '70%', animationDelay: '0.2s' }} />
                    <div className="w-[3px] bg-gold-300 animate-[pulse_0.9s_infinite_alternate]" style={{ height: '50%', animationDelay: '0.4s' }} />
                    <div className="w-[3px] bg-emerald-500 animate-[pulse_1.1s_infinite_alternate]" style={{ height: '85%', animationDelay: '0.1s' }} />
                    <div className="w-[3px] bg-gold-400 animate-[pulse_0.7s_infinite_alternate]" style={{ height: '40%', animationDelay: '0.3s' }} />
                  </div>

                  <span className="text-[10px] text-white/50 font-sans tracking-wide">
                    {lang === 'en' ? 'Synthesized Highlands Wind Overlay: Active' : 'የተራራ ንፋስ ስሜት፡ ገባሪ'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Floating Trust highlights bar & Discovery prompt */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 relative flex flex-col gap-8">
        
        {/* Floating cards grid */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10 bg-navy-950/40 backdrop-blur-md p-5 rounded-3xl border border-gold-500/10"
        >
          {featureCards.map((card, idx) => (
            <div key={idx} className="flex gap-4 items-start text-left hover:bg-white/5 p-4 rounded-2xl duration-300">
              <div className="p-3 bg-navy-900 border border-gold-500/15 rounded-xl shrink-0">
                {card.icon}
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-extrabold tracking-widest text-gold-300 uppercase font-sans">
                  {card.title}
                </span>
                <p className="text-[11px] text-white/60 font-light leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Beautiful Scroll down controller */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-sans font-extrabold">
            {UI_TRANSLATIONS[lang].scrollDiscover}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            onClick={handleScrollToRooms}
            className="cursor-pointer"
          >
            <ChevronDown className="w-5 h-5 text-gold-400 hover:text-gold-200 transition-colors duration-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
