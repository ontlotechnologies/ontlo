import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ShinyText from '../components/ShinyText';
import BorderGlow from '../components/BorderGlow';
import FAQ from '../components/FAQ';

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      index: '01',
      title: 'Web Development',
      tagline: 'Next-Gen Websites & Web Apps',
      description: 'We design and build modern, high-performance web applications tailored to your business goals. From rapid SPAs to complex enterprise dashboards, we optimize for load speeds, SEO, and visual design.',
      stack: [
        { label: 'Frameworks', value: 'React, Next.js, Vite' },
        { label: 'Backend', value: 'Node.js, Express' },
        { label: 'Styling', value: 'TailwindCSS, Vanilla CSS' },
        { label: 'Deployment', value: 'Vercel, AWS, Netlify' }
      ],
      deliverables: [
        'Optimized Core Web Vitals & lighthouse scores',
        'Responsive layouts across all viewport sizes',
        'Integrated CMS and admin dashboard panels'
      ]
    },
    {
      index: '02',
      title: 'Mobile Development',
      tagline: 'Premium iOS & Android Apps',
      description: 'Turn your ideas into mobile applications. We deliver fluid, secure, and native-feeling cross-platform mobile apps using modern frameworks, focusing on animations and offline functionality.',
      stack: [
        { label: 'Cross-Platform', value: 'React Native, Flutter' },
        { label: 'Native', value: 'iOS Swift, Android Kotlin' },
        { label: 'Backend', value: 'Firebase, Supabase' },
        { label: 'Distribution', value: 'App Store, Google Play' }
      ],
      deliverables: [
        'Single codebase multi-platform deployment',
        'Smooth 60fps / 120fps UI animations',
        'Store release & review optimization'
      ]
    },
    {
      index: '03',
      title: 'Product Engineering',
      tagline: 'End-to-End Product Design',
      description: 'We help startups and enterprises prototype, architect, and deliver robust software products. From UI/UX wireframes to database architecture, we ensure your product is scalable from day one.',
      stack: [
        { label: 'Design', value: 'Figma, UI/UX Systems' },
        { label: 'Architecture', value: 'System Design, ERDs' },
        { label: 'Databases', value: 'PostgreSQL, MongoDB' },
        { label: 'Infrastructure', value: 'Docker, Microservices' }
      ],
      deliverables: [
        'Fast MVP prototyping and validation',
        'Scalable database architectures',
        'Modern UI/UX design language systems'
      ]
    },
    {
      index: '04',
      title: 'AI Solutions',
      tagline: 'Automation & Agent Integration',
      description: 'Integrate artificial intelligence into your business workflow. We build conversational bots, predictive analysis engines, and customized LLM integrations to automate operations and boost productivity.',
      stack: [
        { label: 'LLM APIs', value: 'OpenAI, Anthropic, Gemini' },
        { label: 'Orchestration', value: 'LangChain, LlamaIndex' },
        { label: 'Vector DBs', value: 'Pinecone, pgvector, Chroma' },
        { label: 'Backend', value: 'Python, FastAPI, Celery' }
      ],
      deliverables: [
        'Reduced customer support overhead',
        'Automated data parsing & extraction',
        'Context-aware conversational agents'
      ]
    },
    {
      index: '05',
      title: 'Cloud & DevOps',
      tagline: 'Automated CI/CD Pipelines',
      description: 'Build reliable and secure cloud architectures. We set up automated delivery pipelines, container orchestrations, and monitoring systems to minimize server downtime and optimize resource costs.',
      stack: [
        { label: 'Cloud', value: 'AWS, Google Cloud, Azure' },
        { label: 'Containers', value: 'Docker, Kubernetes' },
        { label: 'CI/CD', value: 'GitHub Actions, Terraform' },
        { label: 'Monitoring', value: 'Grafana, Prometheus, Sentry' }
      ],
      deliverables: [
        'Zero-downtime rolling deployments',
        'High-availability server clusters',
        'Automated cloud cost optimization'
      ]
    }
  ];

  const toggle = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-dark">
      {/* Background lines */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Hero Header — split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-24 items-end">
          <div className="lg:col-span-7 text-left">
            <ShinyText
              text="OUR CAPABILITIES"
              className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
              color="#52525b"
              shineColor="#ffffff"
              speed={2.5}
            />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-sans">
              Digital Engineering Services.
            </h1>
          </div>
          <div className="lg:col-span-5 text-left lg:text-right">
            <p className="text-white text-sm sm:text-base leading-relaxed font-sans max-w-md lg:ml-auto">
              We offer fully managed product development — taking your software vision from wireframe concepts through to cloud deployment and post-launch support.
            </p>
          </div>
        </div>

        {/* Service count bar */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] text-white font-bold tracking-[0.25em] uppercase font-sans">
            [ {services.length} Services ]
          </span>
          <span className="text-[10px] text-white font-mono">
            Click to expand
          </span>
        </div>

        {/* Services — full-width expandable rows */}
        <div className="flex flex-col mb-24">
          {services.map((service, idx) => {
            const isActive = activeService === idx;
            return (
              <div key={idx}>
                {/* Divider */}
                <div className="h-[1px] w-full bg-zinc-850" />

                {/* Row header */}
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left py-7 sm:py-8 flex items-center justify-between gap-4 sm:gap-8 group focus:outline-none cursor-pointer"
                >
                  {/* Left: index + title + tagline */}
                  <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                    <span className={`text-sm sm:text-base font-mono font-semibold tabular-nums shrink-0 transition-colors duration-300 ${isActive ? 'text-purple-400' : 'text-white group-hover:text-white'
                      }`}>
                      {service.index}
                    </span>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4 min-w-0">
                      <h2 className={`text-xl sm:text-2xl lg:text-3xl font-bold font-sans transition-colors duration-300 shrink-0 ${isActive ? 'text-white' : 'text-white group-hover:text-white'
                        }`}>
                        {service.title}
                      </h2>
                      <span className={`text-[11px] sm:text-xs font-medium tracking-wide transition-colors duration-300 hidden sm:inline ${isActive ? 'text-white' : 'text-white group-hover:text-white'
                        }`}>
                        {service.tagline}
                      </span>
                    </div>
                  </div>

                  {/* Right: toggle */}
                  <div className={`w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-400 ${isActive ? 'rotate-45' : ''
                    }`}>
                    <span className={`text-2xl font-light select-none transition-colors duration-300 ${isActive ? 'text-purple-400' : 'text-white group-hover:text-white'
                      }`}>
                      +
                    </span>
                  </div>
                </button>

                {/* Expanded content */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 sm:pb-12 pl-0 sm:pl-14 lg:pl-20">
                        {/* Description */}
                        <p className="text-white text-sm sm:text-[15px] leading-relaxed font-sans max-w-2xl mb-10">
                          {service.description}
                        </p>

                        {/* Two-column: Stack + Deliverables */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20">

                          {/* Tech Stack — table-style rows */}
                          <div>
                            <span className="text-[9px] text-white font-bold uppercase tracking-[0.2em] font-sans block mb-5">
                              Technology Stack
                            </span>
                            <div className="flex flex-col">
                              {service.stack.map((item, sIdx) => (
                                <div key={sIdx} className="flex items-baseline justify-between py-2.5 border-b border-zinc-900/50 font-sans">
                                  <span className="text-[11px] text-white font-medium tracking-wide">{item.label}</span>
                                  <span className="text-xs text-white font-semibold text-right">{item.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Deliverables */}
                          <div>
                            <span className="text-[9px] text-white font-bold uppercase tracking-[0.2em] font-sans block mb-5">
                              Key Deliverables
                            </span>
                            <div className="flex flex-col gap-3.5">
                              {service.deliverables.map((d, dIdx) => (
                                <div key={dIdx} className="flex items-start gap-3 font-sans">
                                  <span className="text-purple-500/60 text-[8px] mt-1.5 select-none shrink-0">▪</span>
                                  <span className="text-xs sm:text-sm text-white leading-relaxed">{d}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {/* Final divider */}
          <div className="h-[1px] w-full bg-zinc-850" />
        </div>

        {/* CTA Banner */}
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
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-left w-full">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-white font-bold tracking-[0.2em] uppercase font-sans">
                [ START A PROJECT ]
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-sans leading-tight">
                Have a project in mind?
              </h3>
              <p className="text-white text-xs sm:text-sm max-w-lg leading-relaxed font-sans">
                Let's discuss how our engineering team can bring your vision to life. From initial concept to production deployment.
              </p>
            </div>

            <Link
              to="/#contact"
              className="group shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </BorderGlow>

      </div>

      <FAQ />
    </div>
  );
}
