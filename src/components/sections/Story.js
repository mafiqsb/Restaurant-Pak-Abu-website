import Reveal from '../UI/Reveal';

const Story = () => {
  return (
    <section id="story" className="scroll-mt-28 px-[6vw] py-[5.5rem]">
      <div className="mx-auto max-w-[64rem]">
        <div className="grid grid-cols-1 gap-[3rem] md:grid-cols-[1fr_1.4fr] md:gap-[5rem]">
          <Reveal>
            <div>
              <p className="m-0 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-red">
                Kisah Kami
              </p>
              <div aria-hidden className="mt-[1.2rem] h-px w-[56px] bg-red" />
              <div className="mt-[1.6rem] flex items-baseline gap-[1.4rem]">
                <span className="font-display text-[2.6rem] font-bold leading-none text-green">
                  37
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-2">
                  Tahun
                </span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-red" />
                <span className="font-display text-[2.6rem] font-bold leading-none text-green">
                  3
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-2">
                  Generasi
                </span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-red" />
                <span className="font-display text-[2.6rem] font-bold leading-none text-green">
                  1
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-2">
                  Resipi Kaya
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <h2 className="m-0 text-[clamp(1.9rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.01em]">
                Dari meja marmar,
                <br />
                <em className="italic text-green">resipi yang sama.</em>
              </h2>
              <p className="m-0 mt-[1.6rem] max-w-[38rem] text-[1.05rem] leading-[1.8] text-ink-2">
                Kopitiam Pak Abu dibuka pada 1987 di sudut Jalan Pegaga, Melaka.
                Kopi ditapis dengan sarung kain, roti dibakar atas arang, dan
                resipi kaya masih dari buku tulisan tangan atuk.
              </p>
              <p className="m-0 mt-[1.1rem] max-w-[38rem] text-[1.05rem] leading-[1.8] text-ink-2">
                Tiga generasi kemudian, meja marmar tetap sejuk, cawan tetap
                berkelur, dan kopi tetap sama.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Story;
