'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { question: "Uçan sincaplar gerçekten uçabilir mi?", answer: "Hayır, kuşlar veya yarasalar gibi aktif olarak uçamazlar. Kollarının altındaki patagium zarı ile havada süzülürler." },
  { question: "Kış uykusuna yatarlar mı?", answer: "Tam bir kış uykusuna yatmazlar. Ancak çok soğuk günlerde enerjilerini korumak için kalp atışlarını düşürerek uzun süre uyuyabilirler." },
  { question: "Ne ile beslenirler?", answer: "Diyetleri mevsimseldir. Yazın böcek ve meyve, sonbaharda meşe palamudu, kışın ise en çok yeraltı mantarlarını (trüf vb.) yerler." }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="pt-[100px] pb-[150px] bg-cream dark:bg-forest transition-colors duration-300 relative overflow-hidden">
      <div className="mx-auto w-[90%] max-w-[800px] relative z-10">
        <motion.div 
          className="text-center mb-[60px]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-[3rem] font-bold text-forest-dark dark:text-moonlight mb-[15px] transition-colors">Merak Edilenler</h2>
          <p className="text-bark dark:text-cream/80 text-[1.1rem] transition-colors">Sincapların gizemli dünyasına dair en çok sorulan sorular.</p>
        </motion.div>

        <div className="flex flex-col gap-[20px]">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-forest-light/10 border border-transparent dark:border-white/5 rounded-[15px] shadow-[0_4px_15px_rgba(0,0,0,0.03)] overflow-hidden transition-colors"
            >
              <button 
                className="w-full px-[30px] py-[25px] flex justify-between items-center text-left focus:outline-none"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span className="font-semibold text-[1.2rem] text-forest-dark dark:text-cream transition-colors">{faq.question}</span>
                <motion.div animate={{ rotate: activeIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="text-orange-700 dark:text-moonlight" />
                </motion.div>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-[30px] pb-[25px] text-bark dark:text-cream/70 leading-relaxed border-t border-black/5 dark:border-white/5 pt-[15px] transition-colors">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SVG Transition Divider -> Footer (bg-forest-dark) */}
      <div className="absolute -bottom-px left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-[40px] md:h-[80px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,120H1200V0C1000,100 800,20 600,60C400,100 200,20 0,60Z" className="fill-forest-dark transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
