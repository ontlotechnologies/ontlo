import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ShinyText from '../components/ShinyText';
import BorderGlow from '../components/BorderGlow';
import Stats from '../components/Stats';
import FAQ from '../components/FAQ';

export default function AboutPage() {
  const [activeDomain, setActiveDomain] = useState(0);

  const capabilities = [
    {
      index: '01',
      title: 'Frontend & Product Design',
      desc: 'We construct highly interactive, responsive web applications with a focus on polished typography, micro-interactions, and accessibility. We don\'t settle for template-level user experiences.',
      stack: [
        { label: 'Frameworks', val: 'Next.js, React, Vite' },
        { label: 'Styling', val: 'Tailwind CSS, Vanilla CSS, HSL Variables' },
        { label: 'Animations', val: 'Framer Motion, Canvas APIs' },
        { label: 'State / Data', val: 'Zustand, React Query, Context' }
      ],
      standards: [
        'Sub-100ms first-input-delay responsiveness',
        'Fully responsive layouts optimized for all viewport sizes',
        'Fluid glassmorphism and clean scroll-bound transitions',
        'Custom interactive hooks and reusable visual systems'
      ],
      glowColor: '168 85 247'
    },
    {
      index: '02',
      title: 'Backend & Cloud Systems',
      desc: 'We engineer highly reliable API architectures, databases, and automated deploy configurations. We prioritize schema integrity, security, and scalability from the very first request.',
      stack: [
        { label: 'Languages', val: 'Node.js, Python, TypeScript' },
        { label: 'Frameworks', val: 'FastAPI, Express.js, NestJS' },
        { label: 'Databases', val: 'PostgreSQL, Redis, MongoDB' },
        { label: 'Deployment', val: 'Docker, AWS, Google Cloud, Serverless' }
      ],
      standards: [
        'Secure API authentication patterns and route guards',
        'Optimized SQL queries and strict transactional validation',
        'Structured logging, health checks, and metrics collection',
        'Autoscaling containers and redundant backup systems'
      ],
      glowColor: '56 189 248'
    },
    {
      index: '03',
      title: 'AI Workflows & Agents',
      desc: 'We integrate advanced machine learning capabilities and large language models directly into production loops, creating autonomous agents that process data and trigger business workflows.',
      stack: [
        { label: 'ML & Orchestration', val: 'LangChain, OpenAI API, HuggingFace' },
        { label: 'Vector Stores', val: 'Pinecone, pgvector, Chroma' },
        { label: 'Data Parsing', val: 'LlamaIndex, custom Py scripts' },
        { label: 'Background Work', val: 'Celery, Redis queues, Cron' }
      ],
      standards: [
        'Semantic chunking and optimized vector search layouts',
        'Fallback loops for agent decisions and token budgets',
        'Background queue systems to prevent thread blocking',
        'Secure API integrations with strict prompt boundaries'
      ],
      glowColor: '236 72 153'
    }
  ];

  const values = [
    {
      index: '01',
      title: 'Our Mission & Drive',
      desc: 'To build exceptional software systems that empower modern businesses to automate operations, streamline overheads, and scale consistently. We believe code should solve real business friction.',
      details: 'User-centric design meets performance-driven execution.'
    },
    {
      index: '02',
      title: 'Client Partner Alignment',
      desc: 'We operate as an extension of our clients\' teams. We align our technical milestones with real-world business KPIs and growth objectives, ensuring mutual success.',
      details: 'Async transparency, outcome-based targets.'
    },
    {
      index: '03',
      title: 'Reliability & Security First',
      desc: 'We prioritize robust database architectures, secure API schemas, and highly available, autoscaling cloud infrastructure environments to endure load.',
      details: 'Secure endpoints, strict redundancy, encryption.'
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-dark">
      {/* Background blueprint lines */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Hero & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-28">
          {/* Left: Text Block */}
          <div className="lg:col-span-7 text-left">
            <ShinyText
              text="ABOUT ONTLO"
              className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
              color="#52525b"
              shineColor="#ffffff"
              speed={2.5}
            />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight font-sans">
              Engineering Excellence for Modern Brands.
            </h1>
            <p className="text-white text-sm sm:text-base max-w-xl leading-relaxed font-sans">
              We are a dedicated team of software developers and designers building scalable web platforms, POS billing apps, and automated AI workflows. We design and deploy legacy-free applications for ambitious businesses.
            </p>
          </div>

          {/* Right: Philosophy Block */}
          <div className="lg:col-span-5 text-left relative lg:mt-8">
            <div className="absolute -inset-4 bg-purple-500/5 rounded-3xl filter blur-3xl pointer-events-none" />
            <div className="p-8 md:p-10 rounded-2xl border border-zinc-850 bg-zinc-950/20 backdrop-blur-md relative">
              <blockquote className="text-white text-base sm:text-lg italic font-sans leading-relaxed mb-6">
                "We believe in code that scales, interfaces that inspire, and developer workflows powered by clean architectures and uncompromising quality."
              </blockquote>
              <div className="flex flex-col gap-1 border-t border-zinc-900/80 pt-4">
                <span className="text-white text-xs font-bold font-sans">Ontlo Technologies</span>
                <span className="text-white text-[10px] uppercase tracking-wider font-sans font-medium">Est. 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-32">
          <div className="text-center md:text-left mb-12">
            <span className="text-[10px] text-white font-bold tracking-[0.25em] uppercase block mb-3 font-sans">
              [ THE NUMBERS ]
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
              Proven Performance
            </h2>
          </div>
          <Stats />
        </div>

        {/* Capabilities / What We Do Section */}
        <div className="mb-32">
          <div className="text-center md:text-left mb-16">
            <span className="text-[10px] text-white font-bold tracking-[0.25em] uppercase block mb-3 font-sans">
              [ CAPABILITIES ]
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
              Technical Domain Focus
            </h2>
            <p className="text-white text-xs sm:text-sm max-w-xl mt-2 leading-relaxed font-sans">
              We specialize in deep vertical software domains to provide clients with modern, production-grade applications. Click on a domain to view specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left: Interactive Domain Toggles */}
            <div className="lg:col-span-5 flex flex-col gap-2.5 text-left">
              {capabilities.map((c, idx) => {
                const isActive = activeDomain === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveDomain(idx)}
                    className="w-full text-left py-4 px-5 rounded-xl transition-all duration-300 group focus:outline-none flex flex-col gap-1.5 relative overflow-hidden cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'rgba(24, 24, 27, 0.4)' : 'transparent',
                      border: isActive ? '1px solid rgba(63, 63, 70, 0.4)' : '1px solid transparent'
                    }}
                  >
                    {/* Hover border glow on active item */}
                    {isActive && (
                      <div
                        className="absolute inset-0 pointer-events-none opacity-20 filter blur-xl transition-all duration-700"
                        style={{
                          background: `radial-gradient(circle at 10% 50%, rgb(${c.glowColor}), transparent)`
                        }}
                      />
                    )}

                    <span className={`text-[9px] font-bold font-sans tracking-widest ${isActive ? 'text-purple-400' : 'text-white group-hover:text-white'
                      }`}>
                      {c.index} // DOMAIN
                    </span>
                    <h3 className={`text-base sm:text-lg font-bold font-sans transition-all duration-300 ${isActive ? 'text-white translate-x-1' : 'text-white group-hover:text-white'
                      }`}>
                      {c.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Right: Detailed Specification Panel */}
            <div className="lg:col-span-7 w-full relative">
              {/* Dynamic colored background glow behind the panel */}
              <div
                className="absolute -inset-8 rounded-3xl filter blur-[100px] transition-all duration-700 pointer-events-none opacity-10"
                style={{
                  backgroundColor: `rgb(${capabilities[activeDomain].glowColor})`
                }}
              />

              <div className="p-6 sm:p-8 rounded-2xl border border-zinc-850 bg-zinc-950/20 backdrop-blur-md relative flex flex-col gap-6 text-left">
                {/* Header & Desc */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-lg font-bold text-white font-sans">
                    {capabilities[activeDomain].title} Specs
                  </h4>
                  <p className="text-white text-xs sm:text-sm leading-relaxed font-sans">
                    {capabilities[activeDomain].desc}
                  </p>
                </div>

                {/* Tech & Standards in 2 columns on desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-zinc-900 pt-5">
                  {/* Column 1: Tech Stack */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[9px] text-white font-bold uppercase tracking-wider font-sans mb-1 block">
                      Core Technology Stack
                    </span>
                    <div className="flex flex-col gap-2.5">
                      {capabilities[activeDomain].stack.map((item, sIdx) => (
                        <div key={sIdx} className="flex flex-col gap-0.5 border-b border-zinc-900/60 pb-1.5 font-sans">
                          <span className="text-[9px] text-white font-bold tracking-wide">{item.label}</span>
                          <span className="text-xs text-white font-semibold">{item.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Standards List */}
                  <div className="flex flex-col gap-3 border-t md:border-t-0 md:border-l border-zinc-900 pt-5 md:pt-0 md:pl-6">
                    <span className="text-[9px] text-white font-bold uppercase tracking-wider font-sans mb-1 block">
                      Engineering Standards
                    </span>
                    <ul className="flex flex-col gap-2.5">
                      {capabilities[activeDomain].standards.map((std, stdIdx) => (
                        <li key={stdIdx} className="flex items-start gap-2 text-white text-xs font-sans">
                          <span className="text-purple-500 mt-1 select-none shrink-0">•</span>
                          <span className="leading-relaxed">{std}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Core Values Section */}
        <div className="mb-32">
          <div className="text-center md:text-left mb-16 relative">
            <span className="text-[10px] text-white font-bold tracking-[0.25em] uppercase block mb-3 font-sans">
              [ ONTLO FOUNDATION ]
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Our Core Values
            </h2>
            <div className="h-[2px] w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mt-4 hidden md:block" />
          </div>

          {/* Minimalist, typography-driven split layout instead of icon cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {values.map((v, index) => (
              <div key={index} className="flex flex-col text-left justify-between border-l border-zinc-850 pl-6 sm:pl-8 py-2">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-xs font-bold text-purple-400 font-sans">{v.index}.</span>
                    <h3 className="text-lg font-bold text-white font-sans">{v.title}</h3>
                  </div>
                  <p className="text-white text-xs sm:text-sm leading-relaxed font-sans mb-6">
                    {v.desc}
                  </p>
                </div>

                <div className="text-[10px] font-bold tracking-wide text-white border-t border-zinc-900/60 pt-4 font-sans">
                  {v.details}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Culture / Careers CTA */}
        <BorderGlow
          edgeSensitivity={30}
          glowColor="147 51 234"
          backgroundColor="rgba(10, 10, 12, 0.3)"
          borderRadius={24}
          glowRadius={120}
          glowIntensity={0.6}
          coneSpread={30}
          colors={['#c084fc', '#6366f1']}
          className="w-full"
        >
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-left w-full relative">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-white font-bold tracking-[0.2em] uppercase font-sans">
                [ JOIN OUR DEV NETWORK ]
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-sans leading-tight">
                Want to build with us?
              </h3>
              <p className="text-white text-xs sm:text-sm max-w-xl leading-relaxed font-sans">
                We are always expanding our developer network and eager to connect with outstanding software engineers, UI/UX designers, and front-end developers.
              </p>
            </div>

            <Link
              to="/careers"
              className="group shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Explore Careers</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </BorderGlow>

      </div>

      <FAQ />
    </div>
  );
}
