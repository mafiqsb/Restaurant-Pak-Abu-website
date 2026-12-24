import { useState } from 'react';
import { CATEGORIES } from '../../data/menu';

const Menu = () => {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const category = CATEGORIES.find((item) => item.id === activeId);

  return (
    <section id="menu" className="scroll-mt-20 bg-arang px-[6vw] py-24 text-santan lg:py-32">
      <div className="mx-auto max-w-[80rem]">
        <h2 className="m-0 text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none">Menu</h2>

        <div className="mt-10 flex gap-8 overflow-x-auto border-b border-santan/20">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === activeId}
              onClick={() => setActiveId(item.id)}
              className={`shrink-0 cursor-pointer border-0 border-b-2 border-solid bg-transparent px-0 pb-4 text-base transition-colors focus-visible:-outline-offset-2 focus-visible:outline-santan ${
                item.id === activeId
                  ? 'border-santan text-santan'
                  : 'border-transparent text-santan/55 hover:text-santan'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <ul
          key={category.id}
          className="m-0 mt-12 grid animate-fade-up list-none grid-cols-2 gap-x-5 gap-y-12 p-0 lg:grid-cols-4 lg:gap-x-8"
        >
          {category.dishes.map((dish) => (
            <li key={dish.name} className="group">
              <div className="overflow-hidden">
                <img
                  src={dish.img}
                  alt={dish.name}
                  loading="lazy"
                  className="block aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="m-0 mt-4 text-2xl font-semibold leading-tight">{dish.name}</h3>
              <p className="m-0 mt-2 text-sm leading-relaxed text-santan/65">{dish.note}</p>
              {dish.tag && <p className="m-0 mt-2 text-sm italic text-santan/90">{dish.tag}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Menu;
