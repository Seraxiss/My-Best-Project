export default function Footer() {
  return (
    <footer className="bg-forest-dark text-white pt-[60px] pb-[30px] text-center transition-colors duration-300">
      <div className="mx-auto w-[90%] max-w-[1200px]">
        <div className="mb-[40px]">
          <div className="font-heading text-[2.5rem] font-bold mb-[15px]">
            Sincap{" "}<span className="text-moonlight">Dünyası</span>
          </div>
          <p className="opacity-70 text-[1.1rem] max-w-[500px] mx-auto text-cream/80">
            Güneş batar, orman sessizliğe bürünür. Kahramanımız Palamut, dalların arasına kurduğu "Drey" adı verilen yaprak ve daldan örme yuvasında, yarınki ekolojik görevleri için uykuya dalar. Minik dostlarımıza iyi geceler!
          </p>
        </div>
        <div className="border-t border-white/10 pt-[30px] opacity-50 text-[0.9rem]">
          &copy; 2026 Sincap Dünyası. Tüm Hakları Saklıdır.
        </div>
      </div>
    </footer>
  );
}
