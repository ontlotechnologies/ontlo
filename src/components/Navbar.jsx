import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ShinyText from './ShinyText';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Work', href: '/work' },
  { name: 'Services', href: '/services' },
  { name: 'Process', href: '/process' },
  // { name: 'Testimonials', href: '/testimonials' },
  { name: 'About', href: '/about' },
  { name: 'Careers', href: '/careers' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      setIsOpen(false);
      const element = document.querySelector('#contact');
      if (element) {
        const navbarHeight = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img src="./ontloLogo2.PNG" className="w-24 sm:hidden md:block" alt="Ontlo Logo" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm transition-colors duration-200 ${isActive
                    ? 'font-medium border-b border-white/45 pb-0.5'
                    : 'hover:text-white'
                    }`}
                >
                  <ShinyText
                    text={link.name}
                    color={isActive ? '#ffffff' : '#a1a1aa'}
                    shineColor="#ffffff"
                    speed={2.5}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/#contact"
              onClick={handleContactClick}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-800 hover:border-zinc-500 bg-transparent text-sm font-medium transition-all duration-300 cursor-pointer"
            >
              <ShinyText text="Let's Talk" color="#ffffff" shineColor="#a1a1aa" speed={2.5} />
              <ArrowUpRight className="w-4 h-4 text-white group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>

            {/* Side Menu Circular Toggle */}
            <button
              onClick={() => setIsOpen(true)}
              className="w-10 h-10 rounded-full border border-zinc-800 hover:border-zinc-500 flex items-center justify-center transition-colors duration-300 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <Menu className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Side Slide-Over Drawer Menu */}
      <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

        {/* Drawer container */}
        <div className={`absolute top-0 right-0 h-full w-full max-w-sm bg-dark-card border-l border-zinc-900 p-8 flex flex-col justify-between transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div>
            <div className="flex items-center justify-between mb-12">
              <ShinyText text="ONTLO" className="font-bold tracking-[0.2em] text-lg" color="#ffffff" shineColor="#a1a1aa" speed={2} />
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full border border-zinc-800 hover:border-zinc-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-2xl font-medium transition-colors duration-200 flex items-center justify-between group ${isActive ? 'text-white' : 'text-white hover:text-white'
                      }`}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    <ShinyText
                      text={link.name}
                      color={isActive ? '#ffffff' : '#a1a1aa'}
                      shineColor="#ffffff"
                      speed={2}
                    />
                    <ArrowUpRight className={`w-5 h-5 transition-all ${isActive ? 'text-white' : 'text-white group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`} />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-auto">
            <div className="border-t border-zinc-900 pt-6 mb-6">
              <p className="text-white text-xs uppercase tracking-widest mb-4">Connect with us</p>
              <a href="mailto:ontlotechnologies@gmail.com" className="text-white font-medium block hover:underline mb-2">ontlotechnologies@gmail.com</a>
              <a href="tel:+919876543210" className="text-white text-sm hover:underline">+91 98765 43210</a>
            </div>
            <Link
              to="/#contact"
              onClick={handleContactClick}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <ShinyText text="Let's Build Together" color="#000000" shineColor="#555555" speed={2} />
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
