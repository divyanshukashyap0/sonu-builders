import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useCompanyData } from '../hooks/useCompanyData';
import { logCallAction } from '../lib/tracking';

const FOOTER_SERVICES = [
  { label: 'Residential Interior Design', path: '/services/residential-interior-design' },
  { label: 'Modular Kitchen', path: '/services/modular-kitchen-design' },
  { label: 'Bedroom Design', path: '/services/bedroom-interior-design' },
  { label: 'Living & Dining Spaces', path: '/services/living-room-interior-design' },
  { label: 'Bathroom Design', path: '/services/bathroom-interior-design' },
  { label: 'False Ceiling', path: '/services/false-ceiling-design' },
  { label: 'Flooring Solutions', path: '/services/flooring-design' },
  { label: 'Complete Home Renovation', path: '/services/complete-home-renovation' },
];

const Footer: React.FC = () => {
  const { contactInfo, socialLinks } = useCompanyData();
  const year = new Date().getFullYear();

  const whatsappNumber = (socialLinks?.whatsapp || contactInfo.phone || '+919967044479').replace(/[^0-9]/g, '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Styled Spaces, I would like to enquire about interior design and turnkey solutions.'
  )}`;

  const socials = [
    { Icon: Instagram, href: socialLinks?.instagram || 'https://instagram.com/styledspaces.in', label: 'Instagram' },
    { Icon: Facebook, href: socialLinks?.facebook, label: 'Facebook' },
    { Icon: Linkedin, href: socialLinks?.linkedin, label: 'LinkedIn' },
  ].filter(s => Boolean(s.href));

  return (
    <footer className="relative overflow-hidden bg-[#F4F0E8] border-t border-[#C5A059]/25">
      <div
        className="absolute top-0 left-1/2 w-[800px] h-[280px] pointer-events-none"
        style={{ transform: 'translateX(-50%)', background: 'radial-gradient(ellipse at 50% 0%, rgba(197,160,89,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* 1. Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 pr-0 lg:pr-6">
            <Link to="/" className="inline-block mb-5" aria-label="Styled Spaces Home">
              <BrandLogo variant="full" size="lg" />
            </Link>
            <p className="text-stone-600 text-xs md:text-sm leading-relaxed max-w-sm mb-6 font-normal">
              Styled Spaces is a premier interior design, architecture, home renovation, and turnkey interior solutions studio—crafting serene, functional environments tailored around how you live and work.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Styled Spaces on ${label}`}
                  className="w-9 h-9 rounded-xs bg-white border border-stone-200/90 flex items-center justify-center text-stone-700 hover:text-[#8C6D23] hover:border-[#B08D42] transition-colors shadow-2xs"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Styled Spaces on WhatsApp"
                className="inline-flex items-center gap-2 px-3.5 h-9 rounded-xs bg-white border border-stone-200/90 text-xs font-semibold text-stone-800 hover:border-[#25D366] hover:text-[#171717] transition-colors shadow-2xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* 2. Important Pages */}
          <div className="sm:col-span-1 lg:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.2em] font-bold mb-5 text-[#8C6D23]">
              Studio Pages
            </p>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Services', path: '/services' },
                { label: 'Projects Portfolio', path: '/projects' },
                { label: 'Book a Consultation', path: '/book-consultation' },
                { label: 'Budget Estimator', path: '/estimate' },
                { label: 'Design Journal', path: '/blog' },
                { label: 'Contact Us', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs text-stone-600 hover:text-[#171717] font-medium transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Services */}
          <div className="sm:col-span-1 lg:col-span-3">
            <div className="flex items-center justify-between mb-5">
              <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8C6D23]">
                Our Services
              </p>
              <Link
                to="/services"
                className="text-[10px] uppercase tracking-wider font-semibold text-stone-500 hover:text-[#8C6D23] transition-colors"
              >
                View All →
              </Link>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {FOOTER_SERVICES.map(service => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-xs text-stone-600 hover:text-[#171717] font-medium transition-colors block py-0.5 leading-snug"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & Studio Office */}
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] font-bold mb-5 text-[#8C6D23]">
              Contact &amp; Studio
            </p>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C6D23] flex-shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=Shop+no.+22+Chandresh+Godavari+Kalyan+Shilphata+Rd+Nilje+station+Dombivli+East+Palava+City"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-stone-600 hover:text-[#171717] transition-colors leading-relaxed"
                >
                  {contactInfo.address}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C6D23] flex-shrink-0" />
                <a
                  href={`tel:${contactInfo.phone?.replace(/\s/g, '') || '+919967044479'}`}
                  onClick={logCallAction}
                  className="text-xs text-stone-800 font-semibold hover:text-[#8C6D23] transition-colors"
                >
                  {contactInfo.phone || '+91 9967044479'}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C6D23] flex-shrink-0" />
                <a
                  href={`mailto:${contactInfo.email || 'teamstyled.spaces@gmail.com'}`}
                  className="text-xs text-stone-600 hover:text-[#171717] transition-colors break-all"
                >
                  {contactInfo.email || 'teamstyled.spaces@gmail.com'}
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xs text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FAF8F5] bg-[#171717] hover:bg-[#8C6D23] transition-colors shadow-xs"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="relative z-10 border-t border-[#C5A059]/20 bg-[#EFEAE0]/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs tracking-wide text-stone-600">
            &copy; {year} Styled Spaces. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs tracking-wide text-stone-600">
            <Link to="/privacy-policy" className="hover:text-[#171717] transition-colors font-medium">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#171717] transition-colors font-medium">Terms &amp; Conditions</Link>
            <Link to="/sitemap" className="hover:text-[#171717] transition-colors font-medium">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
