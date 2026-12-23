import Reveal from '../UI/Reveal';
import kayaToast from '../../assets/dishes/kaya-toast.jpg';
import nasiLemak from '../../assets/dishes/nasi-lemak.jpg';
import tehTarik from '../../assets/dishes/teh-tarik.jpg';
import charKueyTeow from '../../assets/dishes/char-kuey-teow.jpg';

const DISHES = [
  {
    img: kayaToast,
    name: 'Roti Bakar Kaya',
    note: 'Mentega & kaya homemade, dibakar atas arang',
  },
  {
    img: nasiLemak,
    name: 'Nasi Lemak Kampung',
    note: 'Sambal pekat, ikan bilis, telur & timun',
  },
  {
    img: tehTarik,
    name: 'Teh Tarik',
    note: 'Ditarik tinggi, berbuih, klasik',
  },
  {
    img: charKueyTeow,
    name: 'Char Kuey Teow',
    note: 'Kuali panas, wok hei, terpaling mantap',
  },
];

const Menu = () => {
  return (
    <section id="menu" className="scroll-mt-24 bg-green px-[6vw] py-[5.5rem]">
      <div className="mx-auto max-w-[68rem]">
        <Reveal>
          <div className="mb-[3.5rem] text-center">
            <p className="m-0 mb-[0.8rem] font-mono text-[0.66rem] uppercase tracking-[0.3em] text-gold">
              Dari Dapur
            </p>
            <h2 className="m-0 text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.01em] text-paper">
              Istimewa <em className="italic text-[#f0e2cc]">Kopitiam</em>
            </h2>
            <div aria-hidden className="mx-auto mt-[1.4rem] h-px w-[64px] bg-gold/70" />
            <p className="mx-auto mt-[1.4rem] max-w-[34rem] text-[1rem] leading-[1.7] text-[rgba(244,237,222,0.72)]">
              Resipi harian yang kekal sama sejak 1987 — dimasak segar, dihidang
              panas.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-[1.6rem] sm:grid-cols-2 lg:grid-cols-4">
          {DISHES.map((dish, i) => (
            <Reveal key={dish.name} delay={i * 100}>
              <figure className="group m-0">
                <div className="relative overflow-hidden">
                  <img
                    src={dish.img}
                    alt={dish.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 bg-[linear-gradient(to_top,rgba(76,29,36,0.92),rgba(76,29,36,0.55)_60%,transparent)] px-[1rem] pb-[1.1rem] pt-[2.4rem]">
                    <p className="m-0 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      {dish.name}
                    </p>
                  </figcaption>
                </div>
                <p className="m-0 mt-[0.9rem] text-[0.9rem] italic leading-[1.6] text-[rgba(244,237,222,0.65)]">
                  {dish.note}
                </p>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
