import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { countries } from 'countries-list';
import ShinyText from './ShinyText';
import GradualBlur from './GradualBlur';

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

function CountryCodeSelector({ value, onChange }) {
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
    <div ref={containerRef} className="relative shrink-0 w-24 border-b border-zinc-800 py-3 select-none">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full cursor-pointer text-white text-sm focus:outline-none"
      >
        <span>{value}</span>
        <ChevronDown className="w-4 h-4 text-white" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-zinc-950/95 border border-zinc-800/80 rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-lg flex flex-col">
          <input
            type="text"
            placeholder="Search country or code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 bg-transparent text-xs text-white placeholder-zinc-600 border-b border-zinc-900 focus:outline-none w-full"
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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    countryCode: '+91',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Listen for prefill event from project arrow clicks
  useEffect(() => {
    const handlePrefill = (e) => {
      const { project } = e.detail;
      if (project) {
        setFormData(prev => ({
          ...prev,
          message: `Hi, I'm interested in a project similar to "${project}". I'd like to discuss how we can build something like this together.`
        }));
      }
    };
    window.addEventListener('prefill-contact', handlePrefill);
    return () => window.removeEventListener('prefill-contact', handlePrefill);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare Web3Forms payload
    const payload = {
      access_key: "086dfd1e-5bdc-4fe4-8583-2dda871c0c01", // Replace with your Form Access Key
      name: formData.name,
      email: formData.email,
      projectType: formData.projectType,
      phone: `${formData.countryCode} ${formData.phone}`,
      message: formData.message,
      subject: `New Ontlo Contact Form Submission from ${formData.name}`,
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
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            projectType: '',
            countryCode: '+91',
            phone: '',
            message: ''
          });
        }, 4000);
      } else {
        alert("Submission failed: " + resData.message);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to send message. Please verify your connection.");
    }
  };

  const projectTypes = [
    'Web Development',
    'Mobile Application',
    'Product Engineering',
    'AI Solutions',
    'Cloud & DevOps'
  ];

  return (
    <section id="contact" className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
      {/* Gradual blur transition at the top */}
      <GradualBlur
        target="parent"
        position="top"
        height="6rem"
        strength={3}
        divCount={5}
        curve="bezier"
        exponential={true}
        opacity={1}
      />
      {/* Bottom mesh line wave simulation */}
      <div className="absolute bottom-0 left-0 w-full h-48 opacity-10 pointer-events-none z-0">
        <svg viewBox="0 0 1440 200" fill="none" className="w-full h-full text-white">
          <path d="M0,100 C240,150 480,50 720,100 C960,150 1200,50 1440,100" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
          <path d="M0,120 C240,170 480,70 720,120 C960,170 1200,70 1440,120" stroke="currentColor" strokeWidth="1" />
          <path d="M0,140 C240,190 480,90 720,140 C960,190 1200,90 1440,140" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Left Column Information */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <ShinyText text="LET'S CONNECT" className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3" color="#52525b" shineColor="#ffffff" speed={2.5} />
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-6 max-w-sm">
                Let's build something extraordinary.
              </h2>
              <p className="text-base text-white leading-relaxed mb-12 max-w-sm">
                Have a project in mind? Let's discuss how we can help you bring it to life.
              </p>
            </div>

            {/* Direct Contacts Info */}
            <div className="flex flex-col gap-6 mt-auto">
              <a href="mailto:ontlotechnologies@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-zinc-800 group-hover:border-zinc-500 flex items-center justify-center text-white group-hover:text-white transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-white uppercase tracking-widest block font-bold mb-0.5">Email Us</span>
                  <ShinyText text="ontlotechnologies@gmail.com" className="text-white text-base font-semibold group-hover:underline cursor-pointer" color="#ffffff" shineColor="#a1a1aa" speed={2.5} />
                </div>
              </a>

              <a href="tel:+919876543210" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-zinc-800 group-hover:border-zinc-500 flex items-center justify-center text-white group-hover:text-white transition-all duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-white uppercase tracking-widest block font-bold mb-0.5">Call Us</span>
                  <ShinyText text="+91 77368 07013" className="text-white text-base font-semibold group-hover:underline cursor-pointer" color="#ffffff" shineColor="#a1a1aa" speed={2.5} />
                </div>
              </a>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 rounded-3xl border-zinc-800 text-center flex flex-col items-center justify-center min-h-[400px]"
              >
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black mb-6">
                  <ArrowRight className="w-6 h-6 transform -rotate-45" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-white text-sm max-w-xs">Thank you for reaching out. We will get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                {/* Row 1: Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col items-start w-full">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="custom-input"
                    />
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="custom-input"
                    />
                  </div>
                </div>

                {/* Row 2: Project Type and Phone Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col items-start w-full relative">
                    <select
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="custom-select"
                    >
                      <option value="" disabled>Project Type</option>
                      {projectTypes.map(type => (
                        <option key={type} value={type} className="bg-zinc-950 text-white">{type}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-white absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <div className="flex flex-col items-start w-full">
                    <div className="flex gap-3 w-full relative">
                      <CountryCodeSelector
                        value={formData.countryCode}
                        onChange={(val) => setFormData({ ...formData, countryCode: val })}
                      />

                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="custom-input flex-grow"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3: Message */}
                <div className="flex flex-col items-start w-full">
                  <span className="text-[10px] text-white uppercase tracking-widest font-bold mb-1">Your Message</span>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 transition-colors duration-300 resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="group flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full border border-zinc-800 hover:border-zinc-500 bg-transparent text-sm font-semibold transition-all duration-300"
                  >
                    <ShinyText text="Send Message" color="#ffffff" shineColor="#a1a1aa" speed={2} />
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:scale-105">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
