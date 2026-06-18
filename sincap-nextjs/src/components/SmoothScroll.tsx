'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);

    // Sektör standardı yüksek performanslı kaydırma (Takılmaları TAMAMEN çözer)
    const lenis = new Lenis({
      duration: 1.2, // Doğal bir süzülme süresi
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple'a benzer ivme eğrisi
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.8, // HIZLANDIRMA CHARPANI: "Çok yavaş" dediğin için %80 daha hızlı!
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    // Animasyonları saniyede 60/120 kareyle eşitlemek için GSAP motoruna bağla 
    // Bu sayede "takılıyormuş gibi oluyor" (stuttering) sorunu tamamen çözülür!
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // İstediğin Parça: Sayfa içi linklerde GSAP ScrollTo kullanımı
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"]');
      
      if (!link) return;

      const href = link.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        gsap.to(window, { scrollTo: href, duration: 1.2, ease: "power3.out" });
      }
    };

    document.addEventListener('click', handleHashClick);

    return () => {
      document.removeEventListener('click', handleHashClick);
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
    };
  }, []);

  return null;
}
