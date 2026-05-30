import Reveal from "./Reveal";

const whatsapp = "https://wa.me/5492923569452";

export default function CTA() {
  return (
    <section id="contacto" className="section py-24 md:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-sky-400/30 bg-sky-400 p-8 text-black md:p-14">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/30 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.3em]">
              Presupuesto personalizado
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Protegé hoy el valor de tu vehículo.
            </h2>

            <p className="mt-5 max-w-2xl text-lg text-black/70">
              Consultanos por PPF, cerámico, polarizado, ópticas o detailing
              integral. Armamos una solución acorde a lo que buscás proteger.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsapp}
                target="_blank"
                className="rounded-full bg-black px-7 py-4 text-center font-black text-white transition hover:bg-zinc-900"
              >
                Escribir por WhatsApp
              </a>

              <a
                href="https://www.instagram.com/elchelo_detail"
                target="_blank"
                className="rounded-full border border-black/20 px-7 py-4 text-center font-black text-black transition hover:bg-black/10"
              >
                Ver Instagram
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}