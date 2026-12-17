import Reveal from '../UI/Reveal';
import tehTarik from '../../assets/dishes/teh-tarik.jpg';
import kayaToast from '../../assets/dishes/kaya-toast.jpg';
import rotiCanai from '../../assets/dishes/roti-canai.jpg';
import nasiLemak from '../../assets/dishes/nasi-lemak.jpg';
import charKueyTeow from '../../assets/dishes/char-kuey-teow.jpg';
import interior from '../../assets/dishes/interior.jpg';

const DISHES = [
  { img: tehTarik, name: 'Teh Tarik', note: 'Ditarik tinggi, berbuih' },
  { img: kayaToast, name: 'Roti Bakar Kaya', note: 'Mentega & kaya homemade' },
  { img: nasiLemak, name: 'Nasi Lemak Kampung', note: 'Sambal pekat, ikan bilis' },
  { img: charKueyTeow, name: 'Char Kuey Teow', note: 'Kuali panas, wok hei' },
  { img: rotiCanai, name: 'Roti Canai', note: 'Rangup, kari dal' },
  { img: interior, name: 'Suasana Kopitiam', note: 'Meja marmar sejak 1987' },
];

const Gallery = () => {
  return (
    <section
      id="galeri"
      className="mx-auto mb-[4rem] mt-[4rem] w-[92%] max-w-[60rem] scroll-mt-28"
    >
      <Reveal>
        <div className="mb-[1.6rem] text-center">
          <p className="m-0 mb-[0.6rem] font-mono text-[0.66rem] uppercase tracking-[0.3em] text-red">
            Galeri
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4.5vw,2.6rem)] font-bold">
            Hidangan Kami
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-[1rem] md:grid-cols-3">
        {DISHES.map((dish, i) => (
          <Reveal key={dish.name} delay={i * 90}>
            <figure className="group m-0 overflow-hidden border border-line-strong bg-panel">
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.img}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover sepia-[0.15] transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <figcaption className="border-t border-line-strong px-[0.9rem] py-[0.7rem]">
                <p className="m-0 text-[0.9rem] font-bold leading-tight">
                  {dish.name}
                </p>
                <p className="m-0 mt-[0.15rem] font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-2">
                  {dish.note}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
