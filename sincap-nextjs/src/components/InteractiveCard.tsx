'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface InteractiveCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  index?: number;
}

export default function InteractiveCard({ 
  icon: Icon, 
  title, 
  description, 
  onClick,
  index = 0
}: InteractiveCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 24px 48px rgba(0,0,0,0.15)" 
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        bg-white dark:bg-forest-dark p-[30px] rounded-[12px] 
        shadow-[0_4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)]
        border border-black/5 dark:border-white/5
        cursor-pointer transition-colors duration-300
        flex flex-col h-full
      `}
    >
      <div className="w-[50px] h-[50px] rounded-[10px] bg-forest/10 dark:bg-moonlight/10 flex items-center justify-center mb-[20px] text-forest dark:text-moonlight">
        <Icon size={24} />
      </div>
      
      <h3 className="font-heading text-[1.5rem] font-bold text-forest dark:text-e8f4ea mb-[15px]">
        {title}
      </h3>
      
      <p className="text-[1rem] leading-[1.6] text-bark dark:text-cream/70 flex-grow">
        {description}
      </p>
      
      {onClick && (
        <div className="mt-[20px] pt-[20px] border-t border-black/5 dark:border-white/5 text-[0.9rem] font-semibold text-forest-light dark:text-moonlight uppercase tracking-wider">
          Detayları Gör →
        </div>
      )}
    </motion.div>
  );
}
