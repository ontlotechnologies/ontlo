import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ArrowRight, ChevronDown, CheckCircle } from 'lucide-react';
import { countries } from 'countries-list';
import ShinyText from '../components/ShinyText';
import BorderGlow from '../components/BorderGlow';
import FAQ from '../components/FAQ';

const countryCodesList = Object.entries(countries)
  .map(([isoCode, country]) => {
    const phone = Array.isArray(country.phone) ? country.phone[0] : country.phone;
    return {
      code: isoCode,
      name: country.name,
      dialCode: `+${phone}`,
    };
  })
  .filter(c => c.dialCode && c.dialCode !== '+')
  .sort((a, b) => a.name.localeCompare(b.name));

function CountryCodeSelector({ value, onChange, disabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = countryCodesList.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.dialCode.includes(search) ||
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={containerRef} className="relative shrink-0 w-24 border-b border-zinc-850 py-3 select-none">
      <button
        type="button"
        onClick={() => { if (!disabled) setIsOpen(!isOpen); }}
        className={`flex items-center justify-between w-full cursor-pointer text-white text-sm focus:outline-none ${disabled ? 'opacity-30 cursor-not-allowed' : ''
          }`}
        disabled={disabled}
      >
        <span>{value}</span>
        <ChevronDown className="w-4 h-4 text-white" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-zinc-950/95 border border-zinc-800/80 rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-lg flex flex-col text-left">
          <input
            type="text"
            placeholder="Search country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 bg-transparent text-xs text-white placeholder-zinc-650 border-b border-zinc-900 focus:outline-none w-full"
            autoFocus
          />
          <div className="max-h-56 overflow-y-auto py-1 scrollbar-thin">
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    onChange(c.dialCode);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className="w-full text-left px-3 py-2 text-xs flex justify-between items-center transition-colors hover:bg-zinc-900 text-white hover:text-white"
                >
                  <span className="truncate mr-2">{c.name}</span>
                  <span className="text-[10px] text-white font-mono shrink-0">{c.dialCode}</span>
                </button>
              ))
            ) : (
            <div className="px-3 py-3 text-xs text-white text-center">No countries found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Careers() {
  const formSectionRef = useRef(null);
  const [openBenefit, setOpenBenefit] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    portfolio: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (showForm) {
      const timer = setTimeout(() => {
        formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [showForm]);

  const benefits = [
    {
      index: '01',
      title: 'High-Impact Work',
      desc: 'Build systems and solutions used by active businesses daily. At Ontlo, you won\'t be fixing minor bugs in large legacy platforms—you\'ll be architecting and shipping fresh features that define product successes.',
      bullets: [
        'Build production-ready client systems from scratch',
        'Direct architectural ownership and decision-making',
        'Fast-paced feedback loops and rapid deployment pipelines'
      ],
      color: 'rgba(168, 85, 247, 0.15)',
      glowColor: '168 85 247'
    },
    {
      index: '02',
      title: 'Flexible Remote Culture',
      desc: 'Work from anywhere in India with flexible, asynchronous schedules. We prioritize results and clear communication over clock-in times, creating a high-trust environment where you can work at your peak hours.',
      bullets: [
        'Fully remote setup with flexible working hours',
        'Asynchronous communication style to minimize meetings',
        'Trust-first environment with deep work windows'
      ],
      color: 'rgba(236, 72, 153, 0.15)',
      glowColor: '236 72 153'
    },
    {
      index: '03',
      title: 'Modern Tech Stack',
      desc: 'We strictly build legacy-free applications. We work with the fastest, most modern tools available, continuously upgrading our technologies so you always work at the cutting edge of software development.',
      bullets: [
        'Zero legacy codebases. We start fresh and stay modern',
        'Vite, Next.js, Node.js, FastAPI, and Tailwind CSS',
        'AI-enhanced developer tools and optimized deployment stacks'
      ],
      color: 'rgba(56, 189, 248, 0.15)',
      glowColor: '56 189 248'
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      access_key: "086dfd1e-5bdc-4fe4-8583-2dda871c0c01",
      name: formData.name,
      email: formData.email,
      phone: `${formData.countryCode} ${formData.phone}`,
      portfolio: formData.portfolio,
      message: formData.message,
      subject: `Ontlo Speculative CV Submission from ${formData.name}`,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const resData = await response.json();
      if (resData.success) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          countryCode: '+91',
          phone: '',
          portfolio: '',
          message: ''
        });
      } else {
        alert("Submission failed: " + resData.message);
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-dark">
      {/* Blueprint Grid Lines */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Page Header */}
        <div className="text-center md:text-left mb-20">
          <ShinyText
            text="WE ARE HIRING"
            className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
            color="#52525b"
            shineColor="#ffffff"
            speed={2.5}
          />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Build the Future of Digital Products.
          </h1>
          <p className="text-white text-base sm:text-lg max-w-2xl leading-relaxed">
            We are always hiring for talented engineers and creative designers who value quality, clean code, and premium design aesthetics.
          </p>
        </div>

        {/* Positions Section Header & Notice */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24 items-start">
          <div className="lg:col-span-1">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
              Open Opportunities
            </h2>
            <p className="text-white text-xs sm:text-sm leading-relaxed font-sans">
              We update our job openings regularly. Keep an eye on this space or submit a speculative application below.
            </p>
          </div>

          <div className="lg:col-span-2">
            {/* No Open Positions Notice */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <BorderGlow
                edgeSensitivity={30}
                glowColor="147 51 234"
                backgroundColor="rgba(10, 10, 12, 0.35)"
                borderRadius={24}
                glowRadius={80}
                glowIntensity={0.6}
                coneSpread={25}
                colors={['#c084fc', '#6366f1']}
                className="w-full"
              >
                <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center gap-6 w-full relative">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white mb-2">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    No active openings at the moment
                  </h3>
                  <p className="text-white text-xs sm:text-sm max-w-xl leading-relaxed font-sans">
                    We don't have specific roles open right now, but we are always expanding and eager to connect with outstanding software engineers, UI/UX designers, and developers.
                  </p>
                  <button
                    onClick={() => {
                      if (showForm) {
                        formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        setShowForm(true);
                      }
                    }}
                    className="group flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer mt-2"
                  >
                    <span>Submit Speculative CV</span>
                    <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </BorderGlow>
            </motion.div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

            {/* Sticky Left Info */}
            <div className="lg:col-span-5 lg:sticky lg:top-36 text-left relative">
              {/* Decorative radial blur background matching the active benefit's color */}
              <div className="absolute -left-12 -top-12 w-64 h-64 rounded-full filter blur-[120px] transition-all duration-700 pointer-events-none opacity-20 lg:opacity-40"
                style={{
                  backgroundColor: openBenefit !== null ? benefits[openBenefit]?.glowColor ? `rgb(${benefits[openBenefit].glowColor})` : 'transparent' : 'transparent'
                }}
              />

              <span className="text-[10px] text-white font-bold tracking-[0.25em] uppercase block mb-3 font-sans">
                [ THE ONTLO LIFE ]
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 leading-tight">
                Why Join <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent font-sans">Ontlo</span>?
              </h2>
              <p className="text-white text-xs sm:text-sm leading-relaxed font-sans max-w-md">
                We design and build with passion, precision, and an uncompromising focus on quality. Here is what we offer to our team members to thrive.
              </p>

              {/* Dynamic Number Grid Indicator */}
              <div className="hidden lg:flex gap-4 mt-10">
                {benefits.map((b, idx) => (
                  <button
                    key={idx}
                    onClick={() => setOpenBenefit(idx)}
                    className="flex flex-col gap-1 text-left cursor-pointer group focus:outline-none"
                  >
                    <span className={`text-2xl font-bold font-sans transition-all duration-300 ${openBenefit === idx
                      ? 'text-white translate-y-[-2px]'
                      : 'text-white hover:text-white'
                      }`}>
                      {b.index}
                    </span>
                    <div className={`h-[2px] w-8 transition-all duration-300 ${openBenefit === idx ? 'bg-purple-500 w-12' : 'bg-zinc-800 group-hover:bg-zinc-700'
                      }`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Accordion Right side */}
            <div className="lg:col-span-7 flex flex-col gap-6 w-full">
              {benefits.map((b, idx) => {
                const isOpen = openBenefit === idx;
                return (
                  <div key={idx} className="w-full">
                    <BorderGlow
                      edgeSensitivity={25}
                      glowColor={b.glowColor}
                      backgroundColor="rgba(10, 10, 12, 0.45)"
                      borderRadius={20}
                      glowRadius={isOpen ? 100 : 0}
                      glowIntensity={isOpen ? 0.6 : 0}
                      className="w-full transition-all duration-300"
                    >
                      <div className="w-full text-left">
                        <button
                          type="button"
                          onClick={() => setOpenBenefit(isOpen ? null : idx)}
                          className="w-full text-left py-6 px-6 sm:px-8 flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none"
                        >
                          <div className="flex items-center gap-4 sm:gap-5">
                            <span className={`text-xs font-bold font-sans ${isOpen ? 'text-purple-400' : 'text-white'} `}>
                              {b.index}.
                            </span>
                            <span className="text-base sm:text-lg font-bold text-white font-sans">{b.title}</span>
                          </div>

                          <div className="shrink-0 text-white">
                            <motion.div
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-5 h-5 text-white hover:text-white transition-colors" />
                            </motion.div>
                          </div>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <div className="pb-8 px-6 sm:px-8 pl-10 sm:pl-[3.5rem] flex flex-col gap-5 text-left border-t border-zinc-900/60 pt-4">
                                <p className="text-white text-xs sm:text-sm leading-relaxed font-sans">
                                  {b.desc}
                                </p>

                                <ul className="flex flex-col gap-2.5">
                                  {b.bullets.map((bullet, bIdx) => (
                                    <li key={bIdx} className="flex items-start gap-2.5 text-white text-xs sm:text-sm font-sans">
                                      <span className="text-purple-500 mt-1 select-none shrink-0">•</span>
                                      <span className="leading-relaxed">{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </BorderGlow>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Speculative CV Section */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              ref={formSectionRef}
              id="speculative-cv"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="scroll-mt-32 max-w-3xl mx-auto mt-16"
            >
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                  Submit Speculative CV
                </h2>
                <p className="text-white text-xs sm:text-sm max-w-lg mx-auto leading-relaxed font-sans">
                  Leave your contact details and resume links below to join our developer network pool.
                </p>
              </div>
              <BorderGlow
                edgeSensitivity={30}
                glowColor="147 51 234"
                backgroundColor="rgba(10, 10, 12, 0.45)"
                borderRadius={24}
                glowRadius={120}
                glowIntensity={0.7}
                coneSpread={30}
                colors={['#c084fc', '#6366f1', '#38bdf8']}
                className="w-full"
              >
          <div className="p-8 md:p-10 w-full text-left relative">
            {isSubmitted ? (
              /* Success State layout */
              <div className="flex flex-col items-center justify-center text-center py-12 gap-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-2">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Application Received!</h3>
                  <p className="text-white text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-sans">
                    Thank you for your speculative CV. We have received your details and added you to our talent pool. We will reach out if a matching position becomes available.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 rounded-full bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-850 hover:border-zinc-700 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer mt-2"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              /* Form State layout */
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div>
                    <label className="text-[10px] text-white font-bold uppercase tracking-wider block mb-1 font-sans">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-zinc-800 text-white text-sm py-3 focus:border-purple-500 outline-none transition-colors placeholder:text-white"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-white font-bold uppercase tracking-wider block mb-1 font-sans">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-zinc-800 text-white text-sm py-3 focus:border-purple-500 outline-none transition-colors placeholder:text-white"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-white font-bold uppercase tracking-wider block mb-1 font-sans">Phone Number</label>
                    <div className="flex gap-4 items-end">
                      <CountryCodeSelector
                        value={formData.countryCode}
                        onChange={(val) => setFormData({ ...formData, countryCode: val })}
                        disabled={isSubmitting}
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-transparent border-b border-zinc-800 text-white text-sm py-3 focus:border-purple-500 outline-none transition-colors placeholder:text-white"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-white font-bold uppercase tracking-wider block mb-1 font-sans">Portfolio URL</label>
                    <input
                      type="url"
                      required
                      placeholder="Link to Resume or Portfolio URL"
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      className="w-full bg-transparent border-b border-zinc-800 text-white text-sm py-3 focus:border-purple-500 outline-none transition-colors placeholder:text-white"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] text-white font-bold uppercase tracking-wider block mb-1 font-sans">Tell us about yourself</label>
                    <textarea
                      rows={4}
                      placeholder="Core tech stack, experience level, and what you are looking for..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent border-b border-zinc-800 text-white text-sm py-3 focus:border-purple-500 outline-none transition-colors resize-none placeholder:text-white"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Submit CTA button */}
                <div className="flex justify-end mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-8 py-4 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Submitting Details...' : 'Submit Application'}
                    {!isSubmitting && <ArrowRight className="w-4 h-4 text-black" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </BorderGlow>
      </motion.div>
    )}
  </AnimatePresence>

      </div >

    <FAQ />
    </div >
  );
}
