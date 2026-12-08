import React from 'react';
import { ArrowRight, Compass, Hammer, ShieldCheck, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getOptimizedImageUrl } from '../../utils/performance';

const valuePoints = [
    {
        title: 'Tailored Spatial Architecture',
        desc: 'Layouts engineered around natural light, circulation flow, and the daily rhythm of your household.',
        icon: Compass,
    },
    {
        title: 'Curated Materiality',
        desc: 'IS:710 Marine-grade plywood, imported stones, veneers, and German precision hardware built to endure.',
        icon: Hammer,
    },
    {
        title: 'Turnkey Accountability',
        desc: 'Single-studio execution from design boards and civil upgrades to final styling and key handover.',
        icon: ShieldCheck,
    },
    {
        title: 'Architectural Detailing',
        desc: 'Clean joinery sightlines, layered 3000K illumination, and 120-point quality verification.',
        icon: Eye,
    },
];

const FounderOverview: React.FC = () => {
    return (
        <section className="bg-[#FAF8F5] py-16 md:py-24 border-b border-stone-200/60 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    {/* Architectural Feature Image */}
                    <div className="lg:col-span-5 relative">
                        <div className="aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-xs shadow-md border border-stone-200/90 bg-white relative z-10 group">
                            <img
                                src={getOptimizedImageUrl('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80', 900)}
                                alt="Styled Spaces Luxury Living Room Interior Architecture"
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-xs shadow-xs">
                                <p className="text-[#171717] font-serif font-bold text-sm leading-tight">
                                    Studio Philosophy &amp; Craft
                                </p>
                                <p className="text-[#8C6D23] text-[10px] uppercase tracking-wider font-semibold mt-0.5">
                                    Residential &amp; Commercial Turnkey Studio
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Introduction Content */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                        <div>
                            <p className="text-[#8C6D23] text-[11px] font-bold uppercase tracking-[0.25em] mb-3 flex items-center gap-2.5">
                                <span className="w-6 h-[1.5px] bg-[#C5A059]" />
                                Welcome to Styled Spaces
                            </p>
                            <h2
                                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] leading-tight mb-4"
                                style={{
                                    fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                                    letterSpacing: '-0.02em'
                                }}
                            >
                                Transforming Ordinary Spaces into <span className="text-[#8C6D23] italic font-normal">Serene, Functional Environments.</span>
                            </h2>
                        </div>

                        <p className="text-stone-600 text-sm md:text-base leading-relaxed font-normal">
                            Styled Spaces is a full-service interior design, architecture, home renovation, and turnkey execution studio. We partner with homeowners and businesses to turn raw apartments, villas, and commercial floors into calm, refined environments where proportion, natural materials, and effortless utility live in harmony.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {valuePoints.map((point, idx) => {
                                const Icon = point.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="p-4 rounded-xs bg-white border border-stone-200/80 shadow-2xs hover:border-[#C5A059]/60 transition-colors"
                                    >
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <Icon className="w-3.5 h-3.5 text-[#8C6D23]" />
                                            <h3
                                                className="font-bold text-base text-[#171717]"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                            >
                                                {point.title}
                                            </h3>
                                        </div>
                                        <p className="text-xs text-stone-600 leading-relaxed">
                                            {point.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="pt-2 flex flex-wrap gap-4">
                            <Link
                                to="/about"
                                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xs text-xs font-bold uppercase tracking-widest text-[#FAF8F5] bg-[#171717] hover:bg-[#8C6D23] transition-colors shadow-xs"
                            >
                                <span>Discover Our Studio</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FounderOverview;
