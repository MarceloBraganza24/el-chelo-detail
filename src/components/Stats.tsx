import Reveal from "./Reveal";

const stats = [
  ["PPF", "Protección de pintura"],
  ["Cerámicos", "Brillo y durabilidad"],
  ["Polarizados", "Confort y privacidad"],
  ["Carhué", "Atención regional"],
];

export default function Stats() {
  return (
    <section className="section relative z-20 py-10">
      <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl md:grid-cols-4">
        {stats.map(([title, text], index) => (
          <Reveal key={title} delay={index * 80}>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
              <p className="text-3xl font-black text-sky-300">{title}</p>
              <p className="mt-2 text-sm text-white/60">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}