'use client';

import { motion } from 'framer-motion';
import { Wind, Sprout, Trees } from 'lucide-react';

const stats = [
  { number: '90+', title: 'Metre Süzülme', suffix: 'm', Icon: Wind },
  { number: '70%', title: 'Unutulan Tohumlar', suffix: '%', Icon: Sprout },
  { number: '50m', title: 'Ağaç Yüksekliği', suffix: '', Icon: Trees },
];

export default function Stats() {
  return (
    <section className="pt-[100px] pb-[160px] bg-forest dark:bg-[#0a1e14] text-white transition-colors duration-300 relative overflow-hidden">
      {/* Decorative SVG Background Blobs */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10">
        <svg className="absolute top-10 left-10 w-64 h-64 text-white" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.7,-16.8,97,-0.1C97.3,16.7,91.9,33.3,82.4,46.1C72.9,58.9,59.2,67.8,44.7,75.4C30.3,83.1,15.1,89.5,0.2,89.1C-14.7,88.7,-29.4,81.9,-43.3,74.1C-57.2,66.3,-70.3,57.5,-80.1,45.2C-89.9,32.9,-96.3,16.5,-96,-0.1C-95.7,-16.6,-88.7,-33,-80.1,-46.6C-71.4,-60.2,-61.2,-71,-48.2,-78.9C-35.3,-86.8,-17.6,-91.7,-1.2,-89.7C15.2,-87.7,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
        <svg className="absolute bottom-[-10%] right-[-5%] w-96 h-96 text-forest-light" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M51.9,-72.6C65.5,-61.4,73.6,-43.9,78.2,-25.9C82.8,-7.9,83.8,10.6,78.2,27.5C72.6,44.4,60.5,59.8,45.1,68.9C29.6,78,10.8,80.8,-7.2,78.1C-25.2,75.4,-42.4,67.2,-55.8,55.1C-69.2,43,-78.8,27.1,-82.1,9.8C-85.4,-7.5,-82.3,-26.2,-72,-41.3C-61.7,-56.4,-44.1,-67.9,-27.2,-74.6C-10.4,-81.3,5.9,-83.2,22.2,-80.1C38.5,-77.1,54.8,-69.1,67.3,-56.9Z" transform="translate(100 100)" />
        </svg>
      </div>
      
      <div className="mx-auto w-[90%] max-w-[1200px] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] text-center">
          {stats.map((stat, index) => {
            const IconComponent = stat.Icon;
            return (
              <motion.div 
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
                className="flex flex-col items-center justify-center p-[20px] bg-white/5 backdrop-blur-md rounded-[20px] border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-[50px] h-[50px] rounded-full bg-forest-light/60 flex items-center justify-center mb-[15px] group-hover:scale-110 transition-transform">
                  <IconComponent size={24} className="text-moonlight" />
                </div>
                <div className="font-heading text-[2rem] md:text-[2.2rem] font-bold text-moonlight dark:text-cream mb-[5px] drop-shadow-md leading-tight">
                  {stat.number}
                </div>
                <div className="text-[0.85rem] font-bold tracking-widest uppercase text-cream/70">
                  {stat.title}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* SVG Transition Divider to next section (About: cream / dark:forest-dark) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.8,31.7,152.23,61.9,230.13,67.64,260.6,69.87,291.68,61.96,321.39,56.44Z" className="fill-cream dark:fill-forest-dark transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
