import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Users2, Trophy, Heart } from 'lucide-react';
import ShinyText from '../components/ShinyText';
import BorderGlow from '../components/BorderGlow';
import FAQ from '../components/FAQ';

export default function TestimonialsPage() {
  const reviews = [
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
      text: 'Partnering with Ontlo helped us to build our Ecommerce website seamlessly. Truly top-tier product design and execution.',
      initials: 'AL',
      rating: 5,
    },
    {
      name: 'Dr. Joseph Kurian',
      role: 'Medical Director',
      company: 'CareFirst Clinics',
      text: 'Ontlo created a custom booking portal that automated our patient onboarding by 70%. Their post-launch support is incredible.',
      initials: 'JK',
      rating: 5,
    },
    {
      name: 'Sarah Thomas',
      role: 'Marketing Lead',
      company: 'Nexa Creative',
      text: 'Outstanding communication and high-speed execution. Our landing pages are pixel-perfect and loading in less than a second.',
      initials: 'ST',
      rating: 5,
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-dark">
      {/* Background blueprint layout lines */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/15 pointer-events-none hidden xl:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/15 pointer-events-none hidden xl:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Page Header */}
        <div className="text-center md:text-left mb-16">
          <ShinyText
            text="CLIENT REVIEWS"
            className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
            color="#52525b"
            shineColor="#ffffff"
            speed={2.5}
          />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Loved by Partners.
          </h1>
          <p className="text-white text-base sm:text-lg max-w-2xl leading-relaxed">
            See how we help organizations design, engineer, and deploy high-performance applications.
          </p>
        </div>

        {/* Testimonials grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full"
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
                <div className="p-6 flex flex-col justify-between min-h-[240px] h-full w-full text-left relative">
                  <Quote className="absolute top-4 right-4 w-10 h-10 text-white/15 pointer-events-none" />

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
            </motion.div>
          ))}
        </div>

      </div>

      <FAQ />
    </div>
  );
}
