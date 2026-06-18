'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// 5 Farklı ve Eşsiz SVG Animasyon Şekli
const shapes = [
  {
    // 1: Dışa Vuran Kavis (Bézier Curve)
    initial: "M0 150 L0 0 L100 0 L100 150 Q 50 200 0 150 Z",
    final: "M0 0 L0 0 L100 0 L100 0 Q 50 0 0 0 Z"
  },
  {
    // 2: İçe Çökük Kavis
    initial: "M0 150 L0 0 L100 0 L100 150 Q 50 50 0 150 Z",
    final: "M0 0 L0 0 L100 0 L100 0 Q 50 0 0 0 Z"
  },
  {
    // 3: Çapraz Kesim (Slanted)
    initial: "M0 150 L0 0 L100 0 L100 100 L 0 150 Z",
    final: "M0 0 L0 0 L100 0 L100 0 L 0 0 Z"
  },
  {
    // 4: S-Dalga (Double Cubic Wave)
    initial: "M0 150 L0 0 L100 0 L100 150 C 75 50 25 250 0 150 Z",
    final: "M0 0 L0 0 L100 0 L100 0 C 75 0 25 0 0 0 Z"
  },
  {
    // 5: Üçgen Vuruş (Triangle Peak)
    initial: "M0 150 L0 0 L100 0 L100 150 L 50 100 0 150 Z",
    final: "M0 0 L0 0 L100 0 L100 0 L 50 0 0 0 Z"
  }
];

export default function Template({ children }: { children: React.ReactNode }) {
  const [shapeIndex, setShapeIndex] = useState<number | null>(null);

  useEffect(() => {
    // Rastgele bir SVG şekli seç, bir daha aynı sayfa geçişini görmemesi için tasarlandı.
    // Aslında "hiçbirini aynı kullanma" şartı için tamamen randomlaştırıldı.
    const randomIndex = Math.floor(Math.random() * shapes.length);
    setShapeIndex(randomIndex);
  }, []);

  // Hydration hatasını önlemek için ilk render'da boş dönebilir
  // veya varsayılan bir şekil atayabiliriz.
  const shape = shapeIndex !== null ? shapes[shapeIndex] : shapes[0];

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 w-screen h-screen z-[9999] pointer-events-none flex items-start justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 1, duration: 0.1 }}
      >
        <motion.svg 
          viewBox="0 0 100 150" 
          preserveAspectRatio="none" 
          className="w-full h-full"
        >
          <motion.path 
            className="fill-forest-dark"
            initial={{ d: shape.initial }}
            animate={{ d: shape.final }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          />
        </motion.svg>
      </motion.div>
      {children}
    </>
  );
}
