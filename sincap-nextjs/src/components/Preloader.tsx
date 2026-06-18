'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Sitenin DOM yüklendiğinde bir kere tetiklenir (strict mode'da useEffect 2 kez tetiklense de local değişken kontrol eder).
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Yükleme efektini daha organik yapmak için rastgele atlamalar (ör: %3, %5, %8 ilerleme)
      currentProgress += Math.random() * 8 + 2; 
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        // %100 olduktan sonra şekli izlemek için kısa bir duraksama (600ms)
        setTimeout(() => setIsComplete(true), 600); 
      }
      setProgress(Math.floor(currentProgress));
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div 
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-forest-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="relative w-[180px] h-[180px] mb-[40px]">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible drop-shadow-[0_0_20px_rgba(240,229,207,0.3)]">
              {/* Arkaplan Şeffaf İzi */}
              <path 
                fill="none" 
                stroke="rgba(240, 229, 207, 0.05)" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                d="M 20 40 C 25 35, 35 35, 40 38 L 46 25 L 51 39 C 58 45, 62 55, 63 65 C 68 50, 75 30, 90 30 C 105 30, 100 65, 85 80 C 70 95, 45 90, 35 90 L 25 90 C 20 90, 20 85, 25 82 C 35 82, 45 85, 45 75 C 45 65, 35 70, 30 60 C 20 60, 15 55, 25 52 C 25 48, 15 45, 20 40 Z"
              />
              
              {/* Animasyonla Çizilen (yüzdeye bağlı) Ana SVG Sincap Çizgisi */}
              <motion.path 
                fill="none" 
                stroke="#F0E5CF" // text-cream
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress / 100 }}
                transition={{ duration: 0.2, ease: "linear" }}
                d="M 20 40 C 25 35, 35 35, 40 38 L 46 25 L 51 39 C 58 45, 62 55, 63 65 C 68 50, 75 30, 90 30 C 105 30, 100 65, 85 80 C 70 95, 45 90, 35 90 L 25 90 C 20 90, 20 85, 25 82 C 35 82, 45 85, 45 75 C 45 65, 35 70, 30 60 C 20 60, 15 55, 25 52 C 25 48, 15 45, 20 40 Z"
              />
            </svg>
          </div>

          <div className="font-heading text-cream text-[3rem] md:text-[4rem] font-bold tracking-[5px] tabular-nums">
            {progress}<span className="text-[1.5rem] opacity-70">%</span>
          </div>
          
          <div className="text-moonlight opacity-80 mt-[10px] text-[1.1rem] uppercase tracking-[4px] animate-pulse font-semibold">
            Ormana Giriliyor...
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
