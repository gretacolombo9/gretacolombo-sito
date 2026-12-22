import { useState } from "react";
import { cn } from "../../lib/cn";
import { Curve } from "../ui/Curve";
import { Eyebrow } from "../ui/Eyebrow";

const faq = [
  {
    q: "Mi darai una dieta uguale per tutti?",
    a: "No. Il piano nasce dalla tua anamnesi, dalle tue misure, dai tuoi orari e da cosa ti piace mangiare.",
  },
  {
    q: "Devo pesare tutto?",
    a: "All'inizio sì, per qualche settimana: serve a te per calibrare l'occhio, non a me per controllarti. Poi si passa alle porzioni a occhio e alla bilancia si torna solo se serve.",
  },
  {
    q: "Posso fare tutto online?",
    a: "Sì. L'unica differenza è la composizione corporea: online ti spiego come prendere circonferenze e peso a casa, e usiamo quelle. Se preferisci la BIA, la facciamo alla prima visita in studio.",
  },
  {
    q: "Puoi seguirmi se ho una patologia?",
    a: "Il biologo nutrizionista in Italia non formula diagnosi e non prescrive farmaci. Posso elaborare il piano nutrizionale a partire da una diagnosi del tuo medico, e resto volentieri in contatto con lui durante il percorso.",
  },
];

/** Accordion: one answer open at a time, the first one open by default. */
export function Domande() {
  const [open, setOpen] = useState(0);

  return (
    <section id="domande" className="bg-white scroll-mt-24">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 pb-14 md:pb-20 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>domande frequenti</Eyebrow>
            <h2
              className="u-display text-petrol-deep font-semibold tracking-[-0.03em]
                         text-[clamp(1.65rem,3.1vw,2.3rem)] leading-[1.06]"
            >
              Quello che mi chiedono sempre
            </h2>
          </div>

          <div className="lg:col-span-8" data-reveal>
            {faq.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className="border-b border-petrol/12 first:border-t first:border-petrol/12"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={"faq-" + i}
                      className="w-full flex items-start justify-between gap-6 py-5 text-left bg-transparent border-0 cursor-pointer"
                    >
                      <span className="u-display text-[17px] md:text-[18px] font-semibold tracking-[-0.015em] text-petrol-deep">
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 mt-1 w-7 h-7 rounded-full grid place-content-center transition-all duration-400 ease-out",
                          isOpen ? "bg-amber text-white rotate-45" : "bg-petrol/[0.07] text-petrol"
                        )}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M12 5.5v13M5.5 12h13" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id={"faq-" + i} className={cn("acc-body", isOpen && "is-open")}>
                    <div>
                      <p className="pb-6 pr-10 max-w-[64ch] text-[15.5px] leading-[1.7] text-ink2 m-0">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Curve fill="#E3EDEC" />
    </section>
  );
}
