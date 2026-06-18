import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShinyText from './ShinyText';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What services does Ontlo offer?',
      answer: 'We specialize in full-stack web development, mobile app development, product engineering, AI-powered workflow automation, and cloud infrastructure. Every project is built from scratch — no templates, no shortcuts.'
    },
    {
      question: 'How does your development process work?',
      answer: 'We follow a structured four-phase process: Discovery & Strategy, Design & Architecture, Development & Testing, and Launch & Support. Each phase includes client checkpoints to ensure full alignment with your business goals before moving forward.'
    },
    {
      question: 'What technologies do you work with?',
      answer: 'Our core stack includes React, Next.js, Node.js, Python, PostgreSQL, and cloud platforms like AWS and Google Cloud. For AI workflows, we integrate LangChain, OpenAI APIs, and vector databases. We choose the right tool for each project — never a one-size-fits-all approach.'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Timelines vary by scope. A marketing website typically takes 3–5 weeks, while a full-scale web application with backend systems can range from 8–16 weeks. We provide a detailed timeline during the discovery phase so you know exactly what to expect.'
    },
    {
      question: 'Do you offer ongoing support after launch?',
      answer: 'Yes. We provide post-launch maintenance, performance monitoring, and iterative feature development. Our support plans are flexible — from on-call bug fixes to dedicated monthly retainers for continuous product evolution.'
    },
    {
      question: 'Can you work with our existing team or codebase?',
      answer: 'Absolutely. We regularly integrate with in-house teams and existing codebases. Whether it\'s a greenfield project or extending a legacy system, we adapt to your workflows, repositories, and communication tools.'
    }
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative py-24 border-t border-zinc-900 bg-dark overflow-hidden">
      {/* Background lines */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-zinc-900/10 pointer-events-none hidden lg:block" />

      <div className="w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16">
          <div className="lg:col-span-5 text-left">
            <ShinyText
              text="FAQs"
              className="text-white text-xs font-bold tracking-[0.2em] uppercase block mb-3"
              color="#52525b"
              shineColor="#ffffff"
              speed={2.5}
            />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight font-sans">
              Questions we get asked often.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-white text-sm leading-relaxed font-sans max-w-lg">
              Everything you need to know about working with Ontlo. If your question isn't listed here, reach out through our contact form below.
            </p>
          </div>
        </div>

        {/* Accordion */}
        <div className="flex flex-col">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx}>
                {/* Top divider */}
                <div className="h-[1px] w-full bg-zinc-850" />

                {/* Question row */}
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left py-6 sm:py-7 flex items-center justify-between gap-6 group focus:outline-none cursor-pointer"
                >
                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span className={`text-xs font-mono font-semibold tabular-nums transition-colors duration-300 shrink-0 ${isOpen ? 'text-purple-400' : 'text-white group-hover:text-white'
                      }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className={`text-base sm:text-lg font-semibold font-sans transition-colors duration-300 ${isOpen ? 'text-white' : 'text-white group-hover:text-white'
                      }`}>
                      {faq.question}
                    </h3>
                  </div>

                  {/* Toggle indicator */}
                  <div className={`w-8 h-8 flex items-center justify-center shrink-0 transition-transform duration-400 ${isOpen ? 'rotate-45' : ''
                    }`}>
                    <span className={`text-xl font-light select-none transition-colors duration-300 ${isOpen ? 'text-purple-400' : 'text-white group-hover:text-white'
                      }`}>
                      +
                    </span>
                  </div>
                </button>

                {/* Answer — animated expand */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 sm:pb-8 pl-10 sm:pl-16 pr-4 sm:pr-12">
                        <p className="text-white text-sm sm:text-[15px] leading-relaxed font-sans max-w-2xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {/* Final bottom divider */}
          <div className="h-[1px] w-full bg-zinc-850" />
        </div>

      </div>
    </section>
  );
}
