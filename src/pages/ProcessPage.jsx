import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Search, PenTool, Code, Rocket, TrendingUp, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import ShinyText from '../components/ShinyText';
import BorderGlow from '../components/BorderGlow';
import FAQ from '../components/FAQ';

export default function ProcessPage() {
  const containerRef = useRef(null);

  const steps = [
    {
      number: '01',
      phase: 'Phase 01',
      title: 'Discover & Strategize',
      description: 'We kick off with comprehensive research sessions. We analyze your requirements, identify bottlenecks, research competitors, and define user personas. This establishes a clear engineering blueprint and roadmap.',
      deliverables: ['Product Requirement Document (PRD)', 'Competitive Analysis report', 'Technical feasibility study'],
      glow: 'from-purple-600/20 to-purple-800/10'
    },
    {
      number: '02',
      phase: 'Phase 02',
      title: 'UI/UX & Architecture Design',
      description: 'We structure wireframes, interactive clickable prototypes, and define the style guide. In parallel, our engineering architects design the system schema, choosing database layouts and API architectures.',
      deliverables: ['Clickable Figma Prototypes', 'Database Schema designs', 'Visual Style guide'],
      glow: 'from-pink-600/20 to-pink-800/10'
    },
    {
      number: '03',
      phase: 'Phase 03',
      title: 'Agile Software Development',
      description: 'Our developers begin the sprint-based implementation. We hold regular standups and provide test staging builds. We prioritize clean code, test-driven logic, responsive UI layouts, and security standards.',
      deliverables: ['Staging deployment updates', 'Clean Git repository setup', 'Unit test coverage metrics'],
      glow: 'from-sky-600/20 to-sky-800/10'
    },
    {
      number: '04',
      phase: 'Phase 04',
      title: 'QA & Deployment',
      description: 'We execute thorough QA checks across devices and browsers. Once approved, we launch your site or application using automated CI/CD deployment channels with zero-downtime server setups.',
      deliverables: ['QA cross-device report', 'Production release notes', 'CI/CD pipeline scripts'],
      glow: 'from-emerald-600/20 to-emerald-800/10'
    },
    {
      number: '05',
      phase: 'Phase 05',
      title: 'Maintenance & Scale',
      description: 'Post-launch, we support you with regular updates, performance monitors, bug fixes, and feature expansions to ensure your digital platform stays modern, secure, and fast.',
      deliverables: ['Monthly health check summaries', 'SLA support response logs', 'Scaling resource optimizations'],
      glow: 'from-amber-600/20 to-amber-800/10'
    }
  ];

  // Scroll Progress calculations for line fill
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleYSpring = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-dark">
      {/* Background blueprint elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[500px] bg-radial-glow pointer-events-none z-0" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Page Header */}
        <div className="text-center md:text-left mb-24 max-w-3xl">
          <ShinyText
            text="OUR TIMELINE"
            className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-4 font-mono"
            color="#71717a"
            shineColor="#ffffff"
            speed={2.5}
          />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-none">
            A Structured Process.
          </h1>
          <p className="text-white text-sm sm:text-base lg:text-lg leading-relaxed font-sans">
            We merge software engineering principles with agile workflows to take your ideas from research maps to highly scalable production environments.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative py-12">

          {/* Connecting vertical line (Desktop - Center, Mobile - Left) */}
          <div className="absolute left-[31px] lg:left-1/2 top-4 bottom-4 w-[2px] bg-zinc-900 -translate-x-1/2 z-0">
            {/* Scroll-Linked Fill Line */}
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-purple-500 via-pink-500 to-sky-400 origin-top h-full"
              style={{ scaleY: scaleYSpring }}
            />
          </div>

          {/* Steps List */}
          <div className="flex flex-col gap-24 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.title}
                  className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-0 relative justify-between"
                >

                  {/* Left Column / Card */}
                  <div className={`w-full lg:w-[calc(50%-48px)] pl-16 lg:pl-0 flex items-stretch ${isEven ? 'order-1 lg:order-1' : 'order-1 lg:order-3'
                    }`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="w-full h-full"
                    >
                      <BorderGlow
                        edgeSensitivity={25}
                        glowColor="147 51 234"
                        backgroundColor="rgba(10, 10, 12, 0.45)"
                        borderRadius={24}
                        glowRadius={100}
                        glowIntensity={0.7}
                        coneSpread={30}
                        colors={['#c084fc', '#6366f1', '#38bdf8']}
                        className="h-full w-full"
                      >
                        <div className="p-8 flex flex-col justify-between h-full w-full text-left relative overflow-hidden">
                          {/* Inner gradient glow backing */}
                          <div className={`absolute -right-12 -top-12 w-48 h-48 rounded-full bg-gradient-to-br ${step.glow} blur-3xl pointer-events-none`} />

                          <div>
                            {/* Phase & Time Header */}
                            <div className="flex items-center justify-between mb-6">
                              <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] uppercase font-mono tracking-widest text-purple-400 font-bold">
                                {step.phase}
                              </span>
                            </div>

                            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 tracking-wide">
                              {step.title}
                            </h2>
                            <p className="text-white text-xs sm:text-sm leading-relaxed font-sans">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </BorderGlow>
                    </motion.div>
                  </div>

                  {/* Center Node Column */}
                  <div className="absolute left-[31px] lg:left-1/2 top-0 bottom-0 w-0 lg:w-24 -translate-x-1/2 flex items-start justify-center pt-8 z-20">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-16 h-16 rounded-full bg-zinc-950 border-2 border-zinc-900 flex items-center justify-center relative shadow-[0_0_30px_rgba(0,0,0,0.9)]"
                    >
                      {/* Active glow pulse effect */}
                      <div className="absolute inset-0 rounded-full border border-purple-500/30 animate-ping pointer-events-none opacity-40" />

                      <span className="text-white text-lg font-bold font-mono tracking-wider relative z-10 flex flex-col items-center justify-center">
                        {step.number}
                      </span>
                    </motion.div>
                  </div>

                  {/* Right Column / Deliverables */}
                  <div className={`w-full lg:w-[calc(50%-48px)] pl-16 lg:pl-0 flex items-center ${isEven ? 'order-2 lg:order-3' : 'order-2 lg:order-1'
                    }`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="w-full max-w-md bg-zinc-950/40 border border-zinc-900/80 rounded-2xl p-6 relative backdrop-blur-md text-left shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    >
                      <h4 className="text-[10px] uppercase tracking-widest text-white font-bold mb-4 font-mono flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-purple-400" />
                        Phase Deliverables
                      </h4>
                      <div className="flex flex-col gap-3">
                        {step.deliverables.map((item, i) => (
                          <div key={i} className="flex items-start gap-3 group">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                            <span className="text-xs sm:text-sm text-white leading-relaxed font-sans group-hover:text-white transition-colors duration-200">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>

      <FAQ />
    </div>
  );
}

