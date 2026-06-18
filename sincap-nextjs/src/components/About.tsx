'use client';

import StorySection from './StorySection';

export default function About() {
  return (
    <div id="about" className="bg-cream dark:bg-forest-dark transition-colors duration-300 relative z-20">
      <StorySection 
        imageUrl="/images/random1.jpg"
        title="Gece Sörfçüsünün Sırrı: Uçuş Değil, Süzülüş"
        content="Güneş ağaçların ardında kaybolduğunda, Palamut derin bir nefes alır ve kendini geceye bırakır... Düşmez! Kollarını tıpkı bir pelerin gibi açar ve sessiz bir hayalet gibi süzülür.

        Palamut havada düştüğünü değil, rüzgarın gövdesini yukarı ittiğini hisseder. Havada süzülürken sesi çıkmaz çünkü baykuşların keskin kulaklarını uyandırmak istemez. O uçmuyor, yerçekimini ve rüzgarı kendi lehine çevirerek süzülüyor (gliding). Tıpkı kağıttan bir uçak gibi!"
        imagePosition="left"
        exploreContent="Hedefindeki ağacın gövdesine yaklaşırken, yassı tüylü kuyruğunu aniden havaya kaldırır. Kuyruk bir paraşüt freni gibi çalışır, hızını sıfırlar ve yumuşakça ağaç kabuğuna tutunur."
      />

      {/* SVG Transition Divider -> Lifecycle */}
      <div className="absolute -bottom-px left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-[40px] md:h-[80px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-white dark:fill-forest transition-colors duration-300" opacity=".5"></path>
          <path d="M1200 120L0 76.48 0 120 1200 120z" className="fill-white dark:fill-forest transition-colors duration-300"></path>
        </svg>
      </div>
    </div>
  );
}
