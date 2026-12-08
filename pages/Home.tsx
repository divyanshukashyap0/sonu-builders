import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MapPin, Maximize } from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { useServices } from '../hooks/useServices';
import { useImages } from '../hooks/useImages';
import { useSiteSettings } from '../hooks/useSiteSettings';
import SEO, { organizationSchema } from '../components/SEO';
import TestimonialCarousel from '../components/luxury/TestimonialCarousel';
import CinematicHero, { HeroSlideItem } from '../components/luxury/CinematicHero';
import TrustMetrics from '../components/luxury/TrustMetrics';
import FounderOverview from '../components/luxury/FounderOverview';
import WhyChooseUs from '../components/luxury/WhyChooseUs';
import { SERVICES, REAL_ADMIN_SERVICES, PROJECTS as FALLBACK_PROJECTS } from '../constants';
import { getOptimizedImageUrl } from '../utils/performance';
import { useProjects } from '../hooks/useProjects';
import { useDesignInspirations } from '../hooks/useDesignInspirations';
import { imageLoadQueue } from '../utils/imageLoadQueue';

const CORE_TEN_SERVICES = [
  {
    slug: 'residential-interior-design',
    label: 'Residential Interior Design',
    tag: '01',
    desc: 'Bespoke flats, villas, and penthouses shaped around comfort, light, and refined living.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80',
  },
  {
    slug: 'modular-kitchen-design',
    label: 'Modular Kitchen',
    tag: '02',
    desc: 'Moisture-proof IS:710 BWP marine ply kitchens with German soft-close hardware and quartz counters.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&q=80',
  },
  {
    slug: 'bedroom-interior-design',
    label: 'Bedroom Design',
    tag: '03',
    desc: 'Restful master and guest sanctuaries with upholstered headboards, acoustic walls, and custom wardrobes.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80',
  },
  {
    slug: 'living-room-interior-design',
    label: 'Living & Dining Spaces',
    tag: '04',
    desc: 'Architectural lounges, custom marble dining zones, floating media consoles, and layered lighting.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80',
  },
  {
    slug: 'bathroom-interior-design',
    label: 'Bathroom Design',
    tag: '05',
    desc: 'Spa-inspired wet and dry zones with 4-layer waterproofing, glass enclosures, and floating vanities.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900&q=80',
  },
  {
    slug: 'false-ceiling-design',
    label: 'False Ceiling',
    tag: '06',
    desc: 'Crack-resistant Gyproc architectural ceilings with perimeter warm coves and magnetic track lighting.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=900&q=80',
  },
  {
    slug: 'flooring-design',
    label: 'Flooring Solutions',
    tag: '07',
    desc: 'Bookmatched Italian marble, engineered hardwood, and seamless large-format vitrified surfaces.',
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=900&q=80',
  },
  {
    slug: 'complete-home-renovation',
    label: 'Complete Home Renovation',
    tag: '08',
    desc: 'Full civil, electrical, plumbing, and aesthetic remodeling to revitalize existing residences.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80',
  },
];

const workingProcess = [
  {
    num: '01',
    title: 'Initial Consultation',
    desc: 'Understanding your lifestyle, spatial priorities, site architecture, and investment comfort.',
  },
  {
    num: '02',
    title: 'Design Planning',
    desc: 'Developing functional floorplans, circulation zoning, electrical layouts, and storage architecture.',
  },
  {
    num: '03',
    title: '3D Visualization',
    desc: 'Crafting photorealistic 3D perspectives so you experience every proportion and light angle early.',
  },
  {
    num: '04',
    title: 'Material Selection',
    desc: 'Curating tactile boards of natural stone, veneers, laminates, fabrics, and German hardware.',
  },
  {
    num: '05',
    title: 'Execution',
    desc: 'Disciplined civil works, factory-finished joinery, MEP coordination, and dedicated site supervision.',
  },
  {
    num: '06',
    title: 'Final Handover',
    desc: '120-point quality inspection, deep studio cleaning, and seamless move-in ready handover.',
  },
];

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p
    className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3 flex items-center gap-2.5 text-[#8C6D23]"
    style={{ fontFamily: "'Inter', sans-serif" }}
  >
    <span className="w-6 h-[1.5px] inline-block bg-[#C5A059]" />
    {children}
  </p>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2
    className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] mb-4 leading-tight"
    style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', serif", letterSpacing: '-0.02em' }}
  >
    {children}
  </h2>
);

