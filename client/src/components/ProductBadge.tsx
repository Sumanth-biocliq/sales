import { cn } from "@/lib/utils";

interface ProductBadgeProps {
  product: "urologiq" | "corsight" | "both";
  size?: "sm" | "md";
}

export default function ProductBadge({
  product,
  size = "md",
}: ProductBadgeProps) {
  const styles = {
    urologiq: {
      className: "bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30 shadow-[0_0_8px_rgba(34,211,238,0.2)]",
      label: "UROLOGIQ",
    },
    corsight: {
      className: "bg-neon-purple/10 text-neon-purple border-neon-purple/30 shadow-[0_0_8px_rgba(192,132,252,0.2)]",
      label: "CORSIGHT",
    },
    both: {
      className: "bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 text-white border-white/20 shadow-[0_0_12px_rgba(255,255,255,0.1)]",
      label: "HYBRID CORE",
    },
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-[9px]",
    md: "px-3 py-1 text-[10px]",
  };

  const style = styles[product];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md font-black tracking-[0.15em] border uppercase transition-all hover:scale-105",
        style.className,
        sizeClasses[size]
      )}
    >
      {style.label}
    </span>
  );
}

