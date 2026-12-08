import React, { useState, useRef } from 'react';
import { Calendar, Clock, CheckCircle2, ArrowRight, Phone, ShieldCheck, MessageCircle, Sparkles } from 'lucide-react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useCompanyData } from '../hooks/useCompanyData';
import SEO, { organizationSchema, breadcrumbSchema } from '../components/SEO';
import { CANONICAL_DOMAIN } from '../constants';
import { logCallAction } from '../lib/tracking';

const SERVICE_OPTIONS = [
  'Residential Interior Design',
  'Modular Kitchen',
  'Bedroom Design',
  'Living & Dining Spaces',
  'Bathroom Design',
  'False Ceiling',
  'Flooring Solutions',
  'Complete Home Renovation',
];

const BUDGET_OPTIONS = [
  'Under ₹5 Lakhs',
  '₹5 Lakhs – ₹12 Lakhs',
  '₹12 Lakhs – ₹25 Lakhs',
  '₹25 Lakhs – ₹50 Lakhs',
  'Above ₹50 Lakhs',
];

const TIME_SLOTS = [
  '10:30 AM – 12:00 PM',
  '12:30 PM – 02:30 PM',
  '03:00 PM – 05:00 PM',
  '05:30 PM – 07:30 PM',
];

const BookConsultation: React.FC = () => {
  const { contactInfo } = useCompanyData();
  const mountTimeRef = useRef<number>(Date.now());

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    serviceType: 'Residential Interior Design',
    propertySize: '',
    budget: '₹12 Lakhs – ₹25 Lakhs',
    preferredDate: '',
    preferredSlot: '10:30 AM – 12:00 PM',
    consultationMode: 'On-Site Visit',
    notes: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.city.trim()) {
      nextErrors.city = 'Please enter your city or locality.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    // Spam protection: honeypot & instant bot submit guard
    if (honeypot || Date.now() - mountTimeRef.current < 1500) {
      setStatus('success');
      return;
    }

    if (!validate()) return;

    setStatus('submitting');
    try {
      const bookingSummary = `Mode: ${formData.consultationMode} | Service: ${formData.serviceType} | Property: ${formData.propertySize || 'Not specified'} | Preferred: ${formData.preferredDate || 'Flexible'} (${formData.preferredSlot}) | Notes: ${formData.notes || 'None'}`;

      await addDoc(collection(db, 'leads'), {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        city: formData.city.trim(),
        projectType: formData.serviceType,
        budget: formData.budget,
        preferredDate: formData.preferredDate || 'Flexible',
        preferredSlot: formData.preferredSlot,
        consultationMode: formData.consultationMode,
        propertySize: formData.propertySize || '',
        notes: bookingSummary,
        source: 'Book Consultation Page',
        status: 'New',
        createdAt: new Date().toISOString(),
      });

      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(contactInfo.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          city: formData.city.trim(),
          serviceType: formData.serviceType,
          budget: formData.budget,
          consultationMode: formData.consultationMode,
          preferredDate: formData.preferredDate || 'Flexible',
          preferredSlot: formData.preferredSlot,
          propertySize: formData.propertySize || 'Not specified',
          notes: formData.notes || 'Consultation request',
          source: 'Styled Spaces — Book a Consultation',
          _subject: `Consultation Booking: ${formData.name.trim()} (${formData.serviceType})`,
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Email delivery service returned an error.');
      }

      setStatus('success');
    } catch (err) {
      console.error('Consultation submission error:', err);
      setStatus('idle');
      setSubmitError('We could not complete your booking right now. Please try again or reach us directly via WhatsApp or phone.');
    }
  };

  const whatsappHref = `https://wa.me/${(contactInfo.phone || '+919967044479').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello Styled Spaces, I'd like to book a ${formData.consultationMode} for ${formData.serviceType} in ${formData.city || 'Mumbai'}.`
  )}`;

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-[#FAF8F5] text-[#171717] min-h-screen pt-28 pb-24">
      <SEO
        title="Book a Consultation | Styled Spaces"
        description="Schedule a personalized interior design consultation with Styled Spaces. Discuss floorplans, materials, timelines, and turnkey execution for your home or commercial space."
        canonical={`${CANONICAL_DOMAIN}/book-consultation`}
        schema={[
          organizationSchema,
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Book a Consultation', url: '/book-consultation' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 pt-6">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3 flex items-center gap-2.5 text-[#8C6D23]">
            <span className="w-6 h-[1.5px] inline-block bg-[#C5A059]" />
            Private Design Consultation
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#171717] leading-tight mb-5"
            style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', serif", letterSpacing: '-0.02em' }}
          >
            Let&apos;s Begin Designing <span className="text-[#8C6D23] italic font-normal">Your Space.</span>
          </h1>
          <p className="text-stone-600 text-base md:text-lg leading-relaxed">
            Reserve a one-on-one session with our design lead—at your site, in our studio, or online—to review spatial possibilities, material palettes, and an itemized project roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: What to Expect */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-stone-200/90 p-7 rounded-xs shadow-2xs space-y-6">
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6D23]">
                <Sparkles className="w-4 h-4" />
                <span>What Your Session Includes</span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: 'Spatial & Floorplan Review',
                    desc: 'Assessment of natural light, circulation, structural columns, and storage opportunities.',
                  },
                  {
                    title: 'Material & Hardware Briefing',
                    desc: 'Guidance on IS:710 marine ply, veneers, quartz, marble, lighting temperatures, and German fittings.',
                  },
                  {
                    title: 'Realistic Timeline & Budget Range',
                    desc: 'Transparent estimate aligned with your property size and finishing tier—with zero obligation.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 pb-4 border-b border-stone-100 last:border-b-0 last:pb-0">
                    <CheckCircle2 className="w-4 h-4 text-[#8C6D23] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-lg text-[#171717]">{item.title}</h3>
                      <p className="text-xs text-stone-600 leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Concierge */}
            <div className="bg-[#F4F0E8] border border-[#C5A059]/25 p-7 rounded-xs space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6D23]">
                Prefer Immediate Assistance?
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">
                Speak directly with the Styled Spaces studio team or share your floorplan on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${(contactInfo.phone || '+919967044479').replace(/\s/g, '')}`}
                  onClick={logCallAction}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#8C6D23] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Studio</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-white border border-stone-300 text-[#171717] text-xs font-bold uppercase tracking-wider rounded-xs hover:border-[#25D366] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200/90 p-7 sm:p-10 rounded-xs shadow-sm">
            {status === 'success' ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#B08D42]/15 border border-[#B08D42]/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#8C6D23]" />
                </div>
                <h2
                  className="text-3xl font-bold text-[#171717]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Consultation Request Confirmed
                </h2>
                <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-[#171717]">{formData.name}</span>. Our studio coordinator will reach out shortly to confirm your {formData.consultationMode.toLowerCase()} slot.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#8C6D23] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Share Floorplan on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-6 py-3 border border-stone-300 text-stone-700 text-xs font-bold uppercase tracking-wider rounded-xs hover:border-[#171717] transition-colors"
                  >
                    Book Another Session
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot */}
                <div style={{ display: 'none' }} aria-hidden="true">
                  <input
                    type="text"
                    name="company_website_field"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Consultation Mode */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2.5 text-stone-700">
                    Consultation Format
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {['On-Site Visit', 'Studio Consultation', 'Video Call'].map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setFormData((prev) => ({ ...prev, consultationMode: mode }))}
                        className={`py-3 px-4 rounded-xs text-xs font-bold uppercase tracking-wider border transition-all ${
                          formData.consultationMode === mode
                            ? 'bg-[#171717] text-[#FAF8F5] border-[#171717]'
                            : 'bg-[#FAF8F5] text-stone-700 border-stone-300 hover:border-[#8C6D23]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      City / Locality *
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Mumbai, Thane, Palava"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    />
                    {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="serviceType" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      Service Interest
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      Estimated Investment
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="propertySize" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                      Property Size
                    </label>
                    <input
                      id="propertySize"
                      name="propertySize"
                      type="text"
                      value={formData.propertySize}
                      onChange={handleChange}
                      placeholder="e.g. 3BHK, 1250 sq ft"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700 flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-[#8C6D23]" />
                      Preferred Date
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayStr}
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredSlot" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-[#8C6D23]" />
                      Time Slot
                    </label>
                    <select
                      id="preferredSlot"
                      name="preferredSlot"
                      value={formData.preferredSlot}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-stone-700">
                    Project Scope &amp; Vision
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Share your possession timeline, rooms to be designed, or aesthetic inspirations..."
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-xs text-sm focus:border-[#B08D42] focus:bg-white outline-none resize-none"
                  />
                </div>

                {submitError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-4 py-2.5 rounded-xs">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 bg-[#171717] hover:bg-[#8C6D23] text-[#FAF8F5] text-xs font-bold uppercase tracking-[0.18em] rounded-xs transition-colors shadow-sm disabled:opacity-60"
                >
                  <span>{status === 'submitting' ? 'Confirming Booking...' : 'Confirm Consultation'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D23]" />
                  <span>Protected inquiry &bull; Delivered directly to our design studio</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookConsultation;
