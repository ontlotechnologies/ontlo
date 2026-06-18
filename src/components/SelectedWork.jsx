import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import MagicBento from './MagicBento';
import ShinyText from './ShinyText';
import GradualBlur from './GradualBlur';

export default function SelectedWork() {
  const projects = [
    {
      id: '01',
      title: 'TableTap',
      category: 'QR Ordering & POS Billing Platform',
      description: 'A contactless QR-code-based menu card ordering and real-time cloud POS restaurant billing system.',
      thumbnail: './tableTap.png'
    },
    {
      id: '02',
      title: 'UniBot AI Chatbot',
      category: 'Intelligent Chatbot & Automation',
      description: 'An intelligent automated agent that answers customer inquiries, resolves requests, and boosts engagement.',
      thumbnail: '/unibot.png'
    },
    {
      id: '03',
      title: 'Ecommerce',
      category: 'Web Application',
      description: 'A high-performance modern digital storefront featuring responsive product catalogs and secure checkout checkouts.',
      thumbnail: '/ecommerce.png'
    },
    {
      id: '04',
      title: 'Hotel & Resort Booking System',
      category: 'Web Application',
      description: 'An advanced room reservation manager featuring dynamic pricing calendar timelines and check-in dashboards.',
      thumbnail: '/hotel.png'
    }
  ];

  const bentoProjects = projects.map(project => {
    let className = '';

    if (project.id === '01') {
      className = 'magic-bento-card--large';
    } else if (project.id === '02') {
      className = 'magic-bento-card--medium-wide';
    } else if (project.id === '03') {
      className = 'magic-bento-card--medium-wide';
    } else if (project.id === '04') {
      className = 'magic-bento-card--full-width';
    }

    return {
      id: project.id,
      title: project.title,
      description: project.description,
      label: project.category,
      className: className,
      mockup: (
        <div className="w-full h-full min-h-[180px] relative rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-950 flex items-center justify-center group-hover:border-zinc-700 transition-colors">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ),
      color: '#0a0a0c'
    };
  });

  return (
    <section id="work" className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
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
      {/* Background Thin blueprint lines */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-zinc-900/30 -translate-x-1/2 pointer-events-none hidden md:block" />
      <div className="absolute top-[35%] left-0 right-0 h-[1px] bg-zinc-900/30 pointer-events-none" />
      <div className="absolute top-[68%] left-0 right-0 h-[1px] bg-zinc-900/30 pointer-events-none" />
      <div className="absolute left-[6%] top-0 bottom-0 w-[1px] bg-zinc-900/15 pointer-events-none hidden xl:block" />
      <div className="absolute right-[6%] top-0 bottom-0 w-[1px] bg-zinc-900/15 pointer-events-none hidden xl:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <ShinyText text="SELECTED WORK" className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3" color="#52525b" shineColor="#ffffff" speed={2.5} />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-xl leading-tight">
              Digital products we're proud of.
            </h2>
          </div>

          <a
            href="#work"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white transition-colors self-start md:self-auto"
          >
            <ShinyText text="View All Projects" color="#ffffff" shineColor="#a1a1aa" speed={2.5} />
            <ArrowRight className="w-4 h-4 text-white group-hover:text-white transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <MagicBento
            items={bentoProjects}
            textAutoHide={false}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={false}
            enableMagnetism={false}
            clickEffect={true}
            spotlightRadius={350}
            particleCount={10}
            glowColor="132, 0, 255"
            onArrowClick={(card) => {
              const contactEl = document.getElementById('contact');
              if (contactEl) {
                const navbarHeight = 80;
                const top = contactEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({ top, behavior: 'smooth' });
              }
              // Dispatch event so Contact form can pre-fill the message
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('prefill-contact', {
                  detail: { project: card.title }
                }));
              }, 600);
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
