import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowRight } from 'lucide-react';
import ShinyText from './ShinyText';

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const location = useLocation();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleContactClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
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
    }
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: <LinkedinIcon className="w-4 h-4" />, href: 'https://linkedin.com' },
    { name: 'X', icon: <TwitterIcon className="w-4 h-4" />, href: 'https://twitter.com' },
    { name: 'Instagram', icon: <InstagramIcon className="w-4 h-4" />, href: 'https://instagram.com' },
  ];

  const columns = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact', href: '/#contact', isContact: true },
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Web Development', href: '/services' },
        { name: 'Mobile Development', href: '/services' },
        { name: 'Product Engineering', href: '/services' },
        { name: 'AI Solutions', href: '/services' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Case Studies', href: '/work' },
        { name: 'FAQs', href: '/#' },
        { name: 'Privacy Policy', href: '/#' },
      ]
    }
  ];

  return (
    <footer className="relative border-t border-zinc-900 bg-dark-card py-20 overflow-hidden">
      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Main Footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">

          {/* Company branding column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            <Link to="/" onClick={handleScrollToTop} className="flex items-center gap-2 group">
              <img src="./ontloLogo.png" className="w-20" alt="Ontlo Logo" />
            </Link>
            <p className="text-sm text-white max-w-xs leading-relaxed font-sans">
              Building digital products that create impact and drive the future.
            </p>
            {/* Social Icons row */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-zinc-850 hover:border-zinc-500 flex items-center justify-center text-white hover:text-white transition-all duration-300 bg-zinc-950/20"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links columns */}
          {columns.map((column) => (
            <div key={column.title} className="lg:col-span-2 text-left">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
                <ShinyText text={column.title} color="#ffffff" shineColor="#a1a1aa" speed={3} />
              </h4>
              <ul className="flex flex-col gap-4">
                {column.links.map((link) => (
                  <li key={link.name}>
                    {link.isContact ? (
                      <Link
                        to={link.href}
                        onClick={handleContactClick}
                        className="text-sm text-white hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-sm text-white hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom copyright details row */}
        <div className="flex mb-10 flex-col sm:flex-row items-center justify-between pt-8 border-t border-zinc-900 gap-4">
          <span className="text-xs text-white font-medium">
            © {new Date().getFullYear()} Ontlo Technologies. All rights reserved.
          </span>
          <button
            onClick={handleScrollToTop}
            className="group flex items-center gap-2 text-xs font-semibold text-white hover:text-white transition-colors cursor-pointer"
          >
            <ShinyText text="Back to top" color="#71717a" shineColor="#ffffff" speed={3} />
            <div className="w-8 h-8 rounded-full border border-zinc-850 group-hover:border-zinc-500 flex items-center justify-center transition-all">
              <ArrowUp className="w-3.5 h-3.5 text-white group-hover:text-white" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
