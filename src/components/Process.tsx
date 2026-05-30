import Reveal from "./Reveal";

const steps = [
  ["01", "Evaluación", "Analizamos el estado del vehículo y qué zonas conviene proteger."],
  ["02", "Presupuesto", "Armamos un pack personalizado según necesidad y objetivo."],
  ["03", "Trabajo técnico", "Aplicamos el tratamiento con productos y materiales profesionales."],
  ["04", "Entrega final", "El vehículo se entrega limpio, protegido y con terminación premium."],
];

export default function Process() {
  return (
    <section id="proceso" className="section py-24 md:py-32">
      <Reveal>
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-300">
            Proceso
          </p>
          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Un método claro para un resultado superior.
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-4">
        {steps.map(([number, title, text], index) => (
          <Reveal key={number} delay={index * 100}>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7">
              <p className="text-5xl font-black text-sky-400/40">{number}</p>
              <h3 className="mt-8 text-xl font-black">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/60">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}