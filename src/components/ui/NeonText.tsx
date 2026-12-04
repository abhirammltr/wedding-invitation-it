import type { ElementType, ReactNode } from "react";
import { cn } from "../../utils/cn";

interface NeonTextProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  [key: `data-${string}`]: string | boolean | undefined;
}

/** Neon glow sweep for names, dates, key headings — the IT-theme equivalent of gold foil. */
export function NeonText({ children, as: Tag = "span", className, ...rest }: NeonTextProps) {
  return (
    <Tag className={cn("neon-sweep", className)} {...rest}>
      {children}
    </Tag>
  );
}
