/**
 * Everything that identifies the practice lives here, so changing a phone
 * number, the studio address or a photo is a one-line edit.
 * Files referenced below are served from public/asset/.
 */
export const BRAND = {
  mark: "/asset/monogram.png",
  name: "Greta Colombo",
  role: "Biologa Nutrizionista",
  phone: "+39 392 526 2535",
  phoneHref: "tel:+393925262535",
  email: "gretacolombo07@gmail.com",
  address: "Corso Unione Sovietica 125, Torino",
  hours: "Lun–Gio 9:00–18:00 · Ven 9:00–13:00",
  albo: "Ordine Nazionale dei Biologi, sez. A — n. AA_000",
  piva: "P. IVA 00000000000",
};

/**
 * Contact form delivery (Web3Forms). The access key decides which inbox gets
 * the messages: it is set in `.env.local` as VITE_FORM_KEY, never in the code.
 * To send to a different address, create a new key for that address.
 * The key is public by design (it ends up in the built page).
 */
export const FORM = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: import.meta.env.VITE_FORM_KEY || "",
  subject: "Nuova richiesta dal sito - Dott.ssa Greta Colombo",
};

export const PHOTOS = {
  hero: "/asset/hero.jpeg",
  about: "/asset/about_portrait.jpeg",
};

export const NAV = [
  { id: "chi-sono", label: "Chi sono" },
  { id: "servizi", label: "Servizi" },
  { id: "recensioni", label: "Recensioni" },
  { id: "domande", label: "Domande" },
  { id: "contatti", label: "Contatti" },
];
