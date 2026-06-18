'use client';

import { motion } from 'framer-motion';
import { Sun, Moon, TreePine, Wind } from 'lucide-react';

const timelineData = [
  { time: '19:00', title: 'Uyanış', desc: 'Güneş batarken Palamut esneyerek uyanır ve yuvasından dışarıyı kolaçan eder.', icon: Moon },
  { time: '21:00', title: 'Yemek Arayışı', desc: 'Karanlık ormanda yer mantarı (trüf) ve meşe palamudu arar.', icon: TreePine },
  { time: '02:00', title: 'Tehlike Anı', desc: 'Bir baykuşun sesini duyar ve 50 metre süzülerek başka bir ağaca geçer.', icon: Wind },
  { time: '05:30', title: 'Yuvaya Dönüş', desc: 'Gökyüzü aydınlanırken sıcak yuvasına (Drey) geri döner.', icon: Sun },
];

export default function Lifecycle() {
  return (
    <section id="lifecycle" className="pt-[100px] pb-[160px] bg-white dark:bg-forest transition-colors duration-300 relative">
      <div className="mx-auto w-[90%] max-w-[1000px] relative z-10">
        <motion.div 
          className="text-center mb-[80px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-[3.5rem] font-bold text-forest dark:text-moonlight mb-[20px] transition-colors">
            Gecenin Takvimi
          </h2>
          <p className="text-bark dark:text-cream/80 text-[1.2rem] max-w-[600px] mx-auto transition-colors">
            Küçük kahramanımızın ortalama bir gecesine yakından bakın.
          </p>
        </motion.div>

        <div className="relative border-l-[3px] border-bark dark:border-moonlight/30 ml-[20px] md:ml-1/2 transition-colors">
          {timelineData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={index}
                className="mb-[60px] pl-[40px] relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="absolute left-[-22px] top-0 w-[40px] h-[40px] bg-forest dark:bg-moonlight rounded-full flex items-center justify-center text-white dark:text-forest-dark border-4 border-white dark:border-forest shadow-md z-10 transition-transform duration-300 hover:scale-125">
                  <Icon size={18} />
                </div>
                <div className="bg-cream dark:bg-forest-light/10 p-[30px] rounded-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-400 group border border-transparent dark:border-white/10">
                  <span className="text-orange-700 dark:text-moonlight font-bold text-[1.2rem] tracking-widest transition-colors">{item.time}</span>
                  <h3 className="font-heading text-[1.8rem] font-bold text-forest-dark dark:text-cream mt-[10px] mb-[15px] group-hover:text-forest-light dark:group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="text-bark dark:text-cream/70 text-[1.1rem] leading-relaxed transition-colors">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* SVG Transition Divider -> Types  (Types is bg-cream / dark:bg-forest) */}
      <div className="absolute bottom-[-1px] left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-[60px] md:h-[100px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,120H1200V0C1000,100 800,40 600,80C400,120 200,20 0,60Z" className="fill-cream dark:fill-forest transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
