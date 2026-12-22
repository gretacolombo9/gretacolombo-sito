import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

/** Full-width call-to-action band between the reviews and the FAQ. */
export function Fascia() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(112deg, #0D3A42 0%, #14606B 52%, #1E7F73 100%)" }}
    >
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7" data-reveal>
          <div>
            <h2
              className="u-display text-white font-semibold tracking-[-0.03em]
                         text-[clamp(1.55rem,2.9vw,2.15rem)] leading-[1.1] max-w-[22ch]"
            >
              Consulenze in studio o online
            </h2>
            <p className="mt-3 text-[16px] text-mist max-w-[48ch]">
              Stessa visita, stesse misure discusse insieme. Il videoconsulto dura quanto quello in studio.
            </p>
          </div>
          <Button href="#contatti" variant="onDark" size="lg" className="shrink-0 self-start lg:self-auto">
            Prenota una consulenza
            <Icon name="arrow" className="w-[18px] h-[18px]" />
          </Button>
        </div>
      </div>
    </section>
  );
}
