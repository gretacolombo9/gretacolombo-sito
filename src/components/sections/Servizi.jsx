import { cn } from "../../lib/cn";
import { Curve } from "../ui/Curve";
import { Eyebrow } from "../ui/Eyebrow";
import { Icon } from "../ui/Icon";
import { ServiceMark } from "../ui/ServiceMark";

/** `lead` marks the main service: it gets the deeper shadow and the amber ring. */
const items = [
  {
    mark: "scheda",
    tint: "bg-sand",
    ring: "#B4600C",
    price: "80",
    unit: "prima visita",
    title: "Prima visita nutrizionale",
    meta: "60 minuti",
    body: "Anamnesi alimentare e clinica, misure di composizione corporea, obiettivi. Esci con un quadro chiaro di dove sei e dove possiamo arrivare.",
    points: ["Bioimpedenziometria", "Piano entro 7 giorni"],
    lead: true,
  },
  {
    mark: "controlli",
    tint: "bg-wash",
    ring: "#14606B",
    price: "40",
    unit: "a visita",
    title: "Visite di controllo",
    meta: "Settimanali o mensili",
    body: "Rimisuriamo, guardiamo cosa ha funzionato e correggiamo il piano. La frequenza la scegliamo insieme alla prima visita.",
    points: ["Piano aggiornato sul risultato"],
  },
  {
    mark: "cura",
    tint: "bg-mint",
    ring: "#4F6A28",
    price: null,
    unit: "su valutazione",
    title: "Situazioni particolari",
    meta: "Da concordare",
    body: "Alimentazione vegetariana e vegana, gravidanza e allattamento, sport, gestione nutrizionale in accordo con il medico curante.",
    points: ["In accordo con il medico curante"],
  },
];

export function Servizi() {
  return (
    <section id="servizi" className="bg-wash scroll-mt-24">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="max-w-[48ch]" data-reveal>
          <Eyebrow>servizi</Eyebrow>
          <h2
            className="u-display text-petrol-deep font-semibold tracking-[-0.03em]
                       text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.06]"
          >
            Consulenze e percorsi
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-ink2">
            Si parte sempre dalla prima visita; poi ci si rivede ogni settimana o ogni mese, a seconda
            di cosa serve. Nessun pacchetto da acquistare in anticipo: paghi la visita che fai.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5 lg:gap-6">
          {items.map((s) => (
            <article
              key={s.title}
              data-reveal
              className={cn(
                "group flex flex-col bg-white rounded-[1.4rem] p-6 transition-transform duration-500 ease-out hover:-translate-y-1",
                s.lead ? "shadow-[var(--shadow-deep)] ring-1 ring-amber/25" : "shadow-[var(--shadow-lift)]"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn("w-12 h-12 rounded-[0.95rem] grid place-content-center shrink-0", s.tint)}
                  style={{ color: s.ring }}
                >
                  <ServiceMark name={s.mark} className="w-6 h-6" />
                </span>
                <span className="text-right leading-none pt-1">
                  {s.price ? (
                    <>
                      <span className="u-display u-num text-petrol-deep text-[30px] font-semibold tracking-[-0.03em]">
                        {s.price}
                      </span>
                      <span className="u-display text-petrol-deep text-[19px] font-semibold">&#8239;€</span>
                    </>
                  ) : (
                    <span className="u-display text-petrol-deep text-[19px] font-semibold tracking-[-0.02em]">
                      Su misura
                    </span>
                  )}
                  <span className="block mt-1.5 text-[10.5px] uppercase tracking-[0.14em] text-ink2">
                    {s.unit}
                  </span>
                </span>
              </div>

              <h3 className="mt-5 u-display text-[19px] leading-[1.18] font-semibold tracking-[-0.02em] text-petrol-deep">
                {s.title}
              </h3>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-olive">{s.meta}</p>
              <p className="mt-3.5 text-[15px] leading-[1.62] text-ink2">{s.body}</p>

              <ul className="mt-auto pt-5 border-t border-petrol/10 space-y-2 list-none mx-0 mb-0 px-0 pb-0">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-[13.5px] leading-snug text-ink">
                    <Icon name="check" className="w-3.5 h-3.5 mt-[3px] shrink-0 text-amber" strokeWidth={2.2} />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-7 text-[13.5px] text-ink2 max-w-[70ch]" data-reveal>
          Prestazione sanitaria esente IVA ai sensi dell'art. 10 DPR 633/72. Il primo contatto
          conoscitivo di 15 minuti è gratuito.
        </p>
      </div>
      <Curve fill="#FFFFFF" />
    </section>
  );
}
