import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code, ExternalLink, Calendar, Layers } from 'lucide-react';
import ShinyText from '../components/ShinyText';
import BorderGlow from '../components/BorderGlow';
import GradualBlur from '../components/GradualBlur';
import FAQ from '../components/FAQ';

export default function Work() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: '01',
      title: 'TableTap',
      category: 'pos',
      categoryLabel: 'QR Ordering & POS Billing Platform',
      description: 'A contactless QR-code-based menu card ordering and real-time cloud POS restaurant billing system.',
      thumbnail: './tableTap.png',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'TailwindCSS'],
      year: '2025',
    },
    {
      id: '02',
      title: 'UniBot AI Chatbot',
      category: 'ai',
      categoryLabel: 'Intelligent Chatbot & Automation',
      description: 'An intelligent automated agent that answers customer inquiries, resolves requests, and boosts engagement.',
      thumbnail: '/unibot.png',
      tech: ['Next.js', 'Python', 'OpenAI API', 'FastAPI', 'PostgreSQL'],
      year: '2025',
    },
    {
      id: '03',
      title: 'Ecommerce Platform',
      category: 'web',
      categoryLabel: 'Modern Web Application',
      description: 'A high-performance modern digital storefront featuring responsive product catalogs and secure checkout checkouts.',
      thumbnail: '/ecommerce.png',
      tech: ['React', 'Redux', 'Vite', 'Stripe API', 'Express'],
      year: '2024',
    },
    {
      id: '04',
      title: 'Hotel Booking System',
      category: 'web',
      categoryLabel: 'Enterprise Web Application',
      description: 'An advanced room reservation manager featuring dynamic pricing calendar timelines and check-in dashboards.',
      thumbnail: '/hotel.png',
      tech: ['React', 'GSAP', 'TailwindCSS', 'Firebase', 'Chart.js'],
      year: '2024',
    }
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-dark">
      {/* Background patterns */}
      <div className="absolute left-[10%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />
      <div className="absolute right-[10%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Page Header */}
        <div className="text-center md:text-left mb-16">
          <ShinyText
            text="OUR PORTFOLIO"
            className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
            color="#52525b"
            shineColor="#ffffff"
            speed={2.5}
          />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Selected Work.
          </h1>
          <p className="text-white text-base sm:text-lg max-w-2xl leading-relaxed">
            Explore our curated list of high-impact products and platforms designed and built by our engineering team.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center md:justify-start">
          {['all', 'pos', 'ai', 'web'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${filter === cat
                ? 'bg-white text-black border-white'
                : 'bg-zinc-950/20 text-white border-zinc-800 hover:border-zinc-600 hover:text-white'
                }`}
            >
              {cat === 'pos' ? 'POS & Retail' : cat === 'ai' ? 'AI & Automation' : cat === 'web' ? 'Web Apps' : 'All Projects'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group"
            >
              <BorderGlow
                edgeSensitivity={25}
                glowColor="147 51 234"
                backgroundColor="rgba(10, 10, 12, 0.4)"
                borderRadius={20}
                glowRadius={80}
                glowIntensity={0.8}
                coneSpread={30}
                colors={['#c084fc', '#6366f1', '#38bdf8']}
                className="h-full cursor-pointer"
              >
                <div className="p-6 flex flex-col justify-between h-full w-full text-left relative">

                  {/* Image container */}
                  <div className="w-full h-48 sm:h-64 relative rounded-xl overflow-hidden border border-zinc-900 bg-zinc-950 flex items-center justify-center mb-6">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                  </div>

                  {/* Text details */}
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">
                      {project.categoryLabel}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-white uppercase tracking-widest font-mono">
                      <Calendar className="w-3 h-3" /> {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-white text-xs sm:text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech chips */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-zinc-900/80">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-white font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                </div>
              </BorderGlow>
            </motion.div>
          ))}
        </div>

      </div>

      <FAQ />
    </div>
  );
}
