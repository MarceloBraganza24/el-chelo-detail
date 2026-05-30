import Reveal from "./Reveal";

const brands = ["XPEL", "GARWARE", "CERAMIC PRO", "DETAILING SHOP", "PPF STUDIO"];

export default function Brands() {
  return (
    <section className="border-y border-white/10 bg-black py-12">
      <Reveal>
        <div className="section">
          <p className="mb-6 text-center text-sm uppercase tracking-[0.3em] text-white/40">
            Trabajamos con productos y marcas de calidad
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {brands.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-black tracking-[0.2em] text-white/70"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}