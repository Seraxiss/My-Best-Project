'use client';

import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const articles = [
  {
    id: 1,
    category: 'Ekoloji',
    title: 'Patagium Sırrı: Bir Sincap Nasıl Süzülür?',
    summary: 'Kollarını açtığında beliren sihirli paraşüt. O aslında uçmuyor, yerçekimine meydan okuyarak rüzgar sörfü yapıyor...',
    content: 'Palamut havada düştüğünü değil, rüzgarın gövdesini yukarı ittiğini hisseder. Bileklerinden ayak bileklerine uzanan bu esnek deri zarı (Patagium), onu yavaşlatır ve havada ilerletir. Gece çok tehlikelidir; bir baykuşun keskin kulaklarını uyandırmak istemez. Hedefindeki ağacın gövdesine yaklaşırken, yassı tüylü kuyruğunu aniden havaya kaldırır. Kuyruk bir paraşüt freni gibi çalışır, hızını sıfırlar ve yumuşakça ağaç kabuğuna tutunur. Tıpkı kağıttan bir uçak gibi, yerçekimini lehine çevirmesini sağlayan biyolojik bir mühendislik harikasıdır.',
    bgClass: 'bg-gradient-1'
  },
  {
    id: 2,
    category: 'Gözlem',
    title: 'Gece Bahçıvanları: Trüf Meselesi',
    summary: 'Uçan sincapların en sevdikleri yiyecek olan trüf mantarları, aslında dev orman köklerinin can damarıdır...',
    content: 'Palamut sadece kahvaltı peşinde koşan bir canlı değildir; o, yediği mantarları ormanın dört bir yanına uçarak taşıyan "gece bahçıvanı"dır. Menülerinde ağaç tohumları, likenler ve özellikle yer mantarları (trüf) bulunur. Palamut bu mantarları yediğinde, sindirim sisteminden geçen mantar sporlarını ormanın uçsuz bucaksız vadilerine dışkılar. Bu sayede büyük ağaçların kökleri birbirine bağlanır. O olmasaydı, devasa kök ağları toprağın altında çoğalamazdı. Kısacası ormanın geleceği, uçan bir sincabın gece menüsüne bağlıdır.',
    bgClass: 'bg-gradient-2'
  },
  {
    id: 3,
    category: 'Koruma',
    title: 'Habitat Bölünmesi: Otoyollar Neden Tehlikeli?',
    summary: 'Sadece belirli bir mesafe süzülebilen sincaplar için yeni bir asfalt yol yapımı neden bir felakete dönüşebilir...',
    content: 'Bir otoyol projesinin, ormanı ikiye böldüğünü düşünün. Palamut\'un havada en fazla 50 metre süzülebildiğini varsayalım. Eğer yapılan yeni yol ve etrafındaki ağaçsız alan toplam 70 metre genişliğindeyse ne olur? Karşıya geçemez, gen havuzu daralır ve popülasyon ölmeye mahkum olur. İşte yaban hayatı ekologlarının çözmesi gereken problem budur. Çözüm olarak insanlar ormanların eksik noktalarına "Süzülme Direkleri (Glide Poles)" dikerler. Böylece sincaplar yorulduklarında bu devasa suni direklere konup karşıya süzülmeye güvenle devam edebilirler.',
    bgClass: 'bg-gradient-3'
  },
  {
    id: 4,
    category: 'Davranış',
    title: 'Yuvalama Stratejileri: Sıcak Tutma Mühendisliği',
    summary: 'Kışın donmamak için eski ağaç kovuklarına sığınan palamutlar, yalıtım için hangi özel malzemeleri seçerler?',
    content: 'Kış yaklaşırken palamutun tek derdi yiyecek depolamak değildir. Geceleri sıcak kalabilmek için yuvasını adeta bir mühendis gibi yalıtır. En çok tercih ettikleri yerler, ağaçkakanların terk ettiği eski oyuklardır. Bu oyukların içini kuru yosunlar, likenler ve en iç katmana da yumuşacık kendi dökülen tüyleriyle döşerler. Hatta bazen 5-10 uçan sincap, vücut ısılarını maksimumda tutmak için tek bir yuvaya doluşup kış boyunca birbirlerine sarılarak uyurlar!',
    bgClass: 'bg-gradient-4'
  },
  {
    id: 5,
    category: 'Mitoloji',
    title: 'Gece Hayaletleri mi? Orman Kabilelerinin Söylenceleri',
    summary: 'Zifiri karanlıkta kafanızın üzerinden süzülerek geçen bir canlı, yerel mitolojide nasıl yankı buldu?',
    content: 'Uçan sincaplar tamamen gececil (nokturnal) oldukları için gündüzleri onları görmek neredeyse imkansızdır. Bu durum özellikle yerli halklar ve eski orman kabileleri arasında çok ilginç hikayelere yol açmıştır. Gecenin bir yarısı ağaçlar arasında kanat çırpmadan sessizce süzülen bu canlılar, zamanında "orman ruhları" veya ağaç koruyucuları olarak adlandırılmıştır. İri siyah gözleri karanlıkta fener gibi parladığı için onlara "Karanlığın Gözleri" adını layık gören yüzlerce yıllık efsaneler bile mevcuttur.',
    bgClass: 'bg-gradient-5'
  }
];

