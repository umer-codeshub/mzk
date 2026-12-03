import { cn } from "@/lib/utils";

type Variant = "solid" | "outline";

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

const base =
  "inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors duration-200";

export const buttonStyles = (variant: Variant = "solid") =>
  cn(
    base,
    variant === "solid"
      ? "bg-fg text-bg hover:bg-accent hover:text-accent-ink"
      : "border border-line-strong text-fg hover:border-accent hover:text-accent",
  );

export function ButtonLink({ variant = "solid", className, ...props }: ButtonLinkProps) {
  return <a className={cn(buttonStyles(variant), className)} {...props} />;
}
