import Reveal from '../UI/Reveal';

const Visit = () => {
  return (
    <section
      id="visit"
      className="mx-auto mb-[4rem] mt-[4rem] w-[92%] max-w-[60rem] scroll-mt-28"
    >
      <Reveal>
        <div className="grid grid-cols-1 border border-line-strong bg-panel shadow-[0_22px_50px_-28px_rgba(42,30,20,0.55)] md:grid-cols-2">
        <div className="p-[2rem_2.2rem] md:border-r md:border-line-strong">
          <h2 className="m-0 mb-[1.1rem] font-mono text-[0.74rem] font-semibold uppercase tracking-[0.26em] text-red">
            Waktu Operasi
          </h2>
          <ul className="m-0 list-none p-0 font-mono text-[0.85rem] leading-[1.9] text-ink">
            <li className="flex justify-between gap-4 border-b border-dashed border-line py-[0.55rem]">
              <span className="text-ink-2">Isnin – Jumaat</span>
              <span>7 pagi – 10 malam</span>
            </li>
            <li className="flex justify-between gap-4 border-b border-dashed border-line py-[0.55rem]">
              <span className="text-ink-2">Sabtu – Ahad</span>
              <span>7 pagi – 11 malam</span>
            </li>
            <li className="flex justify-between gap-4 py-[0.55rem]">
              <span className="text-ink-2">Cuti umum</span>
              <span className="italic text-green">
                Dibuka sepanjang tahun
              </span>
            </li>
          </ul>
        </div>

        <div className="border-t border-line-strong p-[2rem_2.2rem] md:border-t-0">
          <h2 className="m-0 mb-[1.1rem] font-mono text-[0.74rem] font-semibold uppercase tracking-[0.26em] text-red">
            Cari Kami
          </h2>
          <p className="m-0 text-base leading-[1.8] text-ink-2">
            Lot 543, Jalan Pegaga 7,
            <br />
            Taman Austin, Melaka
          </p>
          <div className="mt-[1.2rem] flex flex-col gap-[0.5rem] font-mono text-[0.85rem]">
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
          </div>
        </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Visit;
