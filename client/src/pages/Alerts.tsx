import { useState, useMemo } from "react";
import { Link } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import ProductBadge from "@/components/ProductBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Terminal, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Mock alerts data
const mockAlerts = [
  {
    id: "1",
    severity: "critical" as const,
    type: "Expired subscription",
    client: { id: "4", name: "Medanta" },
    product: "both" as const,
    message: "Subscription expired 338 days ago",
    timestamp: "2024-05-05",
    since: "338d ago",
  },
  {
    id: "2",
    severity: "warning" as const,
    type: "Expiring subscription",
    client: { id: "3", name: "Fortis Hospitals" },
    product: "corsight" as const,
    message: "Subscription expires in 1 day",
    timestamp: "2025-04-10",
    since: "1d ago",
  },
  {
    id: "3",
    severity: "warning" as const,
    type: "Expiring subscription",
    client: { id: "2", name: "Max Healthcare" },
    product: "urologiq" as const,
    message: "Subscription expires in 11 days",
    timestamp: "2025-04-20",
    since: "11d ago",
  },
  {
    id: "4",
    severity: "critical" as const,
    type: "Limit exceeded",
    client: { id: "1", name: "Apollo Hospitals" },
    product: "both" as const,
    message: "Case limit exceeded by 15%",
    timestamp: "2025-04-09",
    since: "4h ago",
  },
];

export default function Alerts() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [severityFilter, setSeverityFilter] = useState("all");

  const filteredAlerts = useMemo(() => {
    return alerts
      .filter((alert) => {
        if (severityFilter !== "all" && alert.severity !== severityFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.severity === "critical" && b.severity !== "critical") return -1;
        if (a.severity !== "critical" && b.severity === "critical") return 1;
        return 0;
      });
  }, [alerts, severityFilter]);

  const handleResolve = (id: string) => {
    setAlerts(alerts.filter((a) => a.id !== id));
    toast.success("SIGNAL RESOLVED", {
      className: "glass-card border-neon-cyan/20 text-neon-cyan font-bold tracking-widest text-[10px]",
    });
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-black tracking-tighter text-foreground">
              SIGNAL <span className="text-neon-pink">MONITOR</span>
            </h1>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-neon-pink" />
              {alerts.length} ACTIVE THREATS DETECTED
            </p>
          </motion.div>

          <div className="flex gap-2">
            {["all", "critical", "warning"].map((v) => (
              <button
                key={v}
                onClick={() => setSeverityFilter(v)}
                className={cn(
                  "px-4 py-2 rounded-xl text-[10px] font-black tracking-widest border transition-all",
                  severityFilter === v 
                    ? "bg-white/10 text-white border-white/20" 
                    : "text-muted-foreground border-transparent hover:bg-white/5"
                )}
              >
                {v.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Alerts Grid */}
        <div className="grid grid-cols-1 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredAlerts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="glass-card p-20 rounded-3xl border border-neon-green/10 flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 bg-neon-green/10 rounded-full flex items-center justify-center mb-6 border border-neon-green/20">
                  <CheckCircle className="w-10 h-10 text-neon-green" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">ALL SIGNALS NOMINAL</h3>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-2 font-bold">No active threats detected in the registry</p>
              </motion.div>
            ) : (
              filteredAlerts.map((alert, idx) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className={cn(
                    "glass-card p-6 rounded-2xl border flex flex-col md:flex-row items-center gap-6 group transition-all",
                    alert.severity === "critical" ? "border-neon-pink/20 hover:border-neon-pink/40" : "border-neon-cyan/20 hover:border-neon-cyan/40"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-transform group-hover:rotate-12",
                    alert.severity === "critical" ? "bg-neon-pink/10 border-neon-pink/20" : "bg-neon-cyan/10 border-neon-cyan/20"
                  )}>
                    {alert.severity === "critical" ? <AlertCircle className="w-6 h-6 text-neon-pink" /> : <Terminal className="w-6 h-6 text-neon-cyan" />}
                  </div>

                  <div className="flex-1 space-y-1 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <span className={cn(
                        "text-[10px] font-black tracking-widest px-2 py-0.5 rounded-md border",
                        alert.severity === "critical" ? "text-neon-pink border-neon-pink/20" : "text-neon-cyan border-neon-cyan/20"
                      )}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <p className="text-sm font-bold text-foreground">{alert.type}</p>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                      Node: <span className="text-foreground">{alert.client.name}</span> — {alert.message}
                    </p>
                  </div>

                  <div className="flex flex-col items-center md:items-end gap-3 min-w-[140px]">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{alert.since}</span>
                    <div className="flex gap-2">
                       <Link href={`/clients/${alert.client.id}`} className="text-[10px] font-black tracking-widest px-3 py-1 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">
                        TRACE NODE
                      </Link>
                      <button 
                        onClick={() => handleResolve(alert.id)}
                        className="text-[10px] font-black tracking-widest px-3 py-1 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                      >
                        RESOLVE
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
}

