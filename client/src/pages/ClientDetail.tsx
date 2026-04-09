import { useState } from "react";
import { Link } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import ProductBadge from "@/components/ProductBadge";
import UsageBar from "@/components/UsageBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { ArrowLeft, Edit, Mail, Phone, MapPin, Activity, ShieldCheck, Database, Clock, Zap, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Mock data matching new schema
const mockClient = {
  client_id: "1",
  center_name: "Apollo Hospitals",
  city: "Mumbai",
  state: "Maharashtra",
  onboardedDate: "2023-06-15",
  contact: {
    name: "Dr. Rajesh Kumar",
    email: "rajesh@apollo.com",
    phone: "+91 98765 43210",
  },
  subscription: {
    type: "prepaid" as const,
    dual_prod: true,
    active_products: ["urologiq", "corsight"],
    case_limit: 5000,
    plan_name: "Premium Pack",
    start_date: "2024-06-15"
  },
  usage: {
    urologiq: 1200,
    corsight: 2100,
    total: 3300
  },
  notification: {
    recipients: ["rajesh@apollo.com", "billing@apollo.com", "admin@apollo.com"]
  },
  status: "active" as const,
};

const usageTrendData = [
  { date: "04/01", urologiq: 45, corsight: 32 },
  { date: "04/05", urologiq: 52, corsight: 38 },
  { date: "04/10", urologiq: 48, corsight: 35 },
  { date: "04/15", urologiq: 61, corsight: 42 },
  { date: "04/20", urologiq: 55, corsight: 39 },
  { date: "04/25", urologiq: 58, corsight: 41 },
  { date: "04/30", urologiq: 62, corsight: 44 },
];

