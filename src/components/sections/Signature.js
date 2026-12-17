import kopiO from '../../assets/dishes/kopi-o.jpg';
import Reveal from '../UI/Reveal';

const Signature = () => {
  return (
    <section
      id="signature"
      className="mx-auto mt-[4rem] w-[92%] max-w-[60rem] scroll-mt-28"
    >
      <Reveal>
        <div className="grid grid-cols-1 overflow-hidden border border-line-strong bg-panel shadow-[0_22px_50px_-28px_rgba(42,30,20,0.55)] md:grid-cols-2">
          <div className="group overflow-hidden">
            <img
              src={kopiO}
              alt="Kopi O dalam cawan kaca klasik"
              className="h-full min-h-[16rem] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:min-h-full"
            />
          </div>

          <div className="flex flex-col justify-center p-[2rem_2.2rem] md:p-[2.6rem]">
            <p className="m-0 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-red">
              Jom Rasa!
            </p>
            <h2 className="m-0 mt-[0.7rem] text-[clamp(1.7rem,4vw,2.4rem)] font-bold leading-[1.15]">
              Kopi O Klasik
            </h2>
            <p className="m-0 mt-[1rem] text-base leading-[1.75] text-ink-2">
              Biji kopi tempatan, digoreng sendiri setiap minggu dan ditapis
              guna sarung kain. Pekat, pahit-manis, dan selalu panas.
            </p>

            <ul className="m-0 mt-[1.4rem] list-none space-y-[0.6rem] p-0">
              <li className="flex items-baseline gap-[0.75rem] border-b border-dashed border-line pb-[0.6rem] text-[0.95rem]">
                <span className="font-mono text-[0.8rem] font-semibold text-green">
                  RM 3.50
                </span>
                <span className="text-ink-2">Kopi O panas atau peng</span>
              </li>
              <li className="flex items-baseline gap-[0.75rem] border-b border-dashed border-line pb-[0.6rem] text-[0.95rem]">
                <span className="font-mono text-[0.8rem] font-semibold text-green">
                  RM 3.80
                </span>
                <span className="text-ink-2">Kopi susu sejat · susu pekat</span>
              </li>
              <li className="flex items-baseline gap-[0.75rem] text-[0.95rem]">
                <span className="font-mono text-[0.8rem] font-semibold text-green">
                  RM 4.00
                </span>
                <span className="text-ink-2">Kopi cham · campur teh</span>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Signature;
