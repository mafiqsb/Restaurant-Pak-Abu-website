import Reveal from '../UI/Reveal';

const HOURS = [
  { day: 'Isnin – Jumaat', time: '7 pagi – 10 malam' },
  { day: 'Sabtu – Ahad', time: '7 pagi – 11 malam' },
  { day: 'Cuti umum', time: 'Dibuka sepanjang tahun', highlight: true },
];

const Visit = () => {
  return (
    <section id="visit" className="scroll-mt-28 px-[6vw] pb-[5.5rem] pt-[1rem]">
      <div className="mx-auto max-w-[68rem]">
        <div aria-hidden className="mb-[3.5rem] h-px w-full bg-line-strong" />
        <div className="grid grid-cols-1 gap-[3rem] md:grid-cols-2 md:gap-[5rem]">
          <Reveal>
            <div>
              <h2 className="m-0 mb-[1.6rem] font-mono text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-red">
                Waktu Operasi
              </h2>
              <ul className="m-0 max-w-[24rem] list-none p-0">
                {HOURS.map((row, i) => (
                  <li
                    key={row.day}
                    className={`flex justify-between gap-4 py-[0.9rem] ${
                      i > 0 ? 'border-t border-dashed border-line-strong' : ''
                    }`}
                  >
                    <span className="text-[0.95rem] text-ink-2">{row.day}</span>
                    <span
                      className={`font-mono text-[0.88rem] ${
                        row.highlight ? 'italic text-green' : 'text-ink'
                      }`}
                    >
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <h2 className="m-0 mb-[1.6rem] font-mono text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-red">
                Cari Kami
              </h2>
              <p className="m-0 text-[1.15rem] leading-[1.8] text-ink">
                Lot 543, Jalan Pegaga 7,
                <br />
                Taman Austin, Melaka
              </p>
              <div className="mt-[1.6rem] flex flex-col gap-[0.6rem] font-mono text-[0.88rem]">
                <a
                  href="tel:0136328253"
                  className="w-fit border-b border-line-strong text-ink no-underline transition-colors hover:border-green hover:text-green"
                >
                  013-632 8253
                </a>
                <a
                  href="mailto:pakAbu@gmail.com"
                  className="w-fit border-b border-line-strong text-ink no-underline transition-colors hover:border-green hover:text-green"
                >
                  pakAbu@gmail.com
                </a>
                <a
                  href="https://wa.me/60136328253"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-[0.8rem] w-fit border border-green bg-green px-[1.6rem] py-[0.7rem] text-center font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-paper no-underline transition-colors hover:bg-transparent hover:text-green"
                >
                  Tempahan via WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Visit;
