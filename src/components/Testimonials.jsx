import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import BorderGlow from './BorderGlow';
import ShinyText from './ShinyText';
import GradualBlur from './GradualBlur';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Lali KA',
      role: 'CTO',
      company: 'Maadhaly',
      text: 'Ontlo delivered our Ecommerce website ahead of schedule. The engineering quality and attention to detail was exceptional.',
      initials: 'LA',
      rating: 5,
    },

    {
      name: 'Pyari Lal',
      role: 'Founder',
      company: 'Pyari Seafoods and Export',
      text: 'Their design execution is unmatched. The site is lightning fast and our conversion rates are increased.',
      initials: 'PL',
      rating: 5,
    },
    {
      name: 'Anaswara Lal',
      role: 'CEO',
      company: 'Maadhaly',
      text: 'Partnering with Ontlo helped us to  build our Ecommerce website seamlessly. Truly top-tier product design and execution.',
      initials: 'AL',
      rating: 5,
    },
  ];

  // Repeat testimonials 3 times for seamless infinite loop (length 9)
  const repeatedTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  const [visibleCards, setVisibleCards] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(testimonials.length); // Starts at middle set (index 3)
  const [isSnapping, setIsSnapping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const handleAnimationComplete = () => {
    const N = testimonials.length;
    if (currentIndex >= 2 * N) {
      setIsSnapping(true);
      setCurrentIndex(currentIndex - N);
    } else if (currentIndex < N) {
      setIsSnapping(true);
      setCurrentIndex(currentIndex + N);
    }
  };

  // Reset snapping transition on next render cycle
  useEffect(() => {
    if (isSnapping) {
      setIsSnapping(false);
    }
  }, [isSnapping]);

  // Auto-play when not hovered
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, currentIndex]);

  // Touch and Mouse swipe tracking for native drag-like feel
  const dragStartX = useRef(0);
  const isDragging = useRef(false);

  const handleDragStart = (clientX) => {
    dragStartX.current = clientX;
    isDragging.current = true;
  };

  const handleDragEnd = (clientX) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const diffX = clientX - dragStartX.current;
    if (diffX > 50) {
      handlePrev();
    } else if (diffX < -50) {
      handleNext();
    }
  };

  return (
    <section id="testimonials" className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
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

      {/* Grid line patterns */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/20 pointer-events-none hidden xl:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/20 pointer-events-none hidden xl:block" />
      <div className="absolute top-[40%] left-0 right-0 h-[1px] bg-zinc-900/25 pointer-events-none" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Title Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <ShinyText
              text="TESTIMONIALS"
              className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
              color="#52525b"
              shineColor="#ffffff"
              speed={2.5}
            />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-xl leading-tight">
              What our partners say about us.
            </h2>
          </div>

          {/* Navigation Buttons for Desktop */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-950/20 hover:border-zinc-600 hover:bg-zinc-900 text-white transition-all cursor-pointer"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-950/20 hover:border-zinc-600 hover:bg-zinc-900 text-white transition-all cursor-pointer"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Wrapper with Left & Right Edge Fading */}
        <div className="relative w-full overflow-visible">
          <div
            className="w-full overflow-hidden py-4 px-2 sm:px-0 cursor-grab active:cursor-grabbing select-none"
            style={{
              maskImage: 'linear-gradient(to right, transparent, white 10%, white 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, white 10%, white 90%, transparent)',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              isDragging.current = false;
            }}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseUp={(e) => handleDragEnd(e.clientX)}
          >
            <motion.div
              className="flex gap-6"
              animate={{
                x: `calc(-${currentIndex * (100 / visibleCards)}% - ${currentIndex * (24 / visibleCards)}px)`,
              }}
              transition={
                isSnapping
                  ? { type: 'tween', duration: 0 }
                  : { type: 'spring', stiffness: 150, damping: 20 }
              }
              onAnimationComplete={handleAnimationComplete}
            >
              {repeatedTestimonials.map((item, idx) => (
                <div
                  key={idx}
                  className="shrink-0 h-full"
                  style={{
                    width: `calc((100% - ${(visibleCards - 1) * 24}px) / ${visibleCards})`,
                  }}
                >
                  <BorderGlow
                    edgeSensitivity={25}
                    glowColor="147 51 234"
                    backgroundColor="rgba(10, 10, 12, 0.4)"
                    borderRadius={16}
                    glowRadius={50}
                    glowIntensity={0.8}
                    coneSpread={25}
                    colors={['#c084fc', '#6366f1', '#38bdf8']}
                    className="h-full"
                  >
                    <div className="p-6 flex flex-col justify-between min-h-[220px] h-full w-full text-left relative">
                      <Quote className="absolute top-4 right-4 w-10 h-10 text-white/20 pointer-events-none" />

                      <div>
                        {/* Star Rating */}
                        <div className="flex gap-1 mb-4">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-yellow-500/80 text-yellow-500/80" />
                          ))}
                        </div>
                        <p className="text-white text-xs sm:text-sm leading-relaxed mb-6 pr-4">
                          "{item.text}"
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-zinc-900/80 font-sans">
                        <div className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-white text-xs">
                          {item.initials}
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-semibold text-white leading-tight">
                            {item.name}
                          </h4>
                          <p className="text-[10px] sm:text-xs text-white mt-0.5">
                            {item.role} at <span className="text-white">{item.company}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </BorderGlow>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Paginated Dot Indicators (one for each original testimonial) */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx + testimonials.length);
              }}
              className="relative h-2 rounded-full focus:outline-none transition-all duration-300 cursor-pointer"
              style={{
                width: (currentIndex % testimonials.length) === idx ? '24px' : '8px',
                backgroundColor: (currentIndex % testimonials.length) === idx ? '#ffffff' : '#27272a',
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

