import { BRAND, NAV } from "../../data/brand";

export function Footer() {
  return (
    <footer className="bg-petrol-deep text-mist/80">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 py-14 md:py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={BRAND.mark} alt="" height="34" style={{ height: 34, width: "auto" }} draggable="false" />
              <span className="leading-[1.1]">
                <span className="block u-display text-white text-[18px] font-semibold tracking-[-0.02em]">
                  Dott.ssa {BRAND.name}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-mist/60">{BRAND.role}</span>
              </span>
            </div>
            <p className="mt-5 text-[14.5px] leading-[1.65] max-w-[42ch]">
              Consulenze nutrizionali in studio a Torino e online. Piani costruiti sui dati, spiegati uno
              per uno.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-mist/55 font-sans font-semibold mb-4">
              Pagine
            </h2>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={"#" + n.id}
                    className="text-[14.5px] text-mist/85 no-underline transition-colors duration-300 hover:text-white"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-mist/55 font-sans font-semibold mb-4">
              Contatti
            </h2>
            <ul className="space-y-2.5 list-none m-0 p-0 text-[14.5px]">
              <li>
                <a href={BRAND.phoneHref} className="text-mist/85 no-underline hover:text-white transition-colors">
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={"mailto:" + BRAND.email}
                  className="text-mist/85 no-underline hover:text-white transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>{BRAND.address}</li>
              <li className="pt-1 text-mist/60">{BRAND.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-mist/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12.5px] text-mist/55 m-0 max-w-[62ch]">
            {BRAND.albo} · {BRAND.piva} · Le informazioni presenti in questa pagina non sostituiscono il
            parere del medico curante.
          </p>
        </div>
      </div>
    </footer>
  );
}
