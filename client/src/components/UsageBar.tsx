import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface UsageBarProps {
  used: number;
  limit: number;
  showLabel?: boolean;
  height?: "sm" | "md" | "lg";
}

export default function UsageBar({
  used,
  limit,
  showLabel = false,
  height = "md",
}: UsageBarProps) {
  const percentage = (used / limit) * 100;
  const clampedPercentage = Math.min(percentage, 100);

  let barColor = "bg-neon-cyan";
  let glowColor = "shadow-neon-cyan/50";
  
  if (clampedPercentage >= 90) {
    barColor = "bg-neon-pink";
    glowColor = "shadow-neon-pink/50";
  } else if (clampedPercentage >= 70) {
    barColor = "bg-neon-purple";
    glowColor = "shadow-neon-purple/50";
  }

  const heightClasses = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  return (
    <div className="space-y-2 w-full">
      <div
        className={cn(
          "w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative",
          heightClasses[height]
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedPercentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full transition-all relative overflow-hidden", barColor, glowColor, "shadow-[0_0_10px_2px_rgba(34,211,238,0.2)]")}
        >
          {/* Animated scanning highlight */}
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </motion.div>
      </div>
      {showLabel && (
        <div className="flex justify-between items-center text-[10px] font-black tracking-widest uppercase">
          <span className="text-muted-foreground">{used.toLocaleString()} / {limit.toLocaleString()}</span>
          <span className={cn(
            clampedPercentage >= 90 ? "text-neon-pink" : "text-neon-cyan"
          )}>{Math.round(clampedPercentage)}%</span>
        </div>
      )}
    </div>
  );
}