const Home: React.FC = () => {
  const { images } = useImages();
  const { phone } = useCompanyData();
  const { services: hookServices } = useServices();
  const { settings } = useSiteSettings();
  const { projects } = useProjects();
  const { inspirations } = useDesignInspirations();
  const [heroIndex, setHeroIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const heroSlides = useMemo<HeroSlideItem[]>(() => {
    const list: HeroSlideItem[] = [];
    const addedUrls = new Set<string>();

    const addSlide = (url: string | undefined, category: string, title: string) => {
      if (!url || typeof url !== 'string' || url.trim().length === 0 || addedUrls.has(url)) return;
      addedUrls.add(url);
      list.push({ url, category, title });
    };

    if (settings?.heroSlideshow && Array.isArray(settings.heroSlideshow) && settings.heroSlideshow.length > 0) {
      settings.heroSlideshow.forEach((url, i) => {
        addSlide(url, i % 2 === 0 ? 'Residential Architecture' : 'Living & Dining', `Styled Spaces Showcase ${i + 1}`);
      });
    }

    const combinedServices = hookServices && hookServices.length > 0 ? hookServices : REAL_ADMIN_SERVICES;
    combinedServices.forEach((s) => {
      const titleLower = (s.title || '').toLowerCase();
      if (titleLower.includes('full home') || titleLower.includes('living') || titleLower.includes('residential')) {
        addSlide(s.image, s.title, s.title);
      }
    });

    if (projects && projects.length > 0) {
      projects.forEach((p) => {
        addSlide(p.heroImage || p.image, p.category || 'Interior Design', p.title);
      });
    }

    if (inspirations && inspirations.length > 0) {
      inspirations.slice(0, 3).forEach((insp) => {
        addSlide(insp.image, insp.category || 'Interior Inspiration', insp.title);
      });
    }

    if (images.homeHero) {
      addSlide(images.homeHero, 'Signature Living', 'Styled Spaces Residence');
    }

    if (list.length < 4) {
      addSlide('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80', 'Turnkey Residence', 'Architectural Living Lounge');
      addSlide('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80', 'Living & Dining', 'Warm Minimalist Interior');
      addSlide('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80', 'Residential Design', 'Modern Studio Craftsmanship');
      addSlide('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80', 'Luxury Home', 'Open Plan Spatial Design');
    }

    return list.slice(0, 6);
  }, [settings, hookServices, projects, inspirations, images.homeHero]);

  const heroImages = useMemo(() => heroSlides.map(s => s.url), [heroSlides]);

  useEffect(() => {
    if (heroSlides.length <= 1) return;

    const preloadTimer = setTimeout(() => {
      const nextIdx = (heroIndex + 1) % heroSlides.length;
      if (heroSlides[nextIdx]?.url) {
        imageLoadQueue.enqueue(getOptimizedImageUrl(heroSlides[nextIdx].url, 1920), 100);
      }
    }, 10000);

    const intervalTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 14000);

    return () => {
      clearTimeout(preloadTimer);
      clearInterval(intervalTimer);
    };
  }, [heroIndex, heroSlides]);

  // Resolve 10 core services, preserving any admin-updated images/descriptions when matching
  const displayServices = useMemo(() => {
    const pool = [...(hookServices || []), ...SERVICES, ...REAL_ADMIN_SERVICES];
    return CORE_TEN_SERVICES.map((core) => {
      const match = pool.find(
        (s) =>
          s.slug === core.slug ||
          s.id === core.slug ||
          s.title?.toLowerCase().includes(core.label.toLowerCase().split(' ')[0])
      );
      return {
        slug: core.slug,
        tag: core.tag,
        title: core.label,
        description: match?.description || core.desc,
        image: match?.image || core.image,
      };
    });
  }, [hookServices]);

  // Resolve projects for Featured Projects gallery
  const allProjects = useMemo(() => {
    return projects && projects.length > 0 ? projects : FALLBACK_PROJECTS;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return allProjects.slice(0, 6);
    if (projectFilter === 'Commercial') {
      return allProjects
        .filter((p) => {
          const cat = (p.category || '').toLowerCase();
          const type = (p.type || '').toLowerCase();
          return cat.includes('commercial') || cat.includes('office') || type.includes('office') || type.includes('retail');
        })
        .slice(0, 6);
    }
    return allProjects
      .filter((p) => {
        const cat = (p.category || '').toLowerCase();
        const type = (p.type || '').toLowerCase();
        return !cat.includes('commercial') && !cat.includes('office') && !type.includes('office') && !type.includes('retail');
      })
      .slice(0, 6);
  }, [allProjects, projectFilter]);

  return (
    <div className="bg-[#FAF8F5] text-[#171717] min-h-screen font-sans overflow-x-hidden selection:bg-[#8C6D23] selection:text-white">
      <SEO
        title="Styled Spaces | Premium Interior Design & Turnkey Solutions"
        description="Transform your home with Styled Spaces. Discover premium interior design, modular kitchens, bedroom designs, home renovation, and turnkey interior solutions."
        canonical="https://styledspaces.in/"
        schema={organizationSchema}
      />

      {/* A. CINEMATIC HERO SECTION */}
      <CinematicHero
        heroImages={heroImages}
        heroSlides={heroSlides}
        heroIndex={heroIndex}
        phone={phone}
        onSelectSlide={setHeroIndex}
      />

      {/* STUDIO TRUST METRICS */}
      <TrustMetrics />

      {/* B. INTRODUCTION */}
      <FounderOverview />

      {/* C. OUR SERVICES (10 Core Disciplines) */}
      <section className="relative py-16 md:py-24 bg-[#F4F0E8] border-b border-stone-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16">
            <div>
              <SectionLabel>Our Services</SectionLabel>
              <SectionTitle>
                Curated Interior &amp; <span className="text-[#8C6D23] italic font-normal">Renovation Services</span>
              </SectionTitle>
              <p className="text-stone-600 text-sm md:text-base max-w-xl leading-relaxed">
                From bespoke residences and modular kitchens to complete home renovations, explore our specialized interior disciplines.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#8C6D23] hover:text-[#171717] transition-colors"
              >
                <span>View Full Service Directory</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 8 Service Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group relative bg-white border border-stone-200/80 rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition-all duration-400 flex flex-col h-full"
              >
                <div className="aspect-[4/3] overflow-hidden relative bg-stone-100">
                  <img
                    src={getOptimizedImageUrl(service.image, 650)}
                    alt={`${service.title} by Styled Spaces`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase text-white bg-[#171717]/75 backdrop-blur-2xs px-2 py-0.5 rounded-xs">
                    {service.tag}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <h3
                      className="text-xl font-bold text-[#171717] mb-2 group-hover:text-[#8C6D23] transition-colors leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-stone-600 text-xs leading-relaxed mb-5 line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#8C6D23] group-hover:text-[#171717] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D. FEATURED PROJECTS & BEFORE-AFTER TRANSFORMATIONS */}
      <section className="relative py-16 md:py-24 bg-[#FAF8F5] border-b border-stone-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>Featured Projects</SectionLabel>
              <SectionTitle>
                Spaces Crafted <span className="text-[#8C6D23] italic font-normal">with Intent</span>
              </SectionTitle>
              <p className="text-stone-600 text-sm md:text-base max-w-xl leading-relaxed">
                Explore a curated selection of residential sanctuaries and commercial interiors delivered by Styled Spaces.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              {(['All', 'Residential', 'Commercial'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-5 py-2.5 rounded-xs text-[11px] font-bold uppercase tracking-widest transition-all ${
                    projectFilter === cat
                      ? 'bg-[#171717] text-[#FAF8F5] shadow-xs'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-[#8C6D23]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Large Architectural Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug || project.id}`}
                className="group bg-white border border-stone-200/80 rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition-all duration-400 flex flex-col"
              >
                <div className="aspect-[16/11] overflow-hidden relative bg-stone-100">
                  <img
                    src={getOptimizedImageUrl(project.image, 900)}
                    alt={`${project.title} - ${project.category} interior by Styled Spaces`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs bg-white/95 text-[#171717]">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white/95 text-xs">
                    <span className="flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                      {project.location}
                    </span>
                    {project.area && (
                      <span className="flex items-center gap-1 text-[11px] text-white/90">
                        <Maximize className="w-3 h-3 text-[#C5A059]" />
                        {project.area}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3
                      className="text-2xl font-bold text-[#171717] mb-2 group-hover:text-[#8C6D23] transition-colors"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-stone-600 text-xs md:text-sm leading-relaxed line-clamp-2 mb-5">
                      {project.shortDescription || project.description}
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#8C6D23] group-hover:text-[#171717] transition-colors">
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xs text-xs font-bold uppercase tracking-widest text-[#FAF8F5] bg-[#171717] hover:bg-[#8C6D23] transition-colors shadow-xs"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE STYLED SPACES */}
      <WhyChooseUs />

      {/* F. OUR WORKING PROCESS (6 Architectural Stages) */}
      <section className="relative py-16 md:py-24 bg-[#FAF8F5] border-b border-stone-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-block">
              <SectionLabel>Our Working Process</SectionLabel>
            </div>
            <SectionTitle>
              Six Disciplined Steps from <span className="text-[#8C6D23] italic font-normal">Concept to Handover</span>
            </SectionTitle>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed">
              Every project follows a structured studio roadmap designed to protect quality, schedule certainty, and budget clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {workingProcess.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-stone-200/80 p-6 sm:p-7 rounded-xs shadow-2xs hover:border-[#C5A059]/60 hover:shadow-sm transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#C5A059]/50 flex items-center justify-center text-[#8C6D23] font-bold text-base font-serif group-hover:bg-[#171717] group-hover:text-[#FAF8F5] group-hover:border-[#171717] transition-colors duration-300">
                      {step.num}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                      Stage {step.num}
                    </span>
                  </div>

                  <h3
                    className="text-2xl font-bold text-[#171717] mb-2.5"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. TESTIMONIALS */}
      <section className="relative py-16 md:py-24 bg-[#F4F0E8] border-b border-stone-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-block">
              <SectionLabel>Client Stories</SectionLabel>
            </div>
            <SectionTitle>
              Words from Our <span className="text-[#8C6D23] italic font-normal">Homeowners</span>
            </SectionTitle>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed">
              Genuine verified reviews from clients whose homes and spaces we have transformed.
            </p>
          </div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* H. CALL TO ACTION */}
      <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-[#171717]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000"
            alt="Styled Spaces Architectural Living Room"
            className="w-full h-full object-cover opacity-30"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#171717]/85 to-[#171717]/90" />
        </div>

        <div
          className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none z-10"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.5), transparent)' }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-block mb-3">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#C5A059] flex items-center justify-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              Styled Spaces Studio
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            </p>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAF8F5] mb-5 leading-tight tracking-tight"
            style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', serif", letterSpacing: '-0.02em' }}
          >
            Let&apos;s Create a Space{' '}
            <span className="text-[#C5A059] italic font-normal">You&apos;ll Love.</span>
          </h2>

          <p className="text-stone-300 text-sm sm:text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed font-light">
            Share your floorplan, timeline, and aspirations with our design studio for a tailored consultation and transparent project roadmap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/book-consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-xs uppercase tracking-widest font-bold px-9 py-4 rounded-xs shadow-lg transition-all duration-300 bg-[#B08D42] hover:bg-[#C5A059] text-white"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold px-8 py-4 rounded-xs border border-white/30 text-white hover:bg-white/10 hover:border-white transition-colors"
            >
              <span>Contact Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-stone-400 text-xs">
            <a
              href={`tel:${phone?.replace(/\s/g, '') || '+919967044479'}`}
              className="flex items-center gap-2 hover:text-[#C5A059] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Direct: {phone || '+91 99670 44479'}</span>
            </a>
            <span className="text-stone-600">&bull;</span>
            <span className="text-stone-400">styledspaces.in</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
