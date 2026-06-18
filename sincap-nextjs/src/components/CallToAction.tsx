'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CallToAction() {
  return (
    <section className="py-[120px] relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-gradient-3 -z-20 scale-110" />
      <div className="absolute inset-0 bg-black/60 -z-10" />

      <div className="mx-auto w-[90%] max-w-[800px] text-center relative z-10 text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#D4A373] font-bold tracking-[4px] uppercase text-[1rem] mb-[20px] block">
            Doğa Seni Bekliyor
          </span>
          <h2 className="font-playfair text-[4rem] md:text-[5rem] font-bold leading-tight mb-[30px]">
            Ormanlara <br /> Destek Ol
          </h2>
          <p className="text-[1.3rem] opacity-80 mb-[50px] leading-relaxed max-w-[600px] mx-auto">
            Sincapların uçmasını sağlayan sadece kanatları değil, onlara süzülecekleri devasa ağaçlar sağlayan bozulmamış ormanlardır (Habitat Fragmentasyonunu Engelle). Sen de ekosistemin yaşam döngüsüne katkıda bulun.
          </p>
          
          <Link href="/support">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#D4A373] hover:bg-[#8B5A2B] text-white px-[50px] py-[20px] rounded-[50px] font-bold text-[1.2rem] shadow-[0_15px_30px_rgba(212,163,115,0.3)] transition-colors"
            >
              Şimdi Bağış Yap
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
