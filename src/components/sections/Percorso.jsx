import { Curve } from "../ui/Curve";
import { Eyebrow } from "../ui/Eyebrow";

/** Numbered because the order genuinely carries information. */
const steps = [
  {
    n: "01",
    t: "Primo contatto",
    d: "15 minuti al telefono, gratuiti. Mi racconti cosa cerchi, io ti dico se e come posso aiutarti.",
  },
  {
    n: "02",
    t: "Visita e valutazione",
    d: "In studio o online: anamnesi completa, misure, esami se li hai. Da qui nasce tutto il resto.",
  },
  {
    n: "03",
    t: "Piano e controlli",
    d: "Ricevi il piano entro una settimana. Ci rivediamo ogni settimana o ogni mese, come abbiamo deciso, e lo correggiamo sui risultati.",
  },
];

export function Percorso() {
  return (
    <section id="percorso" className="bg-white scroll-mt-24">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>come lavoro</Eyebrow>
            <h2
              className="u-display text-petrol-deep font-semibold tracking-[-0.03em]
                         text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.06]"
            >
              Tre passaggi, in quest'ordine
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-ink2 max-w-[42ch]">
              Nessuna sorpresa e nessun costo prima che tu abbia deciso.
            </p>
          </div>

          <ol className="lg:col-span-8 list-none m-0 p-0 grid gap-px bg-petrol/10 rounded-[1.5rem] overflow-hidden">
            {steps.map((s) => (
              <li key={s.n} data-reveal className="bg-white p-7 md:p-9 flex flex-col sm:flex-row gap-4 sm:gap-8">
                <span className="u-display u-num text-amber text-[26px] leading-none font-semibold shrink-0 w-12">
                  {s.n}
                </span>
                <span>
                  <span className="block u-display text-[19px] font-semibold text-petrol-deep tracking-[-0.02em]">
                    {s.t}
                  </span>
                  <span className="block mt-2 text-[15.5px] leading-[1.65] text-ink2 max-w-[58ch]">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Curve fill="#E3EDEC" />
    </section>
  );
}
