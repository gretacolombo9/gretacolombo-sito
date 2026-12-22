import { BRAND, PHOTOS } from "../../data/brand";
import { Curve } from "../ui/Curve";
import { Eyebrow } from "../ui/Eyebrow";
import { Portrait } from "../ui/Portrait";

export function ChiSono() {
  return (
    <section id="chi-sono" className="bg-white scroll-mt-24">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center py-14 md:py-20 lg:py-24">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div data-about-photo className="relative max-w-[330px] mx-auto lg:mx-0">
              <div
                className="absolute -bottom-5 -left-5 w-2/3 h-2/3 -z-10 rounded-[2rem]"
                style={{ background: "linear-gradient(140deg, #F0A81E 0%, #4FA3A8 100%)", opacity: 0.8 }}
                aria-hidden="true"
              />
              <Portrait
                src={PHOTOS.about}
                alt="Ritratto della dott.ssa Greta Colombo"
                position="50% 0%"
                className="rounded-[2rem] shadow-[var(--shadow-lift)]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2" data-reveal>
            <Eyebrow>chi sono</Eyebrow>
            <h2
              className="u-display text-petrol-deep font-semibold tracking-[-0.03em]
                         text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.06]"
            >
              Dott.ssa {BRAND.name}
            </h2>

            <div className="mt-6 space-y-4 max-w-[62ch] text-[16px] leading-[1.72] text-ink2">
              <p>
                Lavoro così: ascolto la tua storia, misuro quello che si può misurare e ti spiego il
                perché di ogni scelta. Se voluto compongo anche il carrello della spesa, in modo da guidarti al 100%.
              </p>
            </div>

            <p
              className="mt-9 u-display text-petrol-deep
                         text-[clamp(1.2rem,2.1vw,1.5rem)] leading-[1.4] font-semibold tracking-[-0.02em] max-w-[32ch]"
            >
              Il mio obiettivo non è farti perdere peso in fretta. È lasciarti, alla fine del percorso,
              la capacità di mangiare bene da solo.
            </p>
          </div>
        </div>
      </div>
      <Curve fill="#E3EDEC" />
    </section>
  );
}