export default function BlogPage() {
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  return (
    <main className="min-h-screen bg-cream dark:bg-forest transition-colors duration-300 pt-[120px] overflow-hidden">
      <Navbar />
      
      <div className="mx-auto w-[90%] max-w-[1200px] mb-[40px]">
        <h1 className="font-heading text-[4rem] font-bold text-forest-dark dark:text-moonlight mb-[20px] text-center transition-colors">
          Orman Günlükleri
        </h1>
        <p className="text-bark dark:text-cream/80 text-center text-[1.2rem] mb-[60px] max-w-[600px] mx-auto transition-colors">
          Palamut'un ve diğer uçan sincapların dünyasından en son keşifler.
        </p>

        {/* Drag Carousel */}
        <motion.div ref={carousel} className="cursor-grab overflow-hidden active:cursor-grabbing pb-[50px]">
          <motion.div 
            drag="x" 
            dragConstraints={{ right: 0, left: -width }} 
            className="flex gap-[30px]"
          >
            {articles.map((article) => (
              <motion.article 
                key={article.id}
                className="min-w-[320px] md:min-w-[400px] bg-white dark:bg-forest-dark/50 rounded-[20px] shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group shrink-0 border border-transparent dark:border-white/5"
              >
                <div className={`h-[250px] ${article.bgClass} bg-cover bg-center overflow-hidden pointer-events-none`}>
                  <div className="w-full h-full bg-black/10 group-hover:bg-black/0 transition-colors" />
                </div>
                <div className="p-[30px] pointer-events-auto">
                  <span className="text-orange-700 dark:text-moonlight text-[0.9rem] font-bold uppercase tracking-wider mb-[10px] block transition-colors">{article.category}</span>
                  <h2 className="font-heading text-[1.5rem] font-bold text-forest-dark dark:text-cream mb-[15px] group-hover:text-forest-light dark:group-hover:text-white transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-bark dark:text-cream/70 leading-relaxed mb-[25px] transition-colors">
                    {article.summary}
                  </p>
                  <button 
                    onClick={() => setSelectedArticle(article)}
                    className="text-forest dark:text-moonlight font-semibold flex items-center gap-[5px] hover:gap-[10px] transition-all bg-forest/10 dark:bg-moonlight/10 px-[20px] py-[10px] rounded-full hover:bg-forest hover:text-white dark:hover:bg-moonlight dark:hover:text-forest-dark"
                  >
                    Makaleyi Oku <span>→</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <Footer />

      {/* Article Modal Overlay */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-[20px] bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-cream dark:bg-forest-dark border border-transparent dark:border-white/10 rounded-[25px] overflow-hidden shadow-2xl w-full max-w-[800px] max-h-[90vh] flex flex-col relative transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-[20px] right-[20px] z-100 w-[40px] h-[40px] bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors backdrop-blur-md"
              >
                <X size={24} />
              </button>
              
              <div className={`h-[200px] md:h-[300px] w-full ${selectedArticle.bgClass} bg-cover bg-center shrink-0`}>
                <div className="w-full h-full bg-linear-to-t from-black/80 to-transparent flex items-end p-[30px]">
                  <h2 className="text-white font-heading text-[2rem] md:text-[3rem] font-bold leading-tight">
                    {selectedArticle.title}
                  </h2>
                </div>
              </div>
              
              <div className="p-[30px] md:p-[50px] overflow-y-auto">
                <span className="text-orange-700 dark:text-moonlight text-[1.1rem] font-bold uppercase tracking-widest mb-[20px] block transition-colors">
                  {selectedArticle.category} Özel Dosyası
                </span>
                <p className="text-forest-dark dark:text-cream/90 text-[1.2rem] leading-relaxed drop-shadow-sm transition-colors">
                  {selectedArticle.content}
                </p>
                
                <div className="mt-[40px] pt-[30px] border-t border-forest-light/20 dark:border-moonlight/20 transition-colors">
                  <p className="text-bark dark:text-cream/50 italic text-[0.9rem]">Orman Günlükleri Arşivi • {new Date().getFullYear()} Sincap Dünyası</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
