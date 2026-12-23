import interior from '../../assets/dishes/interior.jpg';
import Reveal from '../UI/Reveal';

const Gallery = () => {
  return (
    <section id="galeri" className="scroll-mt-24">
      <Reveal>
        <div className="relative h-[clamp(20rem,45vh,30rem)] w-full overflow-hidden">
          <img
            src={interior}
            alt="Suasana kopitiam dengan cawan kaca dan meja marmar"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(40,20,19,0.78)_0%,rgba(40,20,19,0.25)_55%,rgba(40,20,19,0.15)_100%)]"
          />
          <div className="absolute inset-x-0 bottom-0 px-[6vw] pb-[2.5rem] text-center">
            <p className="m-0 mb-[0.5rem] font-mono text-[0.66rem] uppercase tracking-[0.3em] text-gold">
              Suasana
            </p>
            <p className="m-0 font-display text-[clamp(1.5rem,3.5vw,2.2rem)] font-bold text-paper">
              Meja marmar, cawan berkelur — sejak 1987.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Gallery;
