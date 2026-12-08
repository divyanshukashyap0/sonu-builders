import React, { useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import usePerformanceTier from '../../hooks/usePerformanceTier';
import { getOptimizedImageUrl } from '../../utils/performance';

export interface HeroSlideItem {
  url: string;
  category: string;
  title: string;
}

interface HeroProps {
  heroImages?: string[];
  heroSlides?: HeroSlideItem[];
  heroIndex: number;
  phone?: string;
  onSelectSlide?: (index: number) => void;
}

const CinematicHero: React.FC<HeroProps> = ({
  heroImages = [],
  heroSlides,
  heroIndex,
  onSelectSlide,
}) => {
  const slides: HeroSlideItem[] =
    heroSlides && heroSlides.length > 0
      ? heroSlides
      : [
        {
          url: heroImages[heroIndex] || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80',
          category: 'Residential Architecture',
          title: 'Spaces Designed Around You',
        },
      ];

  const currentSlide = slides[heroIndex] || slides[0];
  const { parallaxOk } = usePerformanceTier();
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 40, damping: 25 });
  const springY = useSpring(rawY, { stiffness: 40, damping: 25 });

  const imgX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const { left, top, width, height } = el.getBoundingClientRect();
      rawX.set((e.clientX - left) / width - 0.5);
      rawY.set((e.clientY - top) / height - 0.5);
    },
    [rawX, rawY]
  );

  useEffect(() => {
    if (!parallaxOk) return;
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove, parallaxOk]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo('.hero-image-wrap', { scale: 1.08, opacity: 0.6 }, { scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out' })
        .fromTo('.hero-word', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, '-=1.1')
        .fromTo('.hero-subtitle', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .fromTo('.hero-cta', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, '-=0.5');
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!imageRef.current) return;
    gsap.fromTo(imageRef.current, { scale: 1.04 }, { scale: 1, duration: 5, ease: 'power2.out' });
  }, [heroIndex]);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[680px] md:min-h-[92vh] flex flex-col justify-center pt-28 sm:pt-32 pb-20 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Full-Screen Architectural Background Image */}
      <motion.div className="hero-image-wrap absolute inset-0 z-0" style={{ x: imgX, y: imgY }}>
        <div ref={imageRef} className="w-full h-full">
          <AnimatePresence mode="sync">
            <motion.img
              key={heroIndex}
              src={getOptimizedImageUrl(currentSlide.url, 1920)}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              alt={`${currentSlide.category} - ${currentSlide.title} | Styled Spaces Interior Design`}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: 'brightness(0.95) contrast(1.03)' }}
            />
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Directional Warm Ivory Scrim for Editorial Contrast */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(250, 248, 245, 0.90) 0%, rgba(250, 248, 245, 0.72) 42%, rgba(250, 248, 245, 0.25) 72%, rgba(23, 23, 23, 0.08) 100%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-24"
          style={{ background: 'linear-gradient(to top, #FAF8F5 0%, transparent 100%)' }}
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-6 sm:px-8">
        <div className="max-w-2xl">
          {/* Primary Headline */}
          <h1
            className="mb-6 leading-[1.04] tracking-tight text-[#171717]"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              fontWeight: 600,
              fontSize: 'clamp(2.75rem, 5.8vw, 5.15rem)',
              letterSpacing: '-0.02em',
            }}
          >
            <span className="block overflow-hidden">
              <span className="hero-word inline-block">Spaces Designed</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-word inline-block italic font-normal text-[#8C6D23]">
                Around You.
              </span>
            </span>
          </h1>

          {/* Subheading */}
          <p className="hero-subtitle text-stone-700 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-9 max-w-xl">
            Thoughtfully designed interiors. Beautifully executed spaces.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <Link
              to="/services"
              className="hero-cta group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xs text-xs font-bold uppercase tracking-[0.16em] bg-[#171717] text-[#FAF8F5] hover:bg-[#8C6D23] transition-all duration-300 shadow-sm"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/book-consultation"
              className="hero-cta group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xs text-xs font-bold uppercase tracking-[0.16em] bg-white/90 backdrop-blur-xs border border-stone-300 text-[#171717] hover:border-[#8C6D23] hover:text-[#8C6D23] transition-all duration-300 shadow-2xs"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8C6D23] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Slide Controls */}
      {slides.length > 1 && onSelectSlide && (
        <div className="relative z-30 max-w-7xl mx-auto w-full px-6 sm:px-8 mt-10 sm:mt-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectSlide(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.title}`}
                className="indicator-dot py-2 px-0.5 flex items-center justify-center bg-transparent border-0 focus:outline-none"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-500 ${
                    idx === heroIndex ? 'w-7 sm:w-10 bg-[#8C6D23]' : 'w-3 sm:w-4 bg-stone-400/65 hover:bg-stone-600'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="hidden sm:block text-[11px] uppercase tracking-[0.2em] font-semibold text-stone-600 bg-white/75 backdrop-blur-xs px-3.5 py-1.5 rounded-xs border border-stone-200/80">
            {currentSlide.category}
          </p>
        </div>
      )}
    </section>
  );
};

export default CinematicHero;
