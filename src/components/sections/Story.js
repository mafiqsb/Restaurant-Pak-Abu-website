import interior from '../../assets/kampung/kedai.jpg';
import Reveal from '../UI/Reveal';

const Story = () => (
  <section id="story" className="scroll-mt-20 bg-santan-2">
    <div className="grid md:grid-cols-2">
      <img
        src={interior}
        alt="Suasana kopitiam dengan meja marmar dan kaunter kayu"
        loading="lazy"
        className="block h-full max-h-[44rem] min-h-[20rem] w-full object-cover"
      />
      <div className="flex items-center px-[6vw] py-20 md:px-16 lg:px-24">
        <Reveal>
          <h2 className="m-0 text-[clamp(2.5rem,4.5vw,3.75rem)] font-semibold leading-[1.02]">
            Sejak 1987
          </h2>
          <p className="m-0 mt-8 max-w-[32rem] text-lg leading-relaxed text-arang/80">
            Kopitiam Pak Abu dibuka pada 1987 di sudut Jalan Pegaga, Melaka. Kopi
            ditapis dengan sarung kain, roti dibakar atas arang, dan resipi kaya
            masih dari buku tulisan tangan atuk.
          </p>
          <p className="m-0 mt-5 max-w-[32rem] text-lg leading-relaxed text-arang/80">
            Tiga generasi kemudian, meja marmar masih sama. Yang bertambah cuma
            periuk di dapur: asam pedas, masak lemak dan lauk kampung setiap hari.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Story;
