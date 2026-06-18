'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface StorySectionProps {
  imageUrl: string;
  title: string;
  content: string;
  imagePosition?: 'left' | 'right';
  exploreContent?: string;
}

export default function StorySection({ 
  imageUrl, 
  title, 
  content, 
  imagePosition = 'left',
  exploreContent 
}: StorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-[60px] md:py-[100px] w-[90%] max-w-[1200px] mx-auto overflow-hidden">
      <div className={`flex flex-col ${imagePosition === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-[40px] md:gap-[80px] items-center`}>
        
        {/* Image Container */}
        <motion.div 
          initial={{ opacity: 0, x: imagePosition === 'left' ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2"
        >
          <div className="relative rounded-[20px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.12)] aspect-[4/3] group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${imageUrl})` }}
            />
          </div>
        </motion.div>

        {/* Text Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-1/2"
        >
          <h2 className="font-heading text-[2rem] md:text-[2.5rem] font-bold mb-[20px] leading-tight text-forest dark:text-moonlight">
            {title}
          </h2>
          <div className="text-[1.1rem] leading-[1.6] text-bark dark:text-cream/80 space-y-[20px]">
            {content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {exploreContent && (
            <div className="mt-[30px]">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-[10px] font-semibold text-forest dark:text-moonlight hover:text-forest-light transition-colors group"
                aria-expanded={isExpanded}
              >
                <span className="relative inline-block after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-current after:origin-right after:scale-x-0 group-hover:after:origin-left group-hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out">
                  Daha Fazla Keşfet
                </span>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="group-hover:translate-y-[2px] transition-transform" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-[20px] mt-[20px] border-t border-forest/10 dark:border-moonlight/10 text-bark dark:text-cream/70 italic text-[1rem]">
                      {exploreContent}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
