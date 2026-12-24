const SOCIALS = [
  { href: 'https://www.instagram.com', label: 'Instagram' },
  { href: 'https://www.facebook.com', label: 'Facebook' },
];

const Footer = () => (
  <footer className="bg-arang px-[6vw] pb-24 pt-14 text-santan">
    <div className="mx-auto max-w-[80rem]">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="m-0 font-display text-4xl font-semibold">Kopitiam Pak Abu</p>
          <p className="m-0 mt-2 text-santan/65">Masakan kampung dan kopi di Melaka.</p>
        </div>
        <nav aria-label="Media sosial" className="flex gap-8">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-santan/80 no-underline hover:text-santan"
            >
              {social.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-santan/20 pt-6 text-sm text-santan/50">
        <span>© 1987–{new Date().getFullYear()} Kopitiam Pak Abu</span>
        <span>Gambar lauk kampung dan kedai: hiasan janaan AI · Foto lain: Pexels</span>
      </div>
    </div>
  </footer>
);

export default Footer;
