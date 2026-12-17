const Footer = () => {
  return (
    <footer className="mt-16 border-t-[3px] border-double border-gold bg-green px-[6vw] pb-[1.6rem] pt-[3.2rem] text-paper">
      <div className="mx-auto flex max-w-[64rem] flex-wrap justify-between gap-10">
        <div className="max-w-[20rem]">
          <p className="m-0 mb-[0.8rem] font-display text-[1.6rem] font-bold">
            Kopitiam <em className="italic text-[#f3e3b8]">Pak Abu</em>
          </p>
          <p className="m-0 text-[0.92rem] leading-[1.7] text-[rgba(244,237,222,0.78)]">
            Kopi, roti bakar dan masakan klasik sejak 1987. Meja marmar, cawan
            kaca, dan resipi keluarga yang kekal sama.
          </p>
        </div>

        <div>
          <h4 className="m-0 mb-[0.9rem] font-mono text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-gold">
            Waktu Operasi
          </h4>
          <p className="my-[0.35rem] text-[0.9rem] leading-[1.55] text-[rgba(244,237,222,0.85)]">
            Isnin – Jumaat · 7 pagi – 10 malam
          </p>
          <p className="my-[0.35rem] text-[0.9rem] leading-[1.55] text-[rgba(244,237,222,0.85)]">
            Sabtu – Ahad · 7 pagi – 11 malam
          </p>
          <p className="my-[0.35rem] text-[0.9rem] italic leading-[1.55] text-[rgba(244,237,222,0.6)]">
            Cuti umum: Dibuka sepanjang tahun
          </p>
        </div>

        <div>
          <h4 className="m-0 mb-[0.9rem] font-mono text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-gold">
            Hubungi Kami
          </h4>
          <p className="my-[0.35rem] text-[0.9rem] leading-[1.55] text-[rgba(244,237,222,0.85)]">
            Lot 543, Jalan Pegaga 7,
          </p>
          <p className="my-[0.35rem] text-[0.9rem] leading-[1.55] text-[rgba(244,237,222,0.85)]">
            Taman Austin, Melaka
          </p>
          <p className="my-[0.35rem] text-[0.9rem] leading-[1.55] text-[rgba(244,237,222,0.85)]">
            <a
              href="tel:0136328253"
              className="border-b border-[rgba(244,237,222,0.35)] text-paper no-underline transition-colors hover:border-gold"
            >
              013-632 8253
            </a>
          </p>
          <p className="my-[0.35rem] text-[0.9rem] leading-[1.55] text-[rgba(244,237,222,0.85)]">
            <a
              href="mailto:pakAbu@gmail.com"
              className="border-b border-[rgba(244,237,222,0.35)] text-paper no-underline transition-colors hover:border-gold"
            >
              pakAbu@gmail.com
            </a>
          </p>
        </div>
        <div>
          <h4 className="m-0 mb-[0.9rem] font-mono text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-gold">
            Ikuti Kami
          </h4>
          <div className="flex flex-col gap-[0.45rem]">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit border-b border-[rgba(244,237,222,0.35)] text-[0.9rem] text-paper no-underline transition-colors hover:border-gold"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit border-b border-[rgba(244,237,222,0.35)] text-[0.9rem] text-paper no-underline transition-colors hover:border-gold"
            >
              Facebook
            </a>
            <a
              href="https://wa.me/60136328253"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit border-b border-[rgba(244,237,222,0.35)] text-[0.9rem] text-paper no-underline transition-colors hover:border-gold"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-[2.6rem] flex max-w-[64rem] flex-wrap justify-between gap-[0.8rem] border-t border-[rgba(244,237,222,0.18)] pt-[1.2rem] font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[rgba(244,237,222,0.6)]">
        <span>© 1987–2026 Kopitiam Pak Abu. Hak cipta terpelihara.</span>
        <span className="text-gold">Diperbuat di Melaka</span>
        <span>
          Foto: Ron hazli & pelbagai penulis, Wikimedia Commons / Flickr (CC)
        </span>
      </div>
    </footer>
  );
};

export default Footer;
