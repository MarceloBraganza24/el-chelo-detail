import Image from "next/image";

const whatsapp = "https://wa.me/5492923569452";

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="section flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/img/logo.webp"
            alt="El Chelo Detail"
            width={46}
            height={46}
            className="rounded-full border border-white/10 object-cover"
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-white">
              El Chelo
            </p>
            <p className="text-xs text-sky-300">Detail · PPF · Polarizados</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          <a href="#servicios" className="hover:text-white">Servicios</a>
          <a href="#trabajos" className="hover:text-white">Trabajos</a>
          <a href="#proceso" className="hover:text-white">Proceso</a>
          <a href="#contacto" className="hover:text-white">Contacto</a>
        </nav>

        <a
          href={whatsapp}
          target="_blank"
          className="rounded-full bg-sky-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-sky-300"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}