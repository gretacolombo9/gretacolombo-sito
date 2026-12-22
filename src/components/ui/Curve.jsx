import { cn } from "../../lib/cn";

/**
 * Organic divider between sections: the boundary is a soft arc, never a
 * hairline. `fill` is the colour of the section that follows.
 */
export function Curve({ fill, className }) {
  return (
    <div className={cn("w-full leading-[0]", className)} aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-[34px] md:h-[56px] block"
      >
        <path d="M0 90V36C240 68 520 84 720 84s480-16 720-48v54Z" fill={fill} />
      </svg>
    </div>
  );
}
