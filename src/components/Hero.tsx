import Image from "next/image";
import Reveal from "./Reveal";

const whatsapp = "https://wa.me/5492923569452";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 lg:min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,240,0.22),transparent_38%),linear-gradient(to_bottom,#020617,#030712)]" />

      <div className="section relative z-10 grid items-center gap-12 py-12 lg:grid-cols-[1fr_0.8fr] lg:py-20">
        <Reveal direction="left">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-semibold text-sky-200">
              Detail · PPF · Polarizados
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Protección premium para vehículos que merecen más.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
              Especialistas en PPF, tratamientos cerámicos, polarizados,
              restauración de ópticas y detailing profesional en Carhué y la zona.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsapp}
                target="_blank"
                className="rounded-full bg-sky-400 px-7 py-4 text-center font-bold text-black transition hover:bg-sky-300"
              >
                Solicitar presupuesto
              </a>

              <a
                href="#trabajos"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10"
              >
                Ver trabajos
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={180}>
          <div className="relative mx-auto w-full max-w-[430px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-sky-400/20 blur-3xl" />
            <Image
              src="/img/hero.jpeg"
              alt="El Chelo Detail"
              width={900}
              height={1400}
              priority
              className="relative h-[620px] w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}