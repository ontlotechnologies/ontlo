import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Box, Workflow, Briefcase, Users, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const dockItems = [
  { name: 'Home', href: '/', icon: <Home className="w-5 h-5" /> },
  { name: 'Services', href: '/services', icon: <Box className="w-5 h-5" /> },
  { name: 'Process', href: '/process', icon: <Workflow className="w-5 h-5" /> },
  { name: 'Work', href: '/work', icon: <Briefcase className="w-5 h-5" /> },
  // { name: 'Testimonials', href: '/testimonials', icon: <Users className="w-5 h-5" /> },
  { name: 'Contact', href: '/#contact', icon: <MessageSquare className="w-5 h-5" />, isContact: true }
];

export default function MobileDock() {
  const location = useLocation();

  const handleContactClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.querySelector('#contact');
      if (element) {
        const navbarHeight = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-sm lg:hidden block select-none">
      {/* Floating Apple-style glassmorphism capsule */}
      <div className="bg-zinc-950/60 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.7)] rounded-[20px] px-6 py-3.5 flex items-center justify-between">
        {dockItems.map((item) => {
          const isActive = item.isContact 
            ? location.hash === '#contact' 
            : location.pathname === item.href && location.hash !== '#contact';

          return item.isContact ? (
            <Link
              key={item.name}
              to={item.href}
              onClick={handleContactClick}
              className="flex flex-col items-center justify-center relative w-10 h-10 group cursor-pointer"
              aria-label={item.name}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.15 : 1,
                  color: isActive ? '#ffffff' : '#71717a'
                }}
                transition={{ duration: 0.3 }}
                className="relative z-10 transition-colors"
              >
                {item.icon}
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="activeDockDot"
                  className="absolute bottom-[-2px] w-1 h-1 rounded-full bg-white"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ) : (
            <Link
              key={item.name}
              to={item.href}
              className="flex flex-col items-center justify-center relative w-10 h-10 group cursor-pointer"
              aria-label={item.name}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.15 : 1,
                  color: isActive ? '#ffffff' : '#71717a'
                }}
                transition={{ duration: 0.3 }}
                className="relative z-10 transition-colors"
              >
                {item.icon}
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="activeDockDot"
                  className="absolute bottom-[-2px] w-1 h-1 rounded-full bg-white"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

