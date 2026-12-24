const HOURS = [
  { day: 'Isnin – Jumaat', time: '7 pagi – 10 malam' },
  { day: 'Sabtu – Ahad', time: '7 pagi – 11 malam' },
  { day: 'Cuti umum', time: 'Dibuka sepanjang tahun' },
];

const Visit = () => (
  <section id="visit" className="scroll-mt-20 px-[6vw] py-24 lg:py-32">
    <div className="mx-auto max-w-[80rem]">
      <h2 className="m-0 text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none">
        Singgah makan
      </h2>

      <div className="mt-12 grid gap-12 border-t border-arang/20 pt-10 md:grid-cols-3">
        <div>
          <h3 className="m-0 text-2xl font-semibold">Waktu operasi</h3>
          <dl className="m-0 mt-5">
            {HOURS.map((row) => (
              <div key={row.day} className="mb-4">
                <dt className="text-sm text-arang/60">{row.day}</dt>
                <dd className="m-0">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="m-0 text-2xl font-semibold">Alamat</h3>
          <address className="mt-5 not-italic leading-relaxed">
            Lot 543, Jalan Pegaga 7,
            <br />
            Taman Austin, Melaka
          </address>
        </div>

        <div>
          <h3 className="m-0 text-2xl font-semibold">Tempahan</h3>
          <div className="mt-5 flex flex-col items-start gap-2">
            <a href="tel:0136328253" className="text-arang hover:text-cili">
              013-632 8253
            </a>
            <a href="mailto:pakAbu@gmail.com" className="text-arang hover:text-cili">
              pakAbu@gmail.com
            </a>
          </div>
          <a
            href="https://wa.me/60136328253"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block bg-cili px-7 py-4 font-medium text-santan no-underline transition-colors hover:bg-cili-dark"
          >
            WhatsApp kami
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Visit;
