import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-medium transition-colors " +
  "px-4 py-2 text-sm xs:px-5 xs:py-2.5 sm:px-6 sm:py-3 sm:text-base " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-brand-dark",
  secondary: "bg-fg text-ink hover:bg-fg/85",
  /** Boxed button: bold outline in the text colour, fills with the brand colour on hover */
  outline:
    "border-2 border-fg text-fg hover:border-brand hover:bg-brand hover:text-on-brand",
  ghost: "border border-line text-fg hover:border-fg/40 hover:bg-fg/5",
};

type AnchorProps = ComponentProps<"a"> & { variant?: Variant };
type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className, ...props }: AnchorProps) {
  return <a className={cn(base, variants[variant], className)} {...props} />;
}

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(base, variants[variant], className)} {...props} />;
}