export default function ClientDetail() {
  const [dateRange, setDateRange] = useState("30d");
  const isPrepaid = mockClient.subscription.type === "prepaid";
  const usagePercent = isPrepaid ? (mockClient.usage.total / mockClient.subscription.case_limit!) * 100 : 0;

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 space-y-10">
        {/* Navigation */}
        <button
          onClick={() => window.history.back()}
          className="group flex items-center gap-3 text-[10px] font-black tracking-[0.2em] text-muted-foreground hover:text-neon-cyan transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          RETURN TO REGISTRY
        </button>

        {/* Node Profile Header */}
        <div className="flex flex-col lg:flex-row gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 glass-card p-8 rounded-3xl border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Database className="w-32 h-32" />
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Badge className="bg-neon-green/10 text-neon-green border-neon-green/20 text-[10px] font-black tracking-widest px-3">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    NODE ACTIVE
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">ID: {mockClient.client_id}</span>
                </div>
                <h1 className="text-4xl font-black tracking-tighter text-white uppercase">
                  {mockClient.center_name}
                </h1>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                  <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                    <MapPin className="w-3 h-3 text-neon-cyan" />
                    {mockClient.city}, {mockClient.state}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    SYS INIT: {new Date(mockClient.onboardedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <Link href={`/clients/${mockClient.client_id}/edit`} className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-3 rounded-xl font-black tracking-widest text-[10px] flex items-center gap-2 transition-all">
                <Edit className="w-4 h-4" />
                RECONFIGURE NODE
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="glass-card p-4 rounded-2xl bg-white/2 border border-white/5">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Command Contact</p>
                <div className="space-y-3">
                  <p className="text-sm font-bold text-white">{mockClient.contact.name}</p>
                  <div className="flex flex-col gap-2">
                    <a href={`mailto:${mockClient.contact.email}`} className="text-xs text-neon-cyan hover:underline flex items-center gap-2">
                      <Mail className="w-3 h-3" /> {mockClient.contact.email}
                    </a>
                    <a href={`tel:${mockClient.contact.phone}`} className="text-xs text-neon-cyan hover:underline flex items-center gap-2">
                      <Phone className="w-3 h-3" /> {mockClient.contact.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card p-4 rounded-2xl bg-white/2 border border-white/5 flex flex-col justify-between">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Deployment Core</p>
                <div className="flex flex-wrap gap-2">
                  {mockClient.subscription.active_products.map(p => (
                    <ProductBadge key={p} product={p as any} size="md" />
                  ))}
                  <span className="text-[9px] font-black px-2 py-1 rounded border border-white/10 text-muted-foreground uppercase tracking-widest">
                    {mockClient.subscription.type}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="w-full lg:w-96 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "glass-card p-6 rounded-3xl border bg-gradient-to-br from-transparent to-transparent",
                isPrepaid 
                  ? (usagePercent > 90 ? "border-neon-pink/20 bg-neon-pink/5" : usagePercent > 75 ? "border-amber-500/20 bg-amber-500/5" : "border-emerald-500/20 bg-emerald-500/5")
                  : "border-neon-cyan/20 bg-neon-cyan/5"
              )}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="text-[10px] font-black uppercase tracking-[0.2em]">{isPrepaid ? "QUOTA STATUS" : "EXPIRY PROTOCOL"}</p>
                <span className="text-[10px] font-black tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10">
                  {mockClient.subscription.plan_name.toUpperCase()}
                </span>
              </div>
              
              {isPrepaid ? (
                <>
                  <h3 className="text-4xl font-black tracking-tighter mb-1">
                    {mockClient.subscription.case_limit! - mockClient.usage.total} <span className="text-sm uppercase tracking-widest">CASES REMAINING</span>
                  </h3>
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-8">
                    SHARED POOL ACROSS {mockClient.subscription.active_products.length} MODULES
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-4xl font-black tracking-tighter mb-1">
                    ACTIVE <span className="text-sm uppercase tracking-widest">POSTPAID NODE</span>
                  </h3>
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-8">
                    UNLIMITED VOLUME UNTIL PROTOCOL END
                  </p>
                </>
              )}

              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">{isPrepaid ? "Resource Load" : "Module Activity"}</span>
                  <span className={cn(
                    isPrepaid ? (usagePercent > 90 ? "text-neon-pink" : usagePercent > 75 ? "text-amber-500" : "text-emerald-500") : "text-neon-cyan"
                  )}>{isPrepaid ? `${Math.round(usagePercent)}%` : "NOMINAL"}</span>
                </div>
                {isPrepaid && <UsageBar used={mockClient.usage.total} limit={mockClient.subscription.case_limit!} height="sm" />}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 rounded-3xl border border-white/5"
            >
              <div className="flex items-center gap-2 mb-4">
                <Mail className="w-3 h-3 text-blue-500" />
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Signal Recipients</p>
              </div>
              <div className="space-y-2">
                {mockClient.notification.recipients.map(email => (
                  <div key={email} className="flex items-center gap-2 text-[10px] font-bold text-white bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {email}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 glass-card border-none overflow-hidden h-[400px]">
            <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
              <div>
                <CardTitle className="text-lg font-bold tracking-tight uppercase tracking-widest">Temporal Usage Flow</CardTitle>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-1">Activity metrics over 30d cycle</p>
              </div>
              <div className="flex gap-2">
                {["7D", "30D", "90D"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setDateRange(r.toLowerCase())}
                    className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-black tracking-widest border transition-all",
                      dateRange === r.toLowerCase() ? "bg-white/10 border-white/20 text-white" : "text-muted-foreground border-transparent hover:bg-white/5"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="pt-8 px-4">
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={usageTrendData}>
                  <defs>
                    <linearGradient id="colorUro" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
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
                    contentStyle={{ 
                      backgroundColor: "var(--background)", 
                      borderRadius: "12px", 
                      border: "1px solid rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      fontSize: "10px",
                      fontWeight: "bold",
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="urologiq" 
                    stroke="var(--primary)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorUro)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="corsight" 
                    stroke="var(--secondary)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorCor)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card border-none overflow-hidden">
            <CardHeader className="border-b border-white/5 pb-6">
              <CardTitle className="text-lg font-bold tracking-tight uppercase tracking-widest">Module Breakdown</CardTitle>
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-1">Aggregated contribution</p>
            </CardHeader>
            <CardContent className="pt-10 space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-[10px] font-black uppercase tracking-widest">UROLOGIQ</span>
                  </div>
                  <span className="text-sm font-black tracking-tighter">{mockClient.usage.urologiq} CASES</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${(mockClient.usage.urologiq / mockClient.usage.total) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    <span className="text-[10px] font-black uppercase tracking-widest">CORSIGHT</span>
                  </div>
                  <span className="text-sm font-black tracking-tighter">{mockClient.usage.corsight} CASES</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-secondary h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${(mockClient.usage.corsight / mockClient.usage.total) * 100}%` }}
                  />
                </div>
              </div>

              <div className="pt-10 mt-10 border-t border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Activity className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Deployment Status</p>
                    <p className="text-sm font-black text-white uppercase tracking-tighter">Healthy / Nominal</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
