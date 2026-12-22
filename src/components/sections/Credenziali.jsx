import { Icon } from "../ui/Icon";

const items = [
  ["Ordine Nazionale dei Biologi", "iscritta alla sezione A"],
  ["Laurea magistrale LM-61", "Scienze della Nutrizione Umana"],
  ["Bioimpedenziometria", "misure in studio, a ogni controllo"],
  ["In studio e online", "Torino e videoconsulto"],
];

/** Four credentials set as a typographic row, not as stat tiles. */
export function Credenziali() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-7 py-12 md:py-14 list-none m-0 p-0">
          {items.map(([title, detail]) => (
            <li key={title} data-reveal className="flex gap-3">
              <Icon name="check" className="w-[18px] h-[18px] mt-[5px] shrink-0 text-amber" strokeWidth={2} />
              <span>
                <span className="block text-[15px] font-semibold text-petrol-deep leading-snug">{title}</span>
                <span className="block text-[14px] text-ink2 leading-snug mt-0.5">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
