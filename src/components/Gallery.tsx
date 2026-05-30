import Reveal from "./Reveal";

const images = [
  ["/img/hero.jpeg", "Protección vehicular"],
  ["/img/ppf-1.jpeg", "Aplicación PPF"],
  ["/img/interior.jpeg", "Interior completo"],
  ["/img/salon.jpeg", "Studio PPF"],
  ["/img/opticas.jpeg", "Restauración de ópticas"],
  ["/img/bmw.jpeg", "Vehículos premium"],
  ["/img/maquinaria.jpeg", "Maquinaria agrícola"],
  ["/img/shop.jpeg", "El Chelo Shop"],
];

export default function Gallery() {
  return (
    <section id="trabajos" className="bg-white/[0.03] py-24 md:py-32">
      <div className="section">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-300">
              Trabajos
            </p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Detalles que se ven. Protección que se siente.
            </h2>
            <p className="mt-5 text-white/60">
              Una galería pensada para imágenes verticales, sin recortes
              agresivos y con estética premium.
            </p>
          </div>
        </Reveal>

        <div className="columns-1 gap-6 space-y-6 md:columns-2 xl:columns-3">
          {images.map(([src, title], index) => (
            <Reveal key={src} delay={index * 70} className="break-inside-avoid">
              <article className="group relative mb-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
                <img
                  src={src}
                  alt={title}
                  className="w-full object-contain transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-5 left-5">
                  <p className="rounded-full bg-black/50 px-4 py-2 text-sm font-bold backdrop-blur">
                    {title}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}