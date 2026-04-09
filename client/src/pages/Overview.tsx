import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import KpiCard from "@/components/KpiCard";
import AlertStrip from "@/components/AlertStrip";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { Users, Activity, AlertTriangle, TrendingUp, ArrowUpRight, BarChart3, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Mock data for top alerts
const topAlerts = [
  { id: "1", message: "Max Healthcare has reached 115% of case limit", severity: "critical" as const },
  { id: "2", message: "Apollo Hospitals subscription expires in 12 days", severity: "warning" as const },
];

// Executive data
const chartData = [
  { date: "Mon", urologiq: 45, corsight: 32 },
  { date: "Tue", urologiq: 52, corsight: 38 },
  { date: "Wed", urologiq: 48, corsight: 35 },
  { date: "Thu", urologiq: 61, corsight: 42 },
  { date: "Fri", urologiq: 55, corsight: 39 },
  { date: "Sat", urologiq: 38, corsight: 28 },
  { date: "Sun", urologiq: 42, corsight: 31 },
];

const productSplitData = [
  { name: "UROLOGIQ", value: 58, color: "var(--primary)" },
  { name: "Corsight", value: 42, color: "var(--secondary)" },
];

const recentAlerts = [
  {
    id: "1",
    severity: "standard" as const,
    type: "Renewal Pending",
    client: "Apollo Hospitals",
    message: "Subscription renewal required in 12 days",
    timestamp: "2h ago",
  },
  {
    id: "2",
    severity: "critical" as const,
    type: "Volume Alert",
    client: "Max Healthcare",
    message: "Monthly volume limit reached at 115%",
    timestamp: "4h ago",
  },
  {
    id: "3",
    severity: "standard" as const,
    type: "Capacity Utilization",
    client: "Fortis Hospitals",
    message: "Facility activity normalized",
    timestamp: "1d ago",
  },
];

export default function Overview() {
  return (
    <DashboardLayout>
      <AlertStrip alerts={topAlerts} />
      <div className="p-6 md:p-10 space-y-10 font-sans">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2 uppercase">
              EXECUTIVE <span className="text-primary">OVERVIEW</span>
            </h1>
            <div className="flex items-center gap-3">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                Service Performance Status: Nominal
              </p>
            </div>
          </motion.div>
          
          <div className="flex items-center gap-4">
            <div className="glass-card px-5 py-2.5 rounded-xl border border-white/5 flex items-center gap-4">
              <div className="text-right">
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-tight">Enterprise Load</p>
                <p className="text-sm font-black text-primary">84.2%</p>
              </div>
              <BarChart3 className="w-5 h-5 text-primary opacity-60" />
            </div>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiCard
            label="Active Facilities"
            value="47"
            subtitle="Global Centers"
            icon={<Users className="w-5 h-5" />}
            trend="+3 new this month"
          />
          <KpiCard
            label="Daily Volume"
            value="312"
            subtitle="Processed Cases"
            icon={<Activity className="w-5 h-5" />}
            trend="198 URO / 114 COR"
          />
          <KpiCard
            label="Priority Alerts"
            value="05"
            subtitle="Requires Review"
            icon={<AlertTriangle className="w-5 h-5" />}
            variant="warning"
          />
          <KpiCard
            label="Uptime / SLA"
            value="98.2"
            subtitle="Reliability Score"
            icon={<ShieldCheck className="w-5 h-5" />}
            variant="success"
          />
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 glass-card border-none overflow-hidden group">
            <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
              <div>
                <CardTitle className="text-lg font-black tracking-tight uppercase">Activity Intelligence</CardTitle>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide">Aggregate case volume - 7 Day Horizon</p>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-[9px] font-black uppercase tracking-widest">URO</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span className="text-[9px] font-black uppercase tracking-widest">COR</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8 px-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="rgba(255,255,255,0.2)" 
                    fontSize={10} 
                    fontWeight="bold"
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.2)" 
                    fontSize={10} 
                    fontWeight="bold"
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ 
                      backgroundColor: "var(--background)", 
                      borderRadius: "12px", 
                      border: "1px solid rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }} 
                  />
                  <Bar dataKey="urologiq" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={12} />
                  <Bar dataKey="corsight" fill="var(--secondary)" radius={[4, 4, 0, 0]} barSize={12} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardHeader className="border-b border-white/5 pb-6">
              <CardTitle className="text-lg font-black tracking-tight uppercase">Segment Allocation</CardTitle>
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide mt-1">Relative case volume per product</p>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
              {productSplitData.map((p) => (
                <div key={p.name} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                      <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{p.name}</span>
                    </div>
                    <span className="text-sm font-black text-foreground">{p.value}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000" 
                      style={{ backgroundColor: p.color, width: `${p.value}%` }}
                    />
                  </div>
                </div>
              ))}
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 mt-8">
                <p className="text-[10px] font-bold text-muted-foreground uppercase leading-relaxed">
                  <span className="text-primary">* Note:</span> Dual-product clients draw from a single shared pool for both URO and COR modules.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Priority Status Table */}
        <Card className="glass-card border-none overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
            <CardTitle className="text-lg font-black tracking-tight uppercase tracking-[0.2em]">Operational Insights</CardTitle>
            <Link href="/alerts" className="text-xs font-black text-primary hover:opacity-80 transition-opacity flex items-center gap-1 group">
              REVIEW ALL <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="table-responsive">
              <table className="w-full text-left">
                <tbody>
                  {recentAlerts.map((alert) => (
                    <tr key={alert.id} className="border-b border-white/5 hover:bg-white/2 transition-colors group">
                      <td className="py-5 px-6">
                        <Badge 
                          className={cn(
                            "bg-transparent border uppercase text-[9px] font-black tracking-widest px-2.5",
                            alert.severity === "critical" ? "border-destructive text-destructive" : "border-primary text-primary"
                          )}
                        >
                          {alert.severity}
                        </Badge>
                      </td>
                      <td className="py-5 px-6">
                        <p className="text-sm font-black text-foreground">{alert.client}</p>
                        <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter">{alert.type}</p>
                      </td>
                      <td className="py-5 px-6 text-xs text-muted-foreground font-medium max-w-xs truncate">
                        {alert.message}
                      </td>
                      <td className="py-5 px-6 text-right">
                        <span className="text-[9px] font-black text-muted-foreground uppercase">{alert.timestamp}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

