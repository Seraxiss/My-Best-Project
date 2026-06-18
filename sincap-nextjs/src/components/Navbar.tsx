'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div 
        className="fixed bottom-0 left-0 right-0 h-[4px] bg-forest dark:bg-forest-light shadow-[0_-2px_10px_rgba(45,122,79,0.3)] z-[100] origin-left"
        style={{ scaleX: scrollYProgress }} 
      />
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="fixed top-0 w-full z-50 pointer-events-none"
      >
      <div className={`mx-auto flex justify-between items-center transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-auto ${
        scrolled 
          ? 'w-[95%] max-w-[1200px] mt-[15px] py-[12px] px-[25px] bg-cream/70 dark:bg-forest-dark/70 backdrop-blur-xl shadow-lg rounded-[24px] border border-forest-light/10 dark:border-moonlight/10'
          : 'w-[90%] max-w-[1200px] mt-[25px] py-[5px] px-0 bg-transparent rounded-none border-transparent border'
      }`}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link 
            href="/"
            className={`text-[2.2rem] font-bold font-heading transition-colors inline-block hover:scale-[0.98] active:scale-[0.95] ${scrolled ? 'text-forest drop-shadow-sm dark:text-moonlight' : 'text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]'}`}
          >
            Sincap{" "}<span className={scrolled ? 'text-forest-dark dark:text-cream' : 'text-moonlight'}>Dünyası</span>
          </Link>
        </motion.div>
        <nav className="hidden md:block">
          <ul className="flex gap-[30px] list-none items-center mt-[10px] md:mt-0">
            {['Hikaye', 'Zaman Çizelgesi', 'Türler'].map((item, index) => {
              const hash = index === 0 ? '/#about' : index === 1 ? '/#lifecycle' : '/#types';
              return (
                <li key={item}>
                  <Link
                    href={hash}
                    className={`font-medium text-[0.95rem] transition-colors hover:text-bark dark:hover:text-moonlight ${
                      scrolled ? 'text-forest dark:text-cream/60' : 'text-white/90'
                    }`}
                  >
                    {item}
                  </Link>
                </li>
              );
            })}
            
            {/* Route Links */}
            <li>
              <Link href="/blog" className={`font-medium text-[0.95rem] transition-colors hover:text-bark dark:hover:text-moonlight ${
                scrolled ? 'text-forest dark:text-cream/60' : 'text-white/90'
              }`}>
                Orman Günlükleri
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className="flex items-center gap-[15px]">
          <button 
            onClick={toggleTheme}
            className="w-[40px] h-[40px] rounded-full flex items-center justify-center bg-transparent border border-white/20 hover:bg-white/10 transition-colors text-white"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} className={scrolled ? 'text-forest-dark' : 'text-white'} />}
          </button>
        </div>
      </div>
    </motion.header>
    </>
  );
}
