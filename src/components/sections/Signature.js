import asamPedas from '../../assets/kampung/asam-pedas-tenggiri.jpg';
import masakLemak from '../../assets/kampung/masak-lemak-daging-salai.jpg';
import Reveal from '../UI/Reveal';

const SIGNATURES = [
  {
    img: asamPedas,
    name: 'Asam Pedas',
    note: 'Kuah merah yang pekat, masam dari asam jawa dan wangi daun kesum. Sedap dimakan dengan nasi putih panas.',
    ingredients: 'Asam jawa, cili kering, daun kesum, bendi',
  },
  {
    img: masakLemak,
    name: 'Masak Lemak Cili Api',
    note: 'Santan segar dan kunyit hidup direneh bersama daging salai. Pedasnya datang perlahan, baunya sampai ke meja.',
    ingredients: 'Santan, kunyit hidup, cili padi, serai',
  },
];

const Signature = () => (
  <section id="signature" className="scroll-mt-20 px-[6vw] py-24 lg:py-32">
    <div className="mx-auto max-w-[80rem]">
      <h2 className="m-0 max-w-[36rem] text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.02]">
        Dua lauk yang paling dicari
      </h2>

      <div className="mt-14 flex flex-col gap-20 lg:gap-28">
        {SIGNATURES.map((item, i) => (
          <Reveal key={item.name}>
            <article className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
              <div className={`md:col-span-6 ${i % 2 ? 'md:order-2' : ''}`}>
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="block aspect-square w-full object-cover"
                />
              </div>
              <div className="md:col-span-6">
                <h3 className="m-0 text-[clamp(2rem,3.5vw,2.75rem)] font-semibold leading-tight">
                  {item.name}
                </h3>
                <p className="m-0 mt-5 max-w-[26rem] text-lg leading-relaxed text-arang/75">
                  {item.note}
                </p>
                <p className="m-0 mt-8 max-w-[26rem] border-t border-arang/20 pt-4 text-sm text-arang/60">
                  {item.ingredients}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Signature;
