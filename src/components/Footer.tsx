export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-xl font-black">El Chelo Detail</p>
          <p className="mt-2 text-sm text-white/50">
            Detail · PPF · Polarizados · Protección vehicular
          </p>
        </div>

        <div className="text-sm text-white/60 md:text-right">
          <p>9 de Julio 876 · Carhué</p>
          <p>2923 56-9452</p>
          <p>@elchelo_detail</p>
        </div>
      </div>
    </footer>
  );
}