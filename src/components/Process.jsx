import React, { useRef, useState, useEffect } from 'react';
import { Search, PenTool, Code, Rocket, TrendingUp } from 'lucide-react';
import { motion, useScroll } from 'framer-motion';
import ShinyText from './ShinyText';
import GradualBlur from './GradualBlur';

export default function Process() {
  const steps = [
    {
      icon: <Search className="w-5 h-5" />,
      title: 'Discover',
      description: 'We understand your goals, challenges and users.'
    },
    {
      icon: <PenTool className="w-5 h-5" />,
      title: 'Design',
      description: 'We craft intuitive designs that engage and convert.'
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: 'Develop',
      description: 'We build scalable, secure and robust solutions.'
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      title: 'Deploy',
      description: 'We launch with precision and ensure everything works smoothly.'
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Scale',
      description: 'We help you grow, optimize and stay ahead.'
    }
  ];

  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll Progress calculations for line fill
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Calculate active step based on scroll viewport intersection
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const stepElements = containerRef.current.querySelectorAll('.step-item');

      const viewportCenter = window.innerHeight / 2;
      let closestIdx = 0;
      let closestDistance = Infinity;

      stepElements.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(elementCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveStep(closestIdx);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial computation
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="process" className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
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
      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-left mb-20">
          <ShinyText text="OUR PROCESS" className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3" color="#52525b" shineColor="#ffffff" speed={2.5} />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-md leading-tight">
            A clear process. Proven results.
          </h2>
        </div>

        {/* ================= DESKTOP HORIZONTAL TIMELINE ================= */}
        <div className="relative hidden lg:block">
          {/* Connecting Line - Desktop Only */}
          <div className="absolute top-10 left-12 right-12 h-[1px] bg-zinc-900 z-0">
            {/* Animated line progress overlay */}
            <motion.div
              className="h-full bg-gradient-to-r from-zinc-800 via-zinc-400 to-zinc-800"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-5 gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Circle Container */}
                <div className="relative flex items-center justify-center mb-6">
                  {/* Outer circle glow ring */}
                  <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 group-active:bg-white/5 group-hover:scale-125 group-active:scale-125 transition-all duration-500 blur-md" />

                  {/* Circular step container */}
                  <div className="w-20 h-20 rounded-full border border-zinc-800 group-hover:border-zinc-500 group-active:border-zinc-500 bg-dark-card flex items-center justify-center text-white group-hover:text-white group-active:text-white transition-all duration-300 relative z-10 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                    {step.icon}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-lg font-bold tracking-wide mb-3 relative group-hover:text-white group-active:text-white transition-colors duration-300">
                  <ShinyText text={step.title} color="#ffffff" shineColor="#a1a1aa" speed={3} />
                </h3>

                {/* Step Description */}
                <p className="text-sm text-white leading-relaxed max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= MOBILE VERTICAL TIMELINE ================= */}
        <div ref={containerRef} className="relative lg:hidden block max-w-md mx-auto pl-2 text-left">

          {/* Background vertical track line */}
          <div className="absolute top-8 bottom-8 left-8 w-[1px] bg-zinc-900/80 z-0" />

          {/* Vertical Scroll Progress line */}
          <div className="absolute top-8 bottom-8 left-8 w-[1px] z-0">
            <motion.div
              className="w-full h-full bg-gradient-to-b from-zinc-800 via-white to-zinc-800 origin-top"
              style={{ scaleY: scrollYProgress }}
            />
          </div>

          {/* Vertical Steps list */}
          <div className="flex flex-col gap-12 relative z-10">
            {steps.map((step, index) => {
              const isCurrent = index === activeStep;
              const isPassed = index <= activeStep;

              return (
                <div key={step.title} className="flex items-start gap-6 group step-item">

                  {/* Step Circle on the left */}
                  <div className="relative flex-shrink-0">
                    {/* Outer circle glow ring - lights up when active */}
                    <motion.div
                      animate={{
                        opacity: isCurrent ? 0.8 : 0
                      }}
                      className="absolute inset-0 rounded-full bg-white/5 blur-md pointer-events-none"
                    />

                    {/* Circular container */}
                    <motion.div
                      animate={{
                        borderColor: isPassed ? '#ffffff' : '#18181b',
                        color: isPassed ? '#ffffff' : '#52525b'
                      }}
                      className="w-16 h-16 rounded-full border bg-dark-card flex items-center justify-center transition-all duration-300 relative z-10 shadow-lg"
                    >
                      {step.icon}
                    </motion.div>
                  </div>

                  {/* Step details on the right - highlights when scroll matches */}
                  <motion.div
                    animate={{
                      opacity: isPassed ? 1 : 0.4
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex flex-col justify-center pt-2 text-left"
                  >
                    <h3 className={`text-lg font-bold tracking-wide mb-1 transition-colors duration-350 ${isPassed ? 'text-white' : 'text-white'
                      }`}>
                      <ShinyText text={step.title} color={isPassed ? '#ffffff' : '#71717a'} shineColor="#ffffff" speed={3} disabled={!isPassed} />
                    </h3>
                    <p className={`text-sm leading-relaxed max-w-[280px] transition-colors duration-350 ${isPassed ? 'text-white' : 'text-white'
                      }`}>
                      {step.description}
                    </p>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
