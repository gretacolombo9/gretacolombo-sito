import { cn } from "../../lib/cn";

/**
 * One variant map, one size map. The primary action is always saffron with
 * petrol-deep text (8.5:1); white text on saffron would fail contrast.
 */
const styles = {
  base: "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
  variant: {
    primary:
      "bg-saffron text-petrol-deep shadow-[var(--glow)] hover:bg-[#FFBC3F] hover:shadow-[0_18px_38px_-14px_rgba(240,168,30,0.85)]",
    outline: "border border-petrol/30 text-petrol hover:border-petrol/70 hover:bg-petrol/[0.05]",
    ghost: "text-petrol hover:bg-petrol/[0.07]",
    onDark: "bg-saffron text-petrol-deep hover:bg-[#FFBC3F]",
  },
  size: {
    sm: "text-[13px] px-4 py-2",
    md: "text-[15px] px-6 py-3",
    lg: "text-base px-7 py-3.5",
  },
};

export function Button({ as: Tag = "a", variant = "primary", size = "md", className, children, ...rest }) {
  return (
    <Tag className={cn(styles.base, styles.variant[variant], styles.size[size], className)} {...rest}>
      {children}
    </Tag>
  );
}
