import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface KpiCardProps {
  label: string;
  value: number | string;
  subtitle?: string;
  icon?: React.ReactNode;
  variant?: "default" | "success" | "warning" | "critical";
  trend?: string;
  loading?: boolean;
}

export default function KpiCard({
  label,
  value,
  subtitle,
  icon,
  variant = "default",
  trend,
  loading = false,
}: KpiCardProps) {
  const themes = {
    default: {
      text: "text-primary",
      bg: "bg-primary/5",
      border: "border-primary/20",
    },
    success: {
      text: "text-emerald-500",
      bg: "bg-emerald-500/5",
      border: "border-emerald-500/20",
    },
    warning: {
      text: "text-amber-500",
      bg: "bg-amber-500/5",
      border: "border-amber-500/20",
    },
    critical: {
      text: "text-rose-500",
      bg: "bg-rose-500/5",
      border: "border-rose-500/20",
    },
  };

  const theme = themes[variant];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        "glass-card p-6 rounded-2xl border transition-all duration-300 group overflow-hidden relative",
        theme.border
      )}
    >
      <div className="flex items-center justify-between mb-4 relative z-10 transition-transform duration-500 group-hover:translate-x-1">
        <div className={cn("p-2.5 rounded-xl border transition-colors", theme.bg, theme.border)}>
          <div className={cn("w-5 h-5", theme.text)}>
            {icon}
          </div>
        </div>
        {trend && (
          <span className="text-[9px] font-black tracking-widest text-emerald-500 bg-emerald-500/5 px-2 py-1 rounded-lg border border-emerald-500/10">
            {trend}
          </span>
        )}
      </div>

      <div className="space-y-1 relative z-10">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-80">
          {label}
        </p>
        <div className="flex items-baseline gap-2">
          <h2 className={cn("text-3xl font-black tracking-tighter text-foreground")}>
            {loading ? "---" : value}
          </h2>
        </div>
        {subtitle && (
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight mt-1">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

