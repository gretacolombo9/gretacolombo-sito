import { useState } from "react";
import { BRAND, FORM } from "../../data/brand";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { Icon } from "../ui/Icon";

const fieldClass =
  "w-full rounded-xl border border-petrol/18 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink2/55 transition-colors duration-300 ease-out hover:border-petrol/35 focus:border-amber focus:outline-none focus-visible:outline-none";

export function Contatti() {
  const [form, setForm] = useState({ nome: "", email: "", telefono: "", messaggio: "" });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    if (!form.nome.trim()) {
      return setStatus({ type: "error", text: "Manca il nome: scrivi come ti chiami." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) {
      return setStatus({
        type: "error",
        text: "L'indirizzo email non è valido. Controlla la parte dopo la @.",
      });
    }
    // Hidden honeypot: real visitors never fill it, bots do.
    if (e.target.elements.botcheck.checked) return;

    if (!FORM.accessKey) {
      return setStatus({
        type: "error",
        text: "Il modulo non è ancora attivo. Scrivi a " + BRAND.email + ".",
      });
    }

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(FORM.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM.accessKey,
          subject: FORM.subject,
          from_name: "Sito Greta Colombo",
          name: form.nome.trim(),
          email: form.email.trim(),
          telefono: form.telefono.trim() || "non indicato",
          message: form.messaggio.trim() || "(nessun messaggio)",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "send failed");
      setForm({ nome: "", email: "", telefono: "", messaggio: "" });
      setStatus({ type: "ok", text: "Ricevuta. Ti rispondo entro un giorno lavorativo." });
    } catch (err) {
      setStatus({
        type: "error",
        text: "Non sono riuscita a inviare. Riprova o scrivi a " + BRAND.email + ".",
      });
    } finally {
      setSending(false);
    }
  };

  const rows = [
    ["clock", "Orari", BRAND.hours, null],
    ["phone", "Telefono", BRAND.phone, BRAND.phoneHref],
    ["pin", "Studio", BRAND.address, null],
    ["mail", "Email", BRAND.email, "mailto:" + BRAND.email],
  ];

  return (
    <section id="contatti" className="bg-wash scroll-mt-24">
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <Eyebrow>parliamone</Eyebrow>
            <h2
              className="u-display text-petrol-deep font-semibold tracking-[-0.03em]
                         text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.06]"
            >
              Ecco come contattarmi
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-ink2 max-w-[46ch]">
              Rispondo personalmente, di solito entro un giorno lavorativo.
            </p>

            <ul className="mt-9 space-y-5 list-none m-0 p-0">
              {rows.map(([icon, label, value, href]) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-full grid place-content-center bg-white text-amber shadow-[var(--shadow-lift)]">
                    <Icon name={icon} className="w-[19px] h-[19px]" />
                  </span>
                  <span className="pt-1">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-ink2/80">{label}</span>
                    {href ? (
                      <a href={href} className="link-quiet text-[16px] font-medium">
                        {value}
                      </a>
                    ) : (
                      <span className="block text-[16px] font-medium text-petrol-deep">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <form
              onSubmit={submit}
              noValidate
              className="bg-white rounded-[1.6rem] p-6 md:p-9 shadow-[var(--shadow-lift)]"
            >
              <h3 className="u-display text-[20px] font-semibold text-petrol-deep tracking-[-0.02em]">
                Richiedi i 15 minuti conoscitivi
              </h3>
              <p className="mt-2 text-[14.5px] text-ink2">Gratuiti, al telefono, senza impegno.</p>

              <div className="mt-7 grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="gc-nome" className="block text-[13px] font-medium text-petrol-deep mb-2">
                    Nome
                  </label>
                  <input
                    id="gc-nome"
                    name="nome"
                    type="text"
                    value={form.nome}
                    onChange={set("nome")}
                    placeholder="Come ti chiami"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="gc-email" className="block text-[13px] font-medium text-petrol-deep mb-2">
                    Email
                  </label>
                  <input
                    id="gc-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="nome@esempio.it"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="gc-tel" className="block text-[13px] font-medium text-petrol-deep mb-2">
                  Telefono <span className="font-normal text-ink2">(per richiamarti)</span>
                </label>
                <input
                  id="gc-tel"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  value={form.telefono}
                  onChange={set("telefono")}
                  placeholder="Il tuo numero"
                  className={fieldClass}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="gc-msg" className="block text-[13px] font-medium text-petrol-deep mb-2">
                  Cosa ti porta qui <span className="font-normal text-ink2">(facoltativo)</span>
                </label>
                <textarea
                  id="gc-msg"
                  name="messaggio"
                  rows="4"
                  value={form.messaggio}
                  onChange={set("messaggio")}
                  placeholder="Due righe bastano."
                  className={cn(fieldClass, "resize-y")}
                />
              </div>

              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button as="button" type="submit" size="lg" disabled={sending}>
                  {sending ? "Invio in corso…" : "Invia la richiesta"}
                  <Icon name="arrow" className="w-[18px] h-[18px]" />
                </Button>
                {status && (
                  <p
                    role="status"
                    className={cn(
                      "text-[14px] m-0 max-w-[36ch]",
                      status.type === "error" && "text-amber font-medium",
                      status.type === "ok" && "text-olive font-medium",
                      status.type === "info" && "text-ink2"
                    )}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
