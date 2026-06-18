import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SideTracker() {
  const sections = [
    { id: '#home', label: '01', name: 'Home' },
    { id: '#services', label: '02', name: 'Services' },
    { id: '#process', label: '03', name: 'Process' },
    { id: '#work', label: '04', name: 'Selected Work' },
    { id: '#testimonials', label: '05', name: 'Testimonials' },
    { id: '#about', label: '06', name: 'About' },
    { id: '#contact', label: '07', name: 'Contact' }
  ];

  const [activeSection, setActiveSection] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      // Offset position calculation to active sections
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.querySelector(sections[i].id);
        if (element) {
          const offsetTop = element.offsetTop;
          if (scrollPosition >= offsetTop) {
            setActiveSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once initially
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed left-6 lg:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-6 z-40 select-none">
      {/* Current Active Section Index */}
      <div className="h-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeSection}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="text-white text-xs font-bold font-mono tracking-wider"
          >
            {sections[activeSection].label}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Progress Bar Line */}
      <div className="w-[1px] h-24 bg-zinc-900 relative">
        <motion.div
          className="absolute top-0 left-0 w-full bg-zinc-400"
          animate={{ height: `${((activeSection + 1) / sections.length) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Dots List */}
      <div className="flex flex-col gap-4">
        {sections.map((sect, idx) => (
          <div
            key={sect.id}
            className="relative flex items-center group cursor-pointer"
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={(e) => handleScrollTo(e, sect.id)}
          >
            {/* Tooltip Label (reveals on dot hover) */}
            <AnimatePresence>
              {hoveredIdx === idx && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="absolute left-8 bg-[#0a0a0c] border border-zinc-800 text-white text-[10px] font-semibold tracking-wider py-1 px-2.5 rounded-md whitespace-nowrap shadow-lg pointer-events-none"
                >
                  {sect.name}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Circular trigger indicator */}
            <div className="w-5 h-5 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: idx === activeSection ? 1.4 : 1,
                  backgroundColor: idx === activeSection ? '#ffffff' : '#27272a'
                }}
                className={`rounded-full transition-colors duration-300 ${idx === activeSection
                    ? 'w-1.5 h-1.5'
                    : 'w-1 h-1 group-hover:bg-zinc-400'
                  }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
