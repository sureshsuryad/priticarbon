import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-primary text-white hover:bg-secondary",
  secondary: "bg-transparent text-primary ring-1 ring-inset ring-primary/30 hover:bg-primary hover:text-white",
  accent: "bg-secondary text-white hover:bg-secondary-hover",
  ghost: "text-primary hover:bg-sage-soft",
  text: "text-secondary hover:text-secondary-hover underline-offset-4 hover:underline px-0",
  danger: "bg-danger text-white hover:bg-danger/90",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap",
    `btn-${variant}`,
    variants[variant],
    variant !== "text" && sizes[size],
    variant === "text" && "h-auto",
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClasses(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
