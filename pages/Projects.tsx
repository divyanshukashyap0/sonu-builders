import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Construction, Search, Maximize } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { useCompanyData } from '../hooks/useCompanyData';
import SEO, { organizationSchema, breadcrumbSchema } from '../components/SEO';
import { getOptimizedImageUrl } from '../utils/performance';
import { CANONICAL_DOMAIN, PROJECTS as FALLBACK_PROJECTS } from '../constants';

const FILTER_TABS = ['All', 'Residential', 'Commercial', 'Luxury Interiors', 'Traditional Style'];

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { projects, loading } = useProjects();
  const { projectsMaintenance } = useCompanyData();

  const sourceProjects = useMemo(
    () => (projects && projects.length > 0 ? projects : FALLBACK_PROJECTS),
    [projects]
  );

  const filtered = useMemo(() => {
    return sourceProjects.filter((p) => {
      const cat = (p.category || '').toLowerCase();
      const type = (p.type || '').toLowerCase();

      const matchesCategory =
        filter === 'All' ||
        (filter === 'Residential' &&
          !cat.includes('commercial') &&
          !cat.includes('office') &&
          !type.includes('office')) ||
        (filter === 'Commercial' &&
          (cat.includes('commercial') || cat.includes('office') || type.includes('office') || type.includes('retail'))) ||
        cat === filter.toLowerCase();

      const matchesSearch =
        !searchTerm.trim() ||
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.location || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.description || '').toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [sourceProjects, filter, searchTerm]);

  if (projectsMaintenance) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-[#FAF8F5]">
        <div className="w-20 h-20 flex items-center justify-center mb-6 rounded-xs border border-[#C5A059]/40 bg-white">
          <Construction className="w-8 h-8 text-[#8C6D23]" />
        </div>
        <h2 className="text-4xl font-serif font-bold text-[#171717] mb-3">Portfolio Curating</h2>
        <p className="text-stone-600 max-w-md mb-8 text-sm">
          We are documenting our newest interior architecture projects. Please check back shortly.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3.5 text-xs uppercase tracking-widest font-bold bg-[#171717] text-[#FAF8F5] rounded-xs hover:bg-[#8C6D23] transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="text-[#171717] min-h-screen overflow-x-hidden bg-[#FAF8F5]">
      <SEO
        title="Projects & Portfolio | Styled Spaces"
        description="Explore Styled Spaces residential, commercial, and luxury interior design projects across Mumbai, Thane, Navi Mumbai, and Kalyan-Dombivli."
        canonical={`${CANONICAL_DOMAIN}/projects`}
        schema={[
          organizationSchema,
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Projects', url: '/projects' },
          ]),
        ]}
      />

      {/* Editorial Hero */}
      <section className="relative pt-32 pb-16 border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3 flex items-center gap-2.5 text-[#8C6D23]">
            <span className="w-6 h-[1.5px] inline-block bg-[#C5A059]" />
            Selected Works
          </p>
          <h1
            className="text-4xl sm:text-6xl md:text-7xl font-bold leading-none mb-5 text-[#171717]"
            style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '-0.02em' }}
          >
            Our <span className="text-[#8C6D23] italic font-normal">Portfolio</span>
          </h1>
          <p className="text-stone-600 text-base md:text-lg max-w-2xl leading-relaxed">
            A curated collection of residential residences, penthouses, villas, and commercial interiors designed and executed by Styled Spaces.
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 text-[11px] uppercase tracking-widest font-bold transition-all rounded-xs ${
                  isActive
                    ? 'bg-[#171717] text-[#FAF8F5] shadow-xs'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-[#8C6D23]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects or location..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-200 rounded-xs text-xs text-[#171717] focus:border-[#8C6D23] outline-none"
          />
        </div>
      </div>

      {/* Project Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-20">
        {loading && sourceProjects.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-xs bg-white border border-stone-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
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
                  <span className="absolute top-3.5 left-3.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs bg-white/95 text-[#171717]">
                    {project.category}
                  </span>
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white/95 text-xs">
                    <span className="flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                      {project.location}
                    </span>
                    {project.area && (
                      <span className="flex items-center gap-1 text-[11px]">
                        <Maximize className="w-3 h-3 text-[#C5A059]" />
                        {project.area}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h2
                      className="text-2xl font-bold text-[#171717] mb-2 group-hover:text-[#8C6D23] transition-colors"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {project.title}
                    </h2>
                    <p className="text-stone-600 text-xs md:text-sm leading-relaxed line-clamp-2 mb-5">
                      {project.shortDescription || project.description}
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#8C6D23] group-hover:text-[#171717] transition-colors">
                    <span>Explore Project</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="py-24 text-center">
            <Search className="w-10 h-10 mx-auto mb-4 text-stone-400" />
            <h3 className="text-2xl font-serif font-bold text-stone-700 mb-2">
              No projects match your filter
            </h3>
            <button
              onClick={() => { setFilter('All'); setSearchTerm(''); }}
              className="text-xs font-bold uppercase tracking-widest text-[#8C6D23] underline mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
