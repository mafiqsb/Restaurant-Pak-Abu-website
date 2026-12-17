const ITEMS = [
  'Kopi O',
  'Roti Bakar',
  'Nasi Lemak',
  'Teh Tarik',
  'Char Kuey Teow',
  'Roti John',
  'Kaya Homemade',
  'Sejak 1987',
];

const Marquee = () => {
  const row = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden border-y border-gold/60 bg-green py-[0.8rem]">
      <div className="flex w-max animate-marquee items-center">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.3em] text-gold"
          >
            <span className="px-6">{item}</span>
            <span aria-hidden className="text-paper/50">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
