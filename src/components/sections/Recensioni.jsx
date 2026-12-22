import { cn } from "../../lib/cn";
import { Eyebrow } from "../ui/Eyebrow";

/**
 * No reviews yet, so the cards say so honestly: no invented patients, no
 * invented words. To publish a real review, replace that card with
 * `{ text, name, detail }` (the review, the name as the patient allows it,
 * the kind of percorso) and drop `placeholder: true`.
 */
const reviews = [
  {
    placeholder: true,
    text: "",
    detail: "",
  },
  {
    placeholder: true,
    text: "",
    detail: "",
  },
  {
    placeholder: true,
    text: "",
    detail: "",
  },
];

export function Recensioni() {
  return (
    <section id="recensioni" className="bg-wash scroll-mt-24">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="max-w-[44ch]" data-reveal>
          <Eyebrow>dicono di me</Eyebrow>
          <h2
            className="u-display text-petrol-deep font-semibold tracking-[-0.03em]
                       text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.06]"
          >
            Chi ha già fatto il percorso
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5 lg:gap-6">
          {reviews.map((r, i) => (
            <figure
              key={i}
              data-reveal
              className="relative flex flex-col bg-white rounded-[1.4rem] p-6 pt-5 m-0 shadow-[var(--shadow-lift)]"
            >
              <span
                aria-hidden="true"
                className="u-display text-[46px] leading-[0.7] text-amber/25 select-none"
              >
                &#8220;
              </span>

              <blockquote
                className={cn(
                  "mt-2 mb-0 mx-0 p-0 text-[15px] leading-[1.62]",
                  r.placeholder ? "text-ink2/75 italic" : "text-ink"
                )}
              >
                {r.text}
              </blockquote>

              <figcaption className="mt-auto pt-5 flex items-center gap-3">
                <span
                  className={cn(
                    "w-9 h-9 rounded-full shrink-0 grid place-content-center u-display text-[15px] font-semibold text-white",
                    r.placeholder && "border border-dashed border-petrol/30"
                  )}
                  style={r.placeholder ? undefined : { background: "linear-gradient(135deg, #14606B, #4F6A28)" }}
                  aria-hidden="true"
                >
                  {r.placeholder ? null : r.name.trim().charAt(0)}
                </span>
                <span className="leading-tight">
                  <span className="block text-[14px] font-semibold text-petrol-deep">
                    {r.placeholder ? "In arrivo" : r.name}
                  </span>
                  <span className="block text-[12px] text-ink2">{r.detail}</span>
                </span>
              </figcaption>

            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
