import React from 'react';
import { Compass, ShieldCheck, Hammer, Receipt, Eye, ClipboardCheck } from 'lucide-react';
import { getOptimizedImageUrl } from '../../utils/performance';

interface WhyChooseUsProps {
    image?: string;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
    image: defaultImg = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80'
}) => {
    const differentiators = [
        {
            icon: Compass,
            title: 'Personalized Designs',
            description: 'Every floorplan, storage volume, and finish palette is custom-crafted around your lifestyle and spatial proportions.'
        },
        {
            icon: ShieldCheck,
            title: 'Quality Materials',
            description: 'Authentic IS:710 Marine-grade plywood, natural stone, curated veneers, and German soft-close hardware.'
        },
        {
            icon: Hammer,
            title: 'Professional Execution',
            description: 'In-house master carpenters, MEP engineers, and site supervisors working to exacting architectural drawings.'
        },
        {
            icon: Receipt,
            title: 'Transparent Pricing',
            description: 'Itemized Bill of Quantities with brand-level material specifications and milestone-based schedules—zero hidden costs.'
        },
        {
            icon: Eye,
            title: 'Attention to Detail',
            description: 'Flush edge-banding, concealed wiring, aligned grain matching, and 120-point pre-handover quality checks.'
        },
        {
            icon: ClipboardCheck,
            title: 'End-to-End Project Management',
            description: 'Single-point responsibility from society approvals and civil renovation to final styling and key handover.'
        }
    ];

    return (
        <section className="bg-[#F4F0E8] py-16 md:py-24 border-b border-stone-200/60">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    {/* Architectural Feature Image */}
                    <div className="lg:col-span-5 relative order-2 lg:order-1">
                        <div className="relative rounded-xs overflow-hidden shadow-md border border-stone-300/80 bg-white group">
                            <img
                                src={getOptimizedImageUrl(defaultImg, 900)}
                                alt="Styled Spaces Luxury Interior Craftsmanship"
                                className="w-full h-[460px] sm:h-[520px] object-cover transition-transform duration-700 group-hover:scale-103"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-xs shadow-xs">
                                <p className="text-[#171717] font-serif font-bold text-sm leading-tight">
                                    Architectural Precision &amp; Supervision
                                </p>
                                <p className="text-[#8C6D23] text-[10px] uppercase tracking-wider font-semibold mt-0.5">
                                    Styled Spaces Quality Assurance
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="lg:col-span-7 order-1 lg:order-2">
                        <p className="text-[#8C6D23] font-bold uppercase tracking-[0.25em] mb-3 text-[11px] flex items-center gap-2.5">
                            <span className="w-6 h-[1.5px] bg-[#C5A059]" />
                            Why Choose Styled Spaces
                        </p>
                        <h2
                            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] mb-5 leading-tight"
                            style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', serif", letterSpacing: '-0.02em' }}
                        >
                            Designed with Clarity. <span className="text-[#8C6D23] italic font-normal">Executed with Discipline.</span>
                        </h2>
                        <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
                            We bridge the gap between studio aesthetics and real-world site engineering so every space feels calm, enduring, and effortlessly yours.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {differentiators.map((diff, index) => {
                                const Icon = diff.icon;
                                return (
                                    <div
                                        key={index}
                                        className="p-4 rounded-xs bg-[#FAF8F5] border border-stone-200/80 shadow-2xs hover:border-[#C5A059]/60 transition-colors"
                                    >
                                        <div className="flex items-center gap-2.5 mb-2">
                                            <div className="w-7 h-7 rounded-xs bg-white border border-[#C5A059]/40 flex items-center justify-center flex-shrink-0">
                                                <Icon className="w-3.5 h-3.5 text-[#8C6D23]" />
                                            </div>
                                            <h3
                                                className="font-bold text-base text-[#171717]"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                            >
                                                {diff.title}
                                            </h3>
                                        </div>
                                        <p className="text-stone-600 text-xs leading-relaxed">
                                            {diff.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
