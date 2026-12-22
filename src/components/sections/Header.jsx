import { useEffect, useState } from "react";
import { BRAND, NAV } from "../../data/brand";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out",
        scrolled ? "bg-ground/92 backdrop-blur-md shadow-[0_1px_0_0_rgba(13,58,66,0.10)]" : "bg-transparent"
      )}
      style={{ top: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto max-w-[64rem] px-4 sm:px-6 lg:px-10">
        <div
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-500 ease-out",
            scrolled ? "py-3" : "py-5"
          )}
        >
          <a href="#top" className="flex items-center gap-3 shrink-0 no-underline">
            <img
              src={BRAND.mark}
              alt=""
              width="52"
              height="36"
              className={cn("transition-all duration-500 ease-out select-none", scrolled ? "h-7" : "h-9")}
              style={{ width: "auto" }}
              draggable="false"
            />
            <span className="leading-[1.05]">
              <span className="block u-display text-petrol-deep text-[17px] md:text-[19px] font-semibold tracking-[-0.02em]">
                {BRAND.name}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-ink2">
                {BRAND.role}
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Principale">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={"#" + n.id}
                className="px-3.5 py-2 text-[14.5px] text-ink2 no-underline rounded-full transition-colors duration-300 ease-out hover:text-petrol hover:bg-petrol/[0.05]"
              >
                {n.label}
              </a>
            ))}
            <Button href="#contatti" size="sm" className="ml-3">
              Prenota
              <Icon name="arrow" className="w-4 h-4" />
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 -mr-2 text-petrol rounded-full hover:bg-petrol/[0.06] transition-colors"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Chiudi il menu" : "Apri il menu"}
          >
            <Icon name={open ? "close" : "menu"} className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="lg:hidden border-t border-petrol/10 bg-ground/97 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[64rem] px-4 sm:px-6 py-4 flex flex-col gap-1">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={"#" + n.id}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 text-ink no-underline rounded-xl hover:bg-petrol/[0.05] transition-colors"
            >
              {n.label}
            </a>
          ))}
          <Button href="#contatti" onClick={() => setOpen(false)} className="mt-2 w-full">
            Prenota una consulenza
          </Button>
        </div>
      </div>
    </header>
  );
}
