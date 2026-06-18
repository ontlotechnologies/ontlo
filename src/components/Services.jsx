import React from 'react';
import { Box, Smartphone, Layers, Sparkles, Cloud, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ShinyText from './ShinyText';
import GradualBlur from './GradualBlur';
import BorderGlow from './BorderGlow';

export default function Services() {
  const services = [
    {
      icon: <Box className="w-6 h-6 text-white" />,
      title: 'Web Development',
      description: 'High-performance websites and web apps built with modern technologies.'
    },
    {
      icon: <Smartphone className="w-6 h-6 text-white" />,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps for iOS and Android.'
    },
    {
      icon: <Layers className="w-6 h-6 text-white" />,
      title: 'Product Engineering',
      description: 'Scalable and secure digital products engineered for long-term success.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-white" />,
      title: 'AI Solutions',
      description: 'Intelligent solutions that automate, analyze and accelerate growth.'
    },
    {
      icon: <Cloud className="w-6 h-6 text-white" />,
      title: 'Cloud & DevOps',
      description: 'Reliable cloud infrastructure and DevOps practices for seamless delivery.'
    }
  ];

  return (
    <section id="services" className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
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
      <div className="absolute top-[18%] left-0 right-0 h-[1px] bg-zinc-900/30 pointer-events-none" />
      <div className="absolute bottom-[22%] left-0 right-0 h-[1px] bg-zinc-900/30 pointer-events-none" />
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-zinc-900/20 pointer-events-none hidden xl:block" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-zinc-900/20 pointer-events-none hidden xl:block" />
      <div className="absolute left-[33%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden xl:block" />
      <div className="absolute right-[33%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden xl:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <ShinyText text="WHAT WE DO" className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3" color="#52525b" shineColor="#ffffff" speed={2.5} />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-xl leading-tight">
              We turn ideas into powerful digital experiences.
            </h2>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white transition-colors self-start md:self-auto"
          >
            <ShinyText text="Explore Services" color="#ffffff" shineColor="#a1a1aa" speed={2.5} />
            <ArrowRight className="w-4 h-4 text-white group-hover:text-white transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Services Horizontal Row / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="h-full"
            >
              <BorderGlow
                className="h-full"
                edgeSensitivity={30}
                glowColor="40 80 80"
                backgroundColor="rgba(10, 10, 12, 0.4)"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated
                fillOpacity={0}
              >
                <Link to="/services" className="block h-full">
                  <div className="group relative overflow-hidden rounded-[24px] h-full min-h-[280px] bg-white/[0.02] backdrop-blur-md p-7">

                    {/* Large Background Number */}
                    <div className="absolute -top-2 right-4 text-[90px] font-bold text-white/[0.03] leading-none select-none">
                      0{index + 1}
                    </div>

                    {/* Hover Glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/[0.04] blur-3xl" />
                    </div>

                    {/* Top Area */}
                    <div className="relative z-10 flex flex-col h-full">

                      {/* Service Label */}
                      <span className="text-[11px] tracking-[0.25em] uppercase text-white mb-3">
                        Service
                      </span>

                      {/* Title */}
                      <h3 className="text-xl font-semibold text-white mb-4 leading-tight">
                        <ShinyText
                          text={service.title}
                          color="#ffffff"
                          shineColor="#d4d4d8"
                          speed={3}
                        />
                      </h3>

                      {/* Description */}
                      <p className="text-white text-sm leading-relaxed">
                        {service.description}
                      </p>

                      {/* Spacer */}
                      <div className="flex-1" />

                      {/* Bottom */}
                      <div className="mt-8 flex items-center justify-between">
                        <div className="h-px w-full bg-zinc-800 relative overflow-hidden">
                          <div className="absolute left-0 top-0 h-full w-0 bg-white/30 transition-all duration-500 group-hover:w-full" />
                        </div>

                        <ArrowRight
                          size={18}
                          className="ml-4 text-white group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
                        />
                      </div>

                    </div>
                  </div>
                </Link>
              </BorderGlow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
