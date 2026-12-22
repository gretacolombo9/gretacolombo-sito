import { cn } from "../../lib/cn";

/** The small italic label above a section heading. */
export function Eyebrow({ children, tone = "olive" }) {
  const color = tone === "mist" ? "text-mist" : "text-olive";
  return <p className={cn("u-script text-[17px] md:text-[18px] mb-2.5", color)}>— {children}</p>;
}
