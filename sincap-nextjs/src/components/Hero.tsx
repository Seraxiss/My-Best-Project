'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

export default function Hero() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    let ctx = gsap.context(() => {});

    if (!isMobile) {
      ctx.add(() => {
        gsap.to('.parallax-bg', {
          yPercent: 30, // Background moves slower than foreground
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="relative h-screen flex justify-center items-center overflow-hidden bg-forest-dark">
      {/* Background with GSAP parallax class */}
      <div className="parallax-bg absolute top-[-20%] left-0 w-full h-[140%] bg-[url('/images/hero_squirrel.png')] bg-cover bg-center" />
      
      {/* Black gradient overlay (cinematic) */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/20 to-forest-dark" />
      
      <div className="relative z-10 text-center w-[90%] max-w-[900px]">
        <motion.h1 
          className="font-heading text-[3.5rem] md:text-[5.5rem] font-bold leading-tight mb-[20px] drop-shadow-xl text-moonlight"
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }} // Cinematic reveal
        >
          Ormanın <span className="text-cream">Uçan</span> Bekçileri
        </motion.h1>
        
        <motion.p 
          className="font-body text-[1.2rem] md:text-[1.4rem] font-medium opacity-90 mb-[50px] drop-shadow-md text-cream/90 max-w-[700px] mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }} // S1 staggered
        >
          Sincapların ekosistemdeki kritik rolünü ve inanılmaz anatomilerini, bir gecelik sinematik macerayla keşfetmeye hazır mısınız?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex justify-center gap-[20px]"
        >
          <Link href="#about">
            <motion.button 
              className="px-[40px] py-[18px] text-[1.2rem] font-bold text-forest-dark bg-moonlight border-none rounded-[6px] shadow-[0_10px_20px_rgba(240,229,207,0.3)]"
              whileHover={{ scale: 1.05, y: -2, boxShadow: '0 15px 30px rgba(240,229,207,0.5)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Hikayeye Başla
            </motion.button>
          </Link>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-[40px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-[15px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="font-body text-[0.85rem] font-medium tracking-widest uppercase text-cream/60">Aşağı Kaydır</span>
        <div className="w-[1px] h-[50px] bg-moonlight/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-moonlight absolute top-0"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </div>
      </motion.div>

      {/* SVG Transition Divider to Stats */}
      <div className="absolute bottom-[-1px] left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-[60px] md:h-[120px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V120H0Z" className="fill-forest dark:fill-[#0a1e14] transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
