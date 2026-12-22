import { PHOTOS } from "../../data/brand";
import { Button } from "../ui/Button";
import { Curve } from "../ui/Curve";
import { Icon } from "../ui/Icon";
import { Portrait } from "../ui/Portrait";

/** Opening section. Its entrance is the page's one authored motion moment. */
export function Hero() {
  return (
    <section id="top" className="relative">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(115% 85% at 80% 4%, rgba(240,168,30,0.30) 0%, rgba(79,163,168,0.20) 42%, rgba(241,245,244,0) 74%)," +
            "radial-gradient(85% 70% at 2% 92%, rgba(20,96,107,0.20) 0%, rgba(241,245,244,0) 62%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20">
          <div className="lg:col-span-7">
            <h1
              className="u-display text-petrol-deep font-semibold tracking-[-0.035em]
                         text-[clamp(2.3rem,5.4vw,3.75rem)] leading-[0.98]"
            >
              <span className="mask">
                <span data-hero-line className="block">Un percorso</span>
              </span>
              <span className="mask">
                <span data-hero-line className="block">nutrizionale</span>
              </span>
              <span className="mask">
                <span data-hero-line className="block u-script font-light text-amber">
                  costruito su di te.
                </span>
              </span>
            </h1>

            <p data-hero-sub className="mt-7 max-w-[54ch] text-[16.5px] md:text-[17px] leading-[1.7] text-ink2">
              Sono biologa nutrizionista. Parto da dati oggettivi — anamnesi, composizione corporea,
              le tue giornate reali — e costruisco un piano alimentare che si adatti a qualsiasi esigenza.{" "}
              <strong className="font-semibold text-ink">
                Niente diete lampo, niente alimenti vietati.
              </strong>
            </p>

            <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#contatti" size="lg">
                Prenota una consulenza
                <Icon name="arrow" className="w-[18px] h-[18px]" />
              </Button>
              <Button href="#percorso" variant="outline" size="lg">
                Come lavoro
              </Button>
            </div>

            <p data-hero-cta className="mt-6 text-[13.5px] text-ink2/85">
              Prima visita 80&#8239;€, controlli 40&#8239;€. Il primo contatto di 15 minuti è gratuito.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div
              data-hero-photo
              className="relative mx-auto max-w-[300px] lg:max-w-[330px] lg:ml-auto lg:mr-0"
            >
              <div
                className="absolute -inset-4 md:-inset-6 -z-10 rounded-[46%_54%_42%_58%/52%_44%_56%_48%]"
                style={{
                  background: "linear-gradient(150deg, #14606B 0%, #4F6A28 52%, #F0A81E 100%)",
                  opacity: 0.85,
                }}
                aria-hidden="true"
              />
              <Portrait
                src={PHOTOS.hero}
                alt="La dott.ssa Greta Colombo in camice bianco"
                className="rounded-[2rem] shadow-[var(--shadow-deep)]"
              />
            </div>
          </div>
        </div>
      </div>

      <Curve fill="#FFFFFF" />
    </section>
  );
}
