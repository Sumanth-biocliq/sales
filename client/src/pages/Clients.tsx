import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import ProductBadge from "@/components/ProductBadge";
import UsageBar from "@/components/UsageBar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit, Plus, Search, Filter, Clock, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Mock client data matching new schema
const mockClients = [
  {
    client_id: "1",
    center_name: "Apollo Hospitals",
    city: "Mumbai",
    subscription: {
      type: "prepaid",
      dual_prod: true,
      active_products: ["urologiq", "corsight"],
      case_limit: 5000,
      plan_name: "Premium Pack"
    },
    usage: {
      urologiq: 1200,
      corsight: 2100,
      total: 3300
    },
    status: "active" as const,
  },
  {
    client_id: "2",
    center_name: "Max Healthcare",
    city: "Delhi",
    subscription: {
      type: "postpaid",
      dual_prod: false,
      active_products: ["urologiq"],
      expiry_date: "2026-04-12", 
      plan_name: "Enterprise Monthly"
    },
    usage: {
      urologiq: 1850,
      total: 1850
    },
    status: "active" as const,
  },
  {
    client_id: "3",
    center_name: "Fortis Hospitals",
    city: "Bangalore",
    subscription: {
      type: "postpaid",
      dual_prod: false,
      active_products: ["corsight"],
      expiry_date: "2026-05-10",
      plan_name: "Basic Monthly"
    },
    usage: {
      corsight: 450,
      total: 450
    },
    status: "active" as const,
  },
  {
    client_id: "4",
    center_name: "Medanta",
    city: "Gurgaon",
    subscription: {
      type: "prepaid",
      dual_prod: true,
      active_products: ["urologiq", "corsight"],
      case_limit: 3000,
      plan_name: "Annual Core"
    },
    usage: {
      urologiq: 2800,
      corsight: 150,
      total: 2950
    },
    status: "active" as const,
  },
];

