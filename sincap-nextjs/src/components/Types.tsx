'use client';

import { motion } from 'framer-motion';
import { Wind, Eye, Leaf } from 'lucide-react';
import InteractiveCard from './InteractiveCard';

export default function Types() {
  const features = [
    {
      icon: Wind,
      title: 'Patagium (Doğal Planör)',
      description: 'Bileklerinden ayak bileklerine uzanan esnek deri zarı. Ellerini açtığında bu zar paraşüt gibi gerilir ve 90 metre ileriye süzülmesini sağlar.'
    },
    {
      icon: Eye,
      title: 'Karanlığın Gözleri',
      description: 'Gözleri kafatasına oranla devasadır. Karanlıkta en ufak ışık hüzmesini bile yakalamak için gözlerindeki çubuk hücreleri muazzam çalışır.'
    },
    {
      icon: Leaf,
      title: 'Ormanın Bahçıvanları',
      description: 'Menülerinde trüf mantarı bulunur. Palamut yediği mantar sporlarını ormanın farklı yerlerine dışkılar. Bu sayede büyük ağaçların kökleri birbirine bağlanır.'
    }
  ];

  return (
    <section id="types" className="py-[100px] bg-cream dark:bg-forest transition-colors duration-300 relative z-20">
      <div className="mx-auto w-[90%] max-w-[1200px]">
        <motion.div 
          className="text-center mb-[60px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-forest-light dark:text-moonlight tracking-[2px] mb-[10px] block uppercase text-[0.9rem] font-bold">Fiziksel Mucizeler</span>
          <h2 className="font-heading text-[3rem] font-bold text-forest-dark dark:text-cream mb-[20px]">Biyolojik Bir Mühendislik</h2>
          <p className="text-bark dark:text-cream/80 text-[1.1rem] max-w-[600px] mx-auto leading-relaxed">
            Hikayenin önceki kısımlarında Palamut'un kollarını açarak süzüldüğünü hatırlıyor musunuz? Gelin bunun arkasındaki bilime beraber bakalım:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {features.map((feature, index) => (
            <InteractiveCard 
              key={index}
              index={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>

      {/* SVG Transition Divider -> Gallery */}
      <div className="absolute -bottom-px left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-[50px] md:h-[90px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 Q300,120 600,60 T1200,60 V120 H0 Z" className="fill-white dark:fill-forest-dark transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
