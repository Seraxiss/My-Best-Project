import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#2C2C2C] text-white pt-[120px]">
      <Navbar />
      
      <div className="mx-auto w-[90%] max-w-[1200px] mb-[100px] flex flex-col md:flex-row gap-[60px] items-center">
        <div className="md:w-1/2">
          <span className="text-[#D4A373] text-[1.1rem] font-bold uppercase tracking-widest mb-[15px] block">
            Ormanı Koru, Geleceği Koru
          </span>
          <h1 className="font-playfair text-[4rem] md:text-[5rem] font-bold leading-tight mb-[30px] drop-shadow-lg text-[#FDFBF7]">
            Senin Sayende <br/> Süzülebilirler.
          </h1>
          <p className="text-[1.2rem] opacity-80 leading-relaxed max-w-[500px] mb-[40px]">
            Habitat kaybı, uçan sincapların ve yüzlerce orman canlısının ekosistemini tehdit ediyor. Bir fidan bağışlayarak veya 'Süzülme Direği' yapım projelerine destek olarak onlara yeni köprüler kurabilirsiniz.
          </p>
          <div className="flex gap-[20px]">
            <div className="bg-[#1A3616] p-[20px] rounded-[15px] flex-1 text-center border border-white/10">
              <div className="text-[2rem] font-bold text-[#D4A373]">10₺</div>
              <div className="text-[0.9rem] opacity-70">1 Fidan</div>
            </div>
            <div className="bg-[#1A3616] p-[20px] rounded-[15px] flex-1 text-center border border-[#D4A373]">
              <div className="text-[2rem] font-bold text-[#D4A373]">50₺</div>
              <div className="text-[0.9rem] opacity-70">1 Metre Süzülme Direği</div>
            </div>
            <div className="bg-[#1A3616] p-[20px] rounded-[15px] flex-1 text-center border border-white/10">
              <div className="text-[2rem] font-bold text-[#D4A373]">100₺</div>
              <div className="text-[0.9rem] opacity-70">1 Drey Koruma Kutusu</div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 w-full bg-[#1F1F1F] p-[40px] rounded-[30px] shadow-2xl border border-white/5">
          <h3 className="font-playfair text-[2rem] mb-[20px] font-bold">Destek Formu</h3>
          <form className="flex flex-col gap-[20px]">
            <div>
              <label className="block text-[0.9rem] opacity-70 mb-[5px]">Ad Soyad</label>
              <input type="text" className="w-full bg-[#2C2C2C] border border-white/10 rounded-[10px] px-[15px] py-[12px] text-white focus:outline-none focus:border-[#D4A373] transition-colors" placeholder="Kahraman Sincap" />
            </div>
            <div>
              <label className="block text-[0.9rem] opacity-70 mb-[5px]">E-posta Adresi</label>
              <input type="email" className="w-full bg-[#2C2C2C] border border-white/10 rounded-[10px] px-[15px] py-[12px] text-white focus:outline-none focus:border-[#D4A373] transition-colors" placeholder="palamut@orman.com" />
            </div>
            <div>
              <label className="block text-[0.9rem] opacity-70 mb-[5px]">Destek Miktarı (₺)</label>
              <input type="number" className="w-full bg-[#2C2C2C] border border-white/10 rounded-[10px] px-[15px] py-[12px] text-white focus:outline-none focus:border-[#D4A373] transition-colors" placeholder="50" defaultValue={50} />
            </div>
            <button type="button" className="mt-[10px] w-full bg-[#D4A373] hover:bg-[#8B5A2B] text-white font-bold py-[15px] rounded-[10px] transition-colors shadow-lg">
              Güvenli Ödeme ile Koru
            </button>
          </form>
          <p className="text-[0.8rem] opacity-50 text-center mt-[15px]">Tüm bağışlar Uluslararası Ekosistem Koruma Vakfı'na aktarılır.</p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
