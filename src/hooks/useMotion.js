import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The page's motion: one authored moment on load (the hero resolves), then
 * scroll reveals and a slow parallax on the portrait. Everything is skipped
 * when the visitor asks for reduced motion.
 */
export function useMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-line]", { yPercent: 108, duration: 1.15, stagger: 0.09 })
        .from(
          "[data-hero-photo]",
          { scale: 1.06, opacity: 0, filter: "blur(14px)", duration: 1.5 },
          0.12
        )
        .from("[data-hero-sub]", { y: 22, opacity: 0, duration: 0.9 }, 0.5)
        .from("[data-hero-cta]", { y: 16, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.62);
      // The header is not animated on load: navigation must be readable at once,
      // and a fade that stalls (background tab, slow device) would leave it washed out.

      // The from-state is set in JS, so the page stays readable without it.
      const items = gsap.utils.toArray("[data-reveal]");
      gsap.set(items, { opacity: 0, y: 26 });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.09,
            overwrite: true,
          }),
      });

      gsap.to("[data-about-photo]", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-about-photo]",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      ScrollTrigger.refresh();
    });

    // Webfonts land after first paint and shift every trigger position.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => ctx.revert();
  }, []);
}
