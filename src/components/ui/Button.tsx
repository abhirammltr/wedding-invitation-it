import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
}

export function Button({ variant = "solid", className, children, ...rest }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded px-8 py-3 font-mono text-xs uppercase tracking-[0.15em] transition-all duration-300 ease-out",
        variant === "solid"
          ? "bg-cyan text-void hover:bg-cyan-soft active:scale-[0.98]"
          : "border border-cyan text-cyan hover:bg-cyan/10 active:scale-[0.98]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
