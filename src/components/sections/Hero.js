import { useState } from 'react';
import { HERO_DISHES } from '../../data/menu';

const Hero = () => {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: null });
  const [paused, setPaused] = useState(false);

  const show = (index) =>
    setSlide((slide) =>
      index === slide.active ? slide : { active: index, previous: slide.active }
    );

  const playState = { animationPlayState: paused ? 'paused' : 'running' };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-arang px-[6vw] text-santan"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[58svh] overflow-hidden lg:h-full">
        {HERO_DISHES.map((dish, i) => (
          <div
            key={dish.name}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ${
              i === active ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Gambar sebelumnya terus zoom semasa pudar supaya tak melompat */}
            <img
              src={dish.img}
              alt={i === active ? dish.name : ''}
              className={`h-full w-full object-cover object-right lg:object-center ${
                i === active || i === previous ? 'animate-zoom-in' : ''
              }`}
              style={playState}
            />
          </div>
        ))}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-arang via-transparent to-arang/60 lg:bg-gradient-to-r lg:from-arang/90 lg:via-arang/40 lg:via-40% lg:to-transparent lg:to-65%"
        />
      </div>

      <div className="mx-auto flex w-full max-w-[80rem] flex-1 flex-col justify-end pt-[46svh] lg:justify-center lg:pt-24">
        <div className="max-w-[34rem] animate-fade-up">
          <h1 className="m-0 text-[clamp(3rem,6.5vw,5.75rem)] font-semibold leading-[0.98]">
            Masakan kampung Melaka
          </h1>
          <p className="m-0 mt-6 max-w-[28rem] text-lg leading-relaxed text-santan/80">
            Asam pedas, masak lemak cili api dan lauk harian, dimasak di Kopitiam
            Pak Abu sejak 1987.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#menu"
              className="bg-santan px-8 py-4 font-medium text-arang no-underline transition-colors hover:bg-cili hover:text-santan"
            >
              Lihat menu
            </a>
            <a
              href="#visit"
              className="border-b border-santan/50 pb-1 text-santan no-underline transition-colors hover:border-santan"
            >
              Waktu dan lokasi
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[80rem] items-start gap-4 pb-8">
        <div className="grid flex-1 grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
          {HERO_DISHES.map((dish, i) => (
            <button
              key={dish.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => show(i)}
              className={`flex cursor-pointer flex-col justify-start border-0 bg-transparent p-0 text-left text-sm transition-colors ${
                i === active ? 'text-santan' : 'text-santan/55 hover:text-santan'
              }`}
            >
              <span className="mb-3 block h-px w-full bg-santan/30">
                {i === active && (
                  <span
                    data-testid="hero-progress"
                    className="block h-px origin-left animate-progress bg-santan"
                    style={playState}
                    onAnimationEnd={() => show((i + 1) % HERO_DISHES.length)}
                  />
                )}
              </span>
              {dish.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Mainkan animasi lauk' : 'Jeda animasi lauk'}
          className="h-10 w-10 shrink-0 cursor-pointer border-0 bg-transparent text-xs text-santan/70 hover:text-santan motion-reduce:hidden"
        >
          {paused ? '▶' : '❚❚'}
        </button>
        {/* Ruang untuk butang WhatsApp terapung */}
        <div aria-hidden className="w-12 shrink-0 2xl:hidden" />
      </div>
    </section>
  );
};

export default Hero;
