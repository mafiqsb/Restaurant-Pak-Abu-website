import mealsImage from '../../assets/meals.jpg';

const Header = () => {
  return (
    <>
      {/* Announcement bar */}
      <div className="flex items-center justify-center gap-3 bg-gold px-4 py-[0.4rem] text-center font-mono text-[0.62rem] uppercase tracking-[0.18em] text-green-dark">
        <span>Buka setiap hari · 7 pagi – 10 malam</span>
        <a
          href="tel:0136328253"
          className="border-b border-green-dark/50 no-underline transition-colors hover:border-green-dark"
        >
          013-632 8253
        </a>
      </div>

      <header className="sticky top-0 z-10 flex w-full items-center justify-between border-b-[3px] border-double border-gold bg-green px-[6vw] py-[0.85rem] text-paper max-[560px]:px-[4vw] max-[560px]:py-[0.7rem]">
        <div className="flex flex-col leading-[1.1]">
          <span className="font-display text-[1.35rem] font-bold tracking-[0.01em] max-[560px]:text-[1.05rem]">
            Kopitiam Pak Abu
          </span>
          <span className="mt-[0.2rem] font-mono text-[0.62rem] uppercase tracking-[0.22em] text-gold max-[560px]:text-[0.55rem] max-[560px]:tracking-[0.16em]">
            Est. 1987 · Melaka
          </span>
        </div>

        <div className="flex items-center gap-7">
          <nav className="hidden items-center gap-8 lg:flex">
            <a
              href="#story"
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[rgba(244,237,222,0.85)] no-underline transition-colors hover:text-gold"
            >
              Kisah
            </a>
            <a
              href="#signature"
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[rgba(244,237,222,0.85)] no-underline transition-colors hover:text-gold"
            >
              Signature
            </a>
            <a
              href="#menu"
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[rgba(244,237,222,0.85)] no-underline transition-colors hover:text-gold"
            >
              Menu
            </a>
            <a
              href="#galeri"
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[rgba(244,237,222,0.85)] no-underline transition-colors hover:text-gold"
            >
              Galeri
            </a>
            <a
              href="#visit"
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[rgba(244,237,222,0.85)] no-underline transition-colors hover:text-gold"
            >
              Lokasi
            </a>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[rgba(244,237,222,0.7)] no-underline transition-colors hover:text-gold"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[rgba(244,237,222,0.7)] no-underline transition-colors hover:text-gold"
            >
              Facebook
            </a>
          </div>

          <a
            href="https://wa.me/60136328253"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold bg-gold px-[1.1rem] py-[0.55rem] font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-green-dark no-underline transition-colors hover:bg-transparent hover:text-gold max-[560px]:px-[0.8rem] max-[560px]:text-[0.6rem]"
          >
            Tempahan
          </a>
        </div>
      </header>

      <div className="relative h-[clamp(26rem,68vh,36rem)] w-full overflow-hidden">
        <img
          src={mealsImage}
          alt="Meja penuh dengan hidangan kopitiam"
          className="h-full w-full animate-kenburns object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(40,20,19,0.55)_0%,rgba(40,20,19,0.35)_45%,rgba(40,20,19,0.78)_100%)]"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-paper">
          <p className="m-0 mb-4 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-gold max-[560px]:text-[0.6rem] max-[560px]:tracking-[0.18em]">
            Selamat Datang · Kopitiam Sejak 1987
          </p>
          <h1 className="m-0 max-w-full text-[clamp(2.1rem,7.5vw,5.5rem)] font-black leading-[1.05] tracking-[-0.01em] [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
            Kopitiam <em className="font-bold italic text-[#f0e2cc]">Pak Abu</em>
          </h1>
          <p className="mb-[1.4rem] mt-[1.1rem] max-w-[34rem] text-[1.05rem] leading-relaxed text-[rgba(244,237,222,0.9)] max-[560px]:mb-[1.2rem] max-[560px]:mt-[0.9rem] max-[560px]:text-[0.95rem]">
            Kopi aroma, roti bakar &amp; masakan klasik, dihidang sepanjang hari.
          </p>
          <span className="mb-[1.9rem] inline-flex items-center gap-[0.7rem] border border-gold/70 bg-green-dark/85 px-[1.4rem] py-[0.55rem] font-display text-[1.05rem] font-bold tracking-[0.04em] text-paper backdrop-blur-sm max-[560px]:mb-[1.5rem] max-[560px]:text-[0.92rem]">
            <span aria-hidden className="text-gold">✦</span>
            Melaka
            <span aria-hidden className="text-gold">✦</span>
          </span>
          <a
            href="#menu"
            className="border border-paper bg-paper px-[2.2rem] py-[0.85rem] font-mono text-[0.75rem] font-medium uppercase tracking-[0.24em] text-green-dark no-underline transition-colors hover:bg-transparent hover:text-paper"
          >
            Lihat Menu
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
