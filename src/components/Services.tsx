import Reveal from "./Reveal";

const services = [
  {
    title: "PPF",
    image: "/img/ppf-1.jpeg",
    text: "Film de protección para pintura contra piedras, rayones, insectos y desgaste diario.",
  },
  {
    title: "Cerámicos",
    image: "/img/ceramico.jpeg",
    text: "Mayor brillo, repelencia al agua y protección prolongada para mantener el vehículo impecable.",
  },
  {
    title: "Polarizados",
    image: "/img/polarizado.jpeg",
    text: "Privacidad, estética y confort térmico para autos, camionetas y maquinaria.",
  },
  {
    title: "Ópticas",
    image: "/img/opticas.jpeg",
    text: "Recuperamos transparencia, estética y seguridad en ópticas opacas o deterioradas.",
  },
  {
    title: "Interior premium",
    image: "/img/interior.jpeg",
    text: "Limpieza profunda, desarme y reacondicionamiento interior de punta a punta.",
  },
  {
    title: "Shop detailing",
    image: "/img/salon.jpeg",
    text: "Productos, accesorios, microfibras, shampoos, ceras, pads y herramientas.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="section py-24 md:py-32">
      <Reveal>
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-300">
            Servicios
          </p>
          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Soluciones para proteger, renovar y elevar tu vehículo.
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 80}>
            <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:border-sky-400/40">
              <img
                src={service.image}
                alt={service.title}
                className="h-[430px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="p-6">
                <p className="text-sm font-bold text-sky-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-2xl font-black">{service.title}</h3>
                <p className="mt-4 leading-7 text-white/60">{service.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}