import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import ShinyText from './ShinyText';
import GradualBlur from './GradualBlur';

function CountUp({ to, duration = 1.8, suffix = '' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    let animationFrameId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;
          const end = parseInt(to, 10);
          if (isNaN(end)) return;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / (duration * 1000), 1);

            // easeOutQuad easing
            const easeProgress = progress * (2 - progress);

            setCount(Math.floor(easeProgress * end));

            if (progress < 1) {
              animationFrameId = requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          animationFrameId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [to, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function Stats() {
  const stats = [
    {
      value: 100,
      suffix: '+',
      label: 'Projects Delivered'
    },
    {
      value: 30,
      suffix: '+',
      label: 'Happy Clients'
    },
    {
      value: 15,
      suffix: '+',
      label: 'Technologies Mastered'
    },
    {
      value: 4,
      suffix: '+',
      label: 'Years of Experience'
    }
  ];

  return (
    <section className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Header Area */}
          <div className="lg:col-span-4 text-left">
            <ShinyText text="OUR IMPACT" className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3" color="#52525b" shineColor="#ffffff" speed={2.5} />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Numbers that speak for us.
            </h2>
          </div>

          {/* Stats Metrics Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-4 lg:pl-10">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-start text-left border-l border-zinc-900 pl-6 lg:pl-8 py-2 first:border-none md:first:border-l"
              >
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none mb-3">
                  <ShinyText color="#ffffff" shineColor="#a1a1aa" speed={2}>
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </ShinyText>
                </span>

                {/* Metric Label */}
                <span className="text-xs sm:text-sm text-white font-medium tracking-wide">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
