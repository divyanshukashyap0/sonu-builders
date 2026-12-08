import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTestimonials } from '../../hooks/useTestimonials';

const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

const TestimonialCarousel: React.FC = () => {
    const { testimonials } = useTestimonials();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying || testimonials.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6500);
        return () => clearInterval(interval);
    }, [currentIndex, isAutoPlaying, testimonials.length]);

    const nextSlide = () => {
        if (testimonials.length === 0) return;
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        if (testimonials.length === 0) return;
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const getVisibleTestimonials = () => {
        if (testimonials.length === 0) return [];
        const count = Math.min(3, testimonials.length);
        const items = [];
        for (let i = 0; i < count; i++) {
            items.push(testimonials[(currentIndex + i) % testimonials.length]);
        }
        return items;
    };

    if (testimonials.length === 0) return null;

    return (
        <div
            className="relative py-4"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
        >
            <div className="flex justify-end gap-2 mb-6">
                <button
                    onClick={prevSlide}
                    className="p-2.5 rounded-xs border border-stone-300 text-stone-700 hover:text-black hover:border-[#171717] bg-white shadow-2xs transition-colors"
                    aria-label="Previous testimonial"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-2.5 rounded-xs border border-stone-300 text-stone-700 hover:text-black hover:border-[#171717] bg-white shadow-2xs transition-colors"
                    aria-label="Next testimonial"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode='popLayout'>
                    {getVisibleTestimonials().map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.4, delay: idx * 0.08 }}
                            className={`bg-white p-7 md:p-8 rounded-xs shadow-2xs hover:shadow-sm border border-stone-200/90 relative group h-full flex flex-col justify-between ${idx !== 0 ? 'hidden md:flex' : 'flex'}`}
                        >
                            <div>
                                <div className="flex items-center justify-between mb-5">
                                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F5] rounded-xs border border-stone-200/70">
                                        <GoogleIcon />
                                        <span className="text-[10px] text-stone-600 font-semibold uppercase tracking-wider">Verified Client</span>
                                    </div>

                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-3.5 h-3.5 ${i < item.rating ? 'text-[#C5A059] fill-[#C5A059]' : 'text-stone-300'}`} />
                                        ))}
                                    </div>
                                </div>

                                <p className="text-stone-700 text-sm leading-relaxed italic mb-6">
                                    &ldquo;{item.content}&rdquo;
                                </p>
                            </div>

                            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                                <div>
                                    <h4
                                        className="font-bold text-base text-[#171717]"
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    >
                                        {item.name}
                                    </h4>
                                    <p className="text-[11px] text-[#8C6D23] font-semibold tracking-wide uppercase mt-0.5">
                                        {item.role}
                                    </p>
                                </div>
                                <Quote className="w-6 h-6 text-stone-300 group-hover:text-[#C5A059]/40 transition-colors" />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="flex justify-center gap-1.5 mt-6 md:hidden">
                {testimonials.map((_, idx) => (
                    <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        className="indicator-dot py-2 px-0.5 flex items-center justify-center bg-transparent border-0"
                        aria-label={`Go to review ${idx + 1}`}
                    >
                        <span
                            className={`block h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[#C5A059] w-6' : 'bg-stone-300 w-2'}`}
                        />
                    </button>
                ))}
            </div>

            <div className="text-center mt-10">
                <p className="text-[11px] text-stone-500 uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
                    Genuine Client Reviews &bull; <span className="text-[#171717] font-bold flex items-center gap-1.5"><GoogleIcon /> Verified Homeowners</span>
                </p>
            </div>
        </div>
    );
};

export default TestimonialCarousel;
