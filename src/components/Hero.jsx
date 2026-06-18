import React from 'react';
import { ArrowRight, Globe, Sparkles, Database, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import ShinyText from './ShinyText';


export default function Hero() {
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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-between pt-28 pb-16 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: 'url(/ontloHero.png)' }}
    >
      {/* Mesh Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left lg:pl-10">
          {/* Subheading Badge */}


          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6 max-w-xl"
          >
            Building the future, <br />
            <ShinyText text="Engineering tomorrow." className="text-gradient" color="#ffffff" shineColor="#a1a1aa" speed={2} />
          </motion.h1>

          {/* Paragraph description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-white max-w-lg leading-relaxed mb-10"
          >
            <ShinyText text="We design, develop and scale digital products that drive real impact and business growth." color="#a1a1aa" shineColor="#ffffff" speed={3} />
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="group flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors"
            >
              <ShinyText text="Let's Build Together" color="#000000" shineColor="#555555" speed={2.2} />
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#work"
              onClick={(e) => handleScrollTo(e, '#work')}
              className="group flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-transparent hover:bg-zinc-900/50 text-white font-medium text-sm border border-zinc-900 hover:border-zinc-800 transition-all"
            >
              <ShinyText text="View Our Work" color="#ffffff" shineColor="#a1a1aa" speed={2.5} />
              <ArrowRight className="w-4 h-4 text-white group-hover:text-white transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>

        {/* Right Graphical Column (containing floating badges aligned over the background image) */}

      </div>

      {/* Bottom Center Scroll to Explore mouse animation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <a
          href="#services"
          onClick={(e) => handleScrollTo(e, '#services')}
          className="flex flex-col items-center gap-2 cursor-pointer group"
        >
          {/* Animated mouse scroll container */}
          <div className="w-6 h-10 rounded-full border-2 border-zinc-800 group-hover:border-zinc-500 flex justify-center p-1.5 transition-colors duration-300">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full bg-white"
            />
          </div>
          <ShinyText text="Scroll to explore" className="text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors" color="#71717a" shineColor="#ffffff" speed={3} />
        </a>
      </div>


    </section>
  );
}
