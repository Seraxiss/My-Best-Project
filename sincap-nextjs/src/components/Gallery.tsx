'use client';

import StorySection from './StorySection';
import Image from 'next/image';

export default function Gallery() {
  return (
    <section id="gallery" className="py-[100px] bg-white dark:bg-forest-dark transition-colors duration-300">
      <StorySection 
        imageUrl="/images/random2.jpg"
        title="Gerçek Dünyada Bir Çevresel Zorluk"
        content="Bir otoyol projesinin, Palamut'un ormanını ikiye böldüğünü düşünün. Palamut havada en fazla 50-90 metre süzülebilir. Eğer yapılan yeni yol ve etrafındaki ağaçsız alan toplam 100 metre genişliğindeyse ne olur?

        İşte yaban hayatı uzmanlarının çözmesi gereken problem budur. Ormanın bölünmesi uçan sincapların geçişlerini imkansız hale getirir."
        imagePosition="right"
        exploreContent="Çözüm olarak insanlar ormanların eksik noktalarına 'Süzülme Direkleri (Glide Poles)' dikerler. Böylece sincaplar yorulduklarında bu yüksek direklere konup karşıya süzülmeye devam edebilirler. Doğada hiçbir şeyin bağlantısız kalmaması gerekir."
      />
      
      {/* Lazy Loading Placeholder Demonstration */}
      <div className="mx-auto w-[90%] max-w-[1200px] mt-[40px] hidden">
        <Image 
          src="/images/DoğaHarikası.jpg" 
          alt="Orman Doğası"
          width={400} 
          height={300} 
          loading="lazy"
        />
      </div>
    </section>
  );
}
