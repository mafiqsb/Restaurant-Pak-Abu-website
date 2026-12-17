import Reveal from '../UI/Reveal';

const Story = () => {
  return (
    <Reveal className="relative z-[2] mx-auto -mt-[6.5rem] w-[90%] max-w-[46rem]">
      <section
        id="story"
        className="scroll-mt-28 border border-line-strong bg-panel p-[2.4rem_2rem_2.1rem] text-center text-ink shadow-[0_18px_45px_-22px_rgba(42,30,20,0.55)] outline-double outline-[3px] -outline-offset-[7px] outline-line-strong"
      >
      <p className="m-0 mb-[0.9rem] font-mono text-[0.66rem] uppercase tracking-[0.3em] text-red">
        Kisah Kami
      </p>
      <h2 className="m-0 text-[clamp(1.6rem,4vw,2.3rem)] font-bold leading-[1.2]">
        Dari Meja Marmar, Resipi yang Sama
      </h2>
      <div
        aria-hidden
        className="mx-auto my-[1.2rem] h-0 w-[72px] border-b border-t border-line-strong pt-[3px]"
      />
      <p className="m-0 mt-[0.55rem] text-base leading-[1.7] text-ink-2">
        Kopitiam Pak Abu dibuka pada 1987 di sudut Jalan Pegaga, Melaka. Kopi
        ditapis dengan sarung kain, roti dibakar atas arang, dan resipi kaya
        masih dari buku tulisan tangan atuk.
      </p>
      <p className="m-0 mt-[0.55rem] text-base leading-[1.7] text-ink-2">
        Tiga generasi kemudian, meja marmar tetap sejuk, cawan tetap berkelur,
        dan kopi tetap sama.
      </p>

      <div className="mx-auto mt-[2rem] grid max-w-[30rem] grid-cols-3 gap-4">
        <div className="border-t border-line-strong pt-[0.8rem]">
          <p className="m-0 font-display text-[1.9rem] font-bold text-green">
            37
          </p>
          <p className="m-0 mt-[0.2rem] font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-2">
            Tahun
          </p>
        </div>
        <div className="border-t border-line-strong pt-[0.8rem]">
          <p className="m-0 font-display text-[1.9rem] font-bold text-green">
            3
          </p>
          <p className="m-0 mt-[0.2rem] font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-2">
            Generasi
          </p>
        </div>
        <div className="border-t border-line-strong pt-[0.8rem]">
          <p className="m-0 font-display text-[1.9rem] font-bold text-green">
            1
          </p>
          <p className="m-0 mt-[0.2rem] font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-2">
            Resipi Kaya
          </p>
        </div>
      </div>
      </section>
    </Reveal>
  );
};

export default Story;
