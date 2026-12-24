import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#signature', label: 'Istimewa' },
  { href: '#menu', label: 'Menu' },
  { href: '#story', label: 'Kisah' },
  { href: '#visit', label: 'Lokasi' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 px-[6vw] text-santan transition-colors duration-300 ${
        scrolled || open ? 'bg-arang' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[80rem] items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-[1.75rem] font-semibold leading-none text-santan no-underline"
        >
          Pak Abu
        </a>

        <nav aria-label="Utama" className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.95rem] text-santan/80 no-underline transition-colors hover:text-santan"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/60136328253"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-santan/50 px-5 py-2 text-[0.95rem] text-santan no-underline transition-colors hover:bg-santan hover:text-arang"
          >
            Tempah
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="h-10 w-10 cursor-pointer border-0 bg-transparent text-xl text-santan md:hidden"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mudah alih" className="flex flex-col pb-6 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-t border-santan/15 py-4 font-display text-2xl text-santan no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