export default function Clients() {
  const [location] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "prepaid" | "postpaid">("all");
  const itemsPerPage = 10;

  const urlParams = new URLSearchParams(location.split("?")[1] || "");
  const urlProduct = urlParams.get("product");

  const filteredClients = useMemo(() => {
    let result = mockClients;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (client) =>
          client.center_name.toLowerCase().includes(term) ||
          client.city.toLowerCase().includes(term)
      );
    }
    if (urlProduct) {
      if (urlProduct === "both") {
        result = result.filter((c) => c.subscription.dual_prod);
      } else if (urlProduct === "expiring") {
        result = result.filter((c) => {
          if (c.subscription.type === "postpaid" && c.subscription.expiry_date) {
            return getDaysRemaining(c.subscription.expiry_date) <= 30;
          }
          if (c.subscription.type === "prepaid" && c.subscription.case_limit) {
            return (c.usage.total / c.subscription.case_limit) >= 0.9;
          }
          return false;
        });
      } else {
        result = result.filter((c) => c.subscription.active_products.includes(urlProduct));
      }
    }
    if (statusFilter !== "all") {
      result = result.filter((c) => c.status === statusFilter);
    }
    if (typeFilter !== "all") {
      result = result.filter((c) => c.subscription.type === typeFilter);
    }
    return result;
  }, [searchTerm, urlProduct, statusFilter, typeFilter]);

  const paginatedClients = filteredClients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);

  const getDaysRemaining = (expiryStr: string) => {
    const expiry = new Date(expiryStr);
    const now = new Date();
    const diff = expiry.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-black tracking-tighter text-foreground">
              CLIENT <span className="text-neon-cyan">REGISTRY</span>
            </h1>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mt-2">
              Managing {filteredClients.length} active hospitality nodes
            </p>
          </motion.div>
          
          <Link href="/clients/new" className="bg-neon-cyan text-deep-space px-6 py-3 rounded-xl font-black tracking-widest text-xs hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-neon-cyan/20">
            <Plus className="w-4 h-4" />
            ONBOARD NODE
          </Link>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 glass-card p-2 rounded-2xl flex flex-col md:flex-row items-center gap-2 border border-white/5">
            <div className="relative flex-1 w-full md:w-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="PROBE NODES BY NAME OR LOCATION..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-transparent border-none focus-visible:ring-0 pl-12 h-12 text-xs font-bold tracking-widest uppercase placeholder:text-muted-foreground/30"
              />
            </div>
            
            <div className="flex flex-wrap gap-1 p-1 bg-white/5 rounded-xl w-full md:w-auto">
              {[
                { label: "ALL", val: null },
                { label: "URO", val: "urologiq" },
                { label: "COR", val: "corsight" },
                { label: "BOTH", val: "both" },
                { label: "EXPIRING", val: "expiring" }
              ].map((f) => (
                <Link
                  key={f.label}
                  href={f.val ? `/clients?product=${f.val}` : "/clients"}
                  className={cn(
                    "px-4 h-10 rounded-lg flex items-center justify-center text-[10px] font-black tracking-widest transition-all",
                    (!f.val && !urlProduct) || (f.val === urlProduct)
                      ? "bg-white/10 text-white shadow-inner"
                      : "text-muted-foreground hover:bg-white/5"
                  )}
                >
                  {f.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="glass-card p-2 rounded-2xl border border-white/5 flex flex-col sm:flex-row lg:flex-col gap-2">
            <div className="flex gap-1 bg-white/5 p-1 rounded-xl flex-1">
              {["all", "prepaid", "postpaid"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t as any)}
                  className={cn(
                    "flex-1 h-10 rounded-lg text-[9px] font-black tracking-tighter transition-all",
                    typeFilter === t ? "bg-white/10 text-white" : "text-muted-foreground hover:bg-white/5"
                  )}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Data Grid */}
        <Card className="glass-card border-none overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2">
                    {["CENTER", "TYPE", "MODULES", "STATUS", "USAGE / EXPIRY", "ACTIONS"].map((h) => (
                      <th key={h} className="py-5 px-6 text-[10px] font-black text-muted-foreground tracking-[0.2em]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <AnimatePresence mode="popLayout">
                    {paginatedClients.map((client, idx) => {
                      const isPrepaid = client.subscription.type === "prepaid";
                      const daysLeft = !isPrepaid ? getDaysRemaining(client.subscription.expiry_date!) : 0;
                      const usagePercent = isPrepaid ? (client.usage.total / client.subscription.case_limit!) * 100 : 0;
                      
                      return (
                        <motion.tr
                          key={client.client_id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="hover:bg-white/5 transition-colors group"
                        >
                          <td className="py-6 px-6">
                            <Link href={`/clients/${client.client_id}`} className="block group">
                              <p className="text-sm font-bold text-white group-hover:text-neon-cyan transition-colors">{client.center_name}</p>
                              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{client.city}</p>
                            </Link>
                          </td>
                          <td className="py-6 px-6">
                            <span className={cn(
                              "text-[9px] font-black px-2 py-1 rounded border tracking-widest uppercase",
                              isPrepaid ? "border-emerald-500/20 text-emerald-500 bg-emerald-500/5" : "border-blue-500/20 text-blue-500 bg-blue-500/5"
                            )}>
                              {client.subscription.type}
                            </span>
                          </td>
                          <td className="py-6 px-6">
                            <div className="flex gap-1">
                              {client.subscription.active_products.map(p => (
                                <ProductBadge key={p} product={p as any} size="sm" />
                              ))}
                            </div>
                          </td>
                          <td className="py-6 px-6">
                            <Badge className={cn(
                              "bg-transparent border",
                              client.status === "active" ? "border-neon-green text-neon-green" : "border-muted-foreground/30 text-muted-foreground"
                            )}>
                              {client.status.toUpperCase()}
                            </Badge>
                          </td>
                          <td className="py-6 px-6 min-w-[200px]">
                            {isPrepaid ? (
                              <div className="space-y-2">
                                <div className="flex justify-between text-[9px] font-black tracking-tighter uppercase">
                                  <span className="text-muted-foreground">Quota: {client.usage.total} / {client.subscription.case_limit}</span>
                                  <span className={cn(
                                    usagePercent > 90 ? "text-neon-pink" : usagePercent > 70 ? "text-amber-500" : "text-emerald-500"
                                  )}>{Math.round(usagePercent)}%</span>
                                </div>
                                <div className="h-5">
                                  <UsageBar used={client.usage.total} limit={client.subscription.case_limit!} />
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-3">
                                <Clock className={cn(
                                  "w-4 h-4",
                                  daysLeft <= 3 ? "text-neon-pink animate-pulse" : daysLeft <= 30 ? "text-amber-500" : "text-blue-500"
                                )} />
                                <div>
                                  <p className={cn(
                                    "text-sm font-black tracking-tighter",
                                    daysLeft <= 3 ? "text-neon-pink" : daysLeft <= 30 ? "text-amber-500" : "text-white"
                                  )}>
                                    {daysLeft} DAYS
                                  </p>
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase">UNTIL EXPIRY</p>
                                </div>
                              </div>
                            )}
                          </td>
                          <td className="py-6 px-6">
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Link href={`/clients/${client.client_id}`} className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground hover:text-white transition-colors">
                                <Eye className="w-4 h-4" />
                              </Link>
                              <Link href={`/clients/${client.client_id}/edit`} className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground hover:text-white transition-colors">
                                <Edit className="w-4 h-4" />
                              </Link>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
