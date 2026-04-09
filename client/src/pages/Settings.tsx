import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Settings as SettingsIcon, ShieldCheck, Zap, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme, Theme } from "@/contexts/ThemeContext";
import { Moon, Layout, Eye } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    expiryWarningDays: 30,
    lowActivityThreshold: 5,
    caseLimitWarningPercent: 80,
  });

  const [isSaving, setIsSaving] = useState(false);
  const { theme, setTheme } = useTheme();

  const themes: { id: Theme; name: string; desc: string; color: string }[] = [
    { id: "dark", name: "Obsidian Elite", desc: "Premium deep sapphire", color: "bg-[#0a0c16]" },
    { id: "slate", name: "Executive Slate", desc: "Professional grey-blue", color: "bg-[#1c1f2e]" },
    { id: "graphite", name: "Graphite Silver", desc: "Sophisticated charcoal", color: "bg-[#2d3142]" },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("SYSTEM PARAMETERS UPDATED", {
         className: "glass-card border-brand-primary/20 text-brand-primary font-bold tracking-widest text-[10px]"
      });
    } catch (error) {
      toast.error("PROTOCOL UPLOAD FAILED");
    } finally {
      setIsSaving(false);
    }
  };

  const inputClasses = "bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 transition-all rounded-xl";
  const labelClasses = "text-[10px] font-black tracking-widest uppercase text-muted-foreground mb-2 block";

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-10 text-white">
        {/* Header */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-4 mb-3">
             <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
               <SettingsIcon className="w-6 h-6 text-blue-500" />
             </div>
             <div>
                <h1 className="text-3xl font-black tracking-tighter uppercase">Executive <span className="text-blue-500">Controls</span></h1>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">Platform-Wide Parameters & Logic Thresholds</p>
             </div>
          </div>
        </motion.div>

        {/* Settings Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 h-full">
              <div className="flex items-center gap-3 mb-8">
                <ShieldCheck className="w-4 h-4 text-neon-cyan" />
                <h3 className="text-sm font-black tracking-widest uppercase">Security Protocols</h3>
              </div>
              
              <div className="space-y-8">
                <div>
                  <Label className={labelClasses}>Subscription Expiry Warning Cycle</Label>
                  <p className="text-[10px] text-muted-foreground font-medium mb-4 uppercase tracking-wider">Warning triggers when remaining lifecycle hits threshold</p>
                  <div className="flex items-center gap-4">
                    <Input
                      type="number"
                      value={settings.expiryWarningDays}
                      onChange={(e) => setSettings({ ...settings, expiryWarningDays: parseInt(e.target.value) || 30 })}
                      className={cn(inputClasses, "w-28 h-12 text-center text-lg font-bold")}
                    />
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Earth Days</span>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <Label className={labelClasses}>Activity Baseline Monitoring</Label>
                  <p className="text-[10px] text-muted-foreground font-medium mb-4 uppercase tracking-wider">Alert generated when node volume drops below baseline</p>
                  <div className="flex items-center gap-4">
                    <Input
                      type="number"
                      value={settings.lowActivityThreshold}
                      onChange={(e) => setSettings({ ...settings, lowActivityThreshold: parseInt(e.target.value) || 5 })}
                      className={cn(inputClasses, "w-28 h-12 text-center text-lg font-bold")}
                    />
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Units / Day</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Zap className="w-4 h-4 text-neon-purple" />
                  <h3 className="text-sm font-black tracking-widest uppercase">Resource Logistics</h3>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <Label className={labelClasses}>Load Warning Level</Label>
                    <p className="text-[10px] text-muted-foreground font-medium mb-8 uppercase tracking-wider">Percentage of bandwidth usage before system alert</p>
                    
                    <div className="space-y-6 pt-4">
                      <Slider
                        value={[settings.caseLimitWarningPercent]}
                        onValueChange={(v) => setSettings({ ...settings, caseLimitWarningPercent: v[0] })}
                        min={0}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                      <div className="flex items-center justify-between font-black tracking-tighter">
                        <span className="text-[10px] text-muted-foreground">0%</span>
                        <div className="flex flex-col items-center">
                          <span className="text-4xl text-neon-purple drop-shadow-[0_0_8px_rgba(192,132,252,0.4)]">
                            {settings.caseLimitWarningPercent}%
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground">100%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

               <div className="mt-8 pt-8 border-t border-white/5">
                 <div className="flex items-start gap-3 p-4 rounded-xl bg-neon-cyan/5 border border-neon-cyan/10">
                   <Activity className="w-4 h-4 text-neon-cyan shrink-0" />
                   <p className="text-[10px] text-neon-cyan font-bold leading-relaxed uppercase tracking-wider">
                     Global parameters apply to all neural nodes unless a targeted override is executed at the node level.
                   </p>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Theme Settings */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-8">
              <Eye className="w-4 h-4 text-neon-cyan" />
              <h3 className="text-sm font-black tracking-widest uppercase">Visual Intensity <span className="text-[10px] text-muted-foreground ml-2">(Atmosphere Calibration)</span></h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={cn(
                    "relative overflow-hidden p-6 rounded-2xl border transition-all text-left flex flex-col items-center text-center",
                    theme === t.id 
                      ? "border-neon-cyan/50 bg-neon-cyan/5 ring-1 ring-neon-cyan/20" 
                      : "border-white/5 bg-white/2 hover:border-white/10 hover:bg-white/5"
                  )}
                >
                  <div className={cn("w-full h-12 rounded-xl mb-4 border border-white/10 flex items-center justify-center relative", t.color)}>
                     {theme === t.id && (
                       <div className="absolute inset-0 bg-neon-cyan/5 animate-pulse" />
                     )}
                     <div className="w-4 h-4 rounded-full border border-white/20" />
                  </div>
                  <h4 className={cn(
                    "text-xs font-black uppercase tracking-widest mb-1.5",
                    theme === t.id ? "text-neon-cyan" : "text-white"
                  )}>
                    {t.name}
                  </h4>
                  <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter opacity-70">
                    {t.desc}
                  </p>
                  
                  {theme === t.id && (
                    <motion.div 
                      layoutId="active-theme-indicator"
                      className="absolute top-3 right-3"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_8px_rgba(34,211,238,1)]" />
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Global Action */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="pt-4">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full h-16 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-black tracking-[0.4em] uppercase text-sm border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all"
          >
            {isSaving ? "SYNCHRONIZING..." : "EXECUTE GLOBAL UPDATE"}
          </Button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

