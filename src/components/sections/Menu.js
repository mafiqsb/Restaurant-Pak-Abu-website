import Reveal from '../UI/Reveal';

const MENU = [
  {
    category: 'Kopi & Teh',
    items: [
      {
        name: 'Kopi O Peng',
        description: 'Hitam pekat, manis ikut suki sendiri',
        price: 3.5,
      },
      {
        name: 'Teh Tarik',
        description: 'Ditarik tinggi, berbuih, klasik',
        price: 3.8,
      },
    ],
  },
  {
    category: 'Roti & Kaya',
    items: [
      {
        name: 'Roti Bakar Kaya',
        description: 'Roti bakar mentega dengan kaya homemade',
        price: 4.5,
      },
      {
        name: 'Roti John Pak Abu',
        description:
          'Kolaborasi daging Ramlee dengan kepingan roti homemade daripada kami',
        price: 7.5,
      },
    ],
  },
  {
    category: 'Nasi & Mee',
    items: [
      {
        name: 'Nasi Lemak Kampung',
        description: 'Sambal pekat, ikan bilis, telur & timun',
        price: 6.9,
      },
      {
        name: 'Nasi Goreng Kampung',
        description: 'Mahukan yang hangat?',
        price: 7.99,
      },
      {
        name: 'Char Kuey Teow',
        description: 'Terpaling mantap',
        price: 12.9,
      },
      {
        name: 'Sambal Udang',
        description: 'Fresh! Pedas! dan secukup rasa!',
        price: 16.5,
      },
    ],
  },
  {
    category: 'Barat Kopitiam',
    items: [
      {
        name: 'Chicken Chop Padu',
        description: 'Paling lakuu',
        price: 11.5,
      },
      {
        name: 'Burger Pak Abu',
        description: 'Kami bawakan kepada anda burger garing dan berapi!',
        price: 15.99,
      },
    ],
  },
];

const Menu = () => {
  return (
    <section
      id="menu"
      className="mx-auto mb-[2rem] mt-[3.5rem] w-[92%] max-w-[60rem] scroll-mt-24"
    >
      <Reveal>
        <div className="mb-[1.6rem] text-center">
          <p className="m-0 mb-[0.6rem] font-mono text-[0.66rem] uppercase tracking-[0.3em] text-red">
            Kad Menu
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4.5vw,2.6rem)] font-bold">
            Pilihan Hari Ini
          </h2>
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="border border-line-strong bg-panel p-[1rem_1.4rem_1.6rem] shadow-[0_22px_50px_-28px_rgba(42,30,20,0.55)]">
        {MENU.map((group, groupIndex) => (
          <div
            key={group.category}
            className={groupIndex > 0 ? 'mt-[1.8rem]' : ''}
          >
            <h3 className="m-0 mb-[0.4rem] mt-[0.5rem] flex items-center gap-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.26em] text-green">
              <span
                aria-hidden
                className="flex-1 border-t border-line-strong"
              />
              <span className="whitespace-nowrap">{group.category}</span>
              <span
                aria-hidden
                className="flex-1 border-t border-line-strong"
              />
            </h3>
            <ul className="m-0 list-none p-0">
              {group.items.map((meal, i) => (
                <li
                  key={meal.name}
                  className={`py-[0.9rem] ${
                    i > 0 ? 'border-t border-dashed border-line' : ''
                  }`}
                >
                  <div className="flex items-baseline gap-[0.75rem]">
                    <div className="min-w-0">
                      <h4 className="m-0 text-[1.18rem] font-bold leading-[1.3]">
                        {meal.name}
                      </h4>
                      <p className="m-0 mt-[0.15rem] text-[0.88rem] italic text-ink-2">
                        {meal.description}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className="min-w-[2rem] flex-1 -translate-y-[0.3rem] border-b border-dotted border-line-strong"
                    />
                    <span className="whitespace-nowrap font-mono text-base font-semibold text-red">
                      RM {meal.price.toFixed(2)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        </div>
      </Reveal>

      <p className="mt-[1.4rem] text-center font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-2">
        Semua harga dalam RM · Termasuk SST jika berkenaan
      </p>
    </section>
  );
};

export default Menu;
