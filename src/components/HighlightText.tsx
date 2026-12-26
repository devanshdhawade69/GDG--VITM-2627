import { cn } from "@/lib/utils";

interface HighlightTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: "blue" | "yellow" | "pink" | "cyan" | "orange" | "spectrum";
}

const highlightVariants: Record<NonNullable<HighlightTextProps["variant"]>, string> = {
  blue: "bg-[#8ab4f8]",
  yellow: "bg-amber-300",
  pink: "bg-rose-300",
  cyan: "bg-cyan-300",
  orange: "bg-orange-300",
  spectrum: "bg-gradient-to-r from-[#8ab4f8] via-amber-200 to-rose-300",
};

export function HighlightText({
  children,
  className,
  variant = "blue",
}: HighlightTextProps) {
  return (
    <span className="relative inline-block mx-1">
      <span
        className={cn(
          "absolute inset-0 scale-x-110 scale-y-90 -skew-y-1",
          highlightVariants[variant],
          className
        )}
        aria-hidden="true"
      />
      <span className="relative text-neutral-950 font-semibold">{children}</span>
    </span>
  );
}

export default HighlightText;
