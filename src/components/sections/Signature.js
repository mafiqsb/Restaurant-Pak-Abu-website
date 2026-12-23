import kopiO from '../../assets/dishes/kopi-o.jpg';
import Reveal from '../UI/Reveal';

const NOTES = [
  'Biji kopi tempatan, digoreng sendiri setiap minggu',
  'Ditapis guna sarung kain — cara atuk sejak 1987',
  'Pekat, pahit-manis, dan selalu panas',
];

const Signature = () => {
  return (
    <section id="signature" className="scroll-mt-28 px-[6vw] pb-[5.5rem] pt-[1rem]">
      <div className="mx-auto grid max-w-[72rem] grid-cols-1 items-center gap-[3rem] md:grid-cols-2 md:gap-[4.5rem]">
        <Reveal>
          <div className="overflow-hidden">
            <img
              src={kopiO}
              alt="Kopi O dalam cawan kaca klasik"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03] md:aspect-[5/6]"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="m-0 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-red">
              Jom Rasa!
            </p>
            <h2 className="m-0 mt-[1rem] text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.01em]">
              Kopi O <em className="italic text-green">Klasik</em>
            </h2>
            <p className="m-0 mt-[1.4rem] max-w-[30rem] text-[1.02rem] leading-[1.8] text-ink-2">
              Kopi pertama yang dibuka setiap pagi di kopitiam ini. Biji pilihan
              sendiri, rangkaian tradisi yang diwariskan tiga generasi.
            </p>

            <ul className="m-0 mt-[2rem] max-w-[28rem] list-none space-y-[1rem] p-0">
              {NOTES.map((note) => (
                <li key={note} className="flex items-start gap-[0.8rem]">
                  <span
                    aria-hidden
                    className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-red"
                  />
                  <span className="text-[0.98rem] leading-[1.6] text-ink">
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Signature;
