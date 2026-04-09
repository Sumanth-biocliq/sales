import { useState } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Cpu, User, Network, Globe, Mail } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const clientFormSchema = z.object({
  centerName: z.string().min(1, "Center name is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().default(""),
  country: z.string().default("India"),
  contact: z.object({
    name: z.string().min(1, "Contact name is required"),
    email: z.string().email("Valid email required"),
    phone: z.string().default(""),
  }),
  subscription: z.object({
    type: z.enum(["prepaid", "postpaid"]),
    dual_prod: z.boolean().default(false),
    active_products: z.array(z.string()).min(1, "At least one product required"),
    case_limit: z.number().optional(),
    expiry_date: z.string().optional(),
    start_date: z.string(),
    plan_name: z.string().default("Standard"),
  }),
  notification: z.object({
    recipients: z.array(z.string().email("Invalid email")).min(1, "At least one recipient required"),
  }),
  status: z.enum(["active", "inactive"]).default("active"),
});

type ClientFormData = z.infer<typeof clientFormSchema>;

interface ClientFormProps {
  initialData?: Partial<ClientFormData>;
  onSubmit: (data: ClientFormData) => Promise<void>;
  isLoading?: boolean;
  mode?: "create" | "edit";
}

export default function ClientForm({
  initialData,
  onSubmit,
  isLoading = false,
  mode = "create",
}: ClientFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: {
      centerName: initialData?.centerName ?? "",
      city: initialData?.city ?? "",
      state: initialData?.state ?? "",
      country: initialData?.country ?? "India",
      contact: {
        name: initialData?.contact?.name ?? "",
        email: initialData?.contact?.email ?? "",
        phone: initialData?.contact?.phone ?? "",
      },
      subscription: {
        type: initialData?.subscription?.type ?? "prepaid",
        dual_prod: initialData?.subscription?.dual_prod ?? false,
        active_products: initialData?.subscription?.active_products ?? ["urologiq"],
        case_limit: initialData?.subscription?.case_limit ?? 1000,
        start_date: initialData?.subscription?.start_date ?? new Date().toISOString().split('T')[0],
        expiry_date: initialData?.subscription?.expiry_date ?? "",
        plan_name: initialData?.subscription?.plan_name ?? "Standard",
      },
      notification: {
        recipients: initialData?.notification?.recipients ?? [""],
      },
      status: initialData?.status ?? "active",
    },
  });

  const { fields: recipientFields, append: appendRecipient, remove: removeRecipient } = useFieldArray({
    control,
    name: "notification.recipients",
  });

  const subType = watch("subscription.type");
  const dualProd = watch("subscription.dual_prod");
  const activeProds = watch("subscription.active_products") || [];

  const handleFormSubmit = async (data: ClientFormData) => {
    try {
      await onSubmit(data);
      toast.success(
        mode === "create" ? "CLIENT PROFILE INITIALIZED" : "CONFIGURATIONS UPDATED", 
        { className: "glass-card border-primary/20 text-primary font-bold tracking-widest text-[10px]" }
      );
    } catch (error) {
      toast.error("UPDATE FAILED");
    }
  };

  const inputClasses = "bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all rounded-xl";
  const labelClasses = "text-[10px] font-black tracking-widest uppercase text-muted-foreground mb-1.5 block";

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8 pb-32">
      {/* Facility Information */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
              <Network className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Facility Identification</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <Label className={labelClasses}>Center Name *</Label>
              <Input {...register("centerName")} placeholder="Diagnostic Center Alpha" className={inputClasses} />
              {errors.centerName?.message && <p className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-widest">{errors.centerName.message}</p>}
            </div>
            <div className="space-y-1">
              <Label className={labelClasses}>City / Municipality *</Label>
              <Input {...register("city")} placeholder="Primary Hub" className={inputClasses} />
              {errors.city?.message && <p className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-widest">{errors.city.message}</p>}
            </div>
            <div className="space-y-1">
              <Label className={labelClasses}>State / Province</Label>
              <Input {...register("state")} placeholder="Regional State" className={inputClasses} />
            </div>
            <div className="space-y-1">
              <Label className={labelClasses}>Country</Label>
              <Input {...register("country")} placeholder="Global Region" className={inputClasses} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Primary Contact */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center border border-secondary/20">
              <User className="w-4 h-4 text-secondary" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Contact Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <Label className={labelClasses}>Contact Person *</Label>
              <Input {...register("contact.name")} placeholder="Full Name" className={inputClasses} />
              {errors.contact?.name?.message && <p className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-widest">{errors.contact.name.message}</p>}
            </div>
            <div className="md:col-span-1 space-y-1">
              <Label className={labelClasses}>Corporate Email *</Label>
              <Input {...register("contact.email")} className={inputClasses} placeholder="contact@facility.com" />
              {errors.contact?.email?.message && <p className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-widest">{errors.contact.email.message}</p>}
            </div>
            <div className="md:col-span-1 space-y-1">
              <Label className={labelClasses}>Phone Number</Label>
              <Input {...register("contact.phone")} className={inputClasses} placeholder="+91 XXXX-XXXXXX" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subscription Core */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Globe className="w-4 h-4 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Subscription Core</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className={labelClasses}>Deployment Type *</Label>
                <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                  <button
                    type="button"
                    onClick={() => setValue("subscription.type", "prepaid")}
                    className={cn(
                      "flex-1 py-3 rounded-lg text-[10px] font-black tracking-widest transition-all",
                      subType === "prepaid" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-white/5"
                    )}
                  >
                    PREPAID
                  </button>
                  <button
                    type="button"
                    onClick={() => setValue("subscription.type", "postpaid")}
                    className={cn(
                      "flex-1 py-3 rounded-lg text-[10px] font-black tracking-widest transition-all",
                      subType === "postpaid" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-white/5"
                    )}
                  >
                    POSTPAID
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <Label className={labelClasses}>Product Mode *</Label>
                <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                  <button
                    type="button"
                    onClick={() => {
                      setValue("subscription.dual_prod", false);
                      setValue("subscription.active_products", ["urologiq"]);
                    }}
                    className={cn(
                      "flex-1 py-3 rounded-lg text-[10px] font-black tracking-widest transition-all",
                      !dualProd ? "bg-secondary text-white shadow-lg shadow-secondary/20" : "text-muted-foreground hover:bg-white/5"
                    )}
                  >
                    SINGLE PRODUCT
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setValue("subscription.dual_prod", true);
                      setValue("subscription.active_products", ["urologiq", "corsight"]);
                    }}
                    className={cn(
                      "flex-1 py-3 rounded-lg text-[10px] font-black tracking-widest transition-all",
                      dualProd ? "bg-secondary text-white shadow-lg shadow-secondary/20" : "text-muted-foreground hover:bg-white/5"
                    )}
                  >
                    DUAL PRODUCT
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {!dualProd ? (
                <div className="space-y-3">
                  <Label className={labelClasses}>Select Module *</Label>
                  <div className="flex gap-2">
                    {["urologiq", "corsight"].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setValue("subscription.active_products", [p])}
                        className={cn(
                          "flex-1 py-3 rounded-xl border text-[10px] font-black tracking-widest transition-all uppercase",
                          activeProds.includes(p) 
                            ? "bg-white/10 border-white/20 text-white" 
                            : "border-white/5 text-muted-foreground hover:bg-white/5"
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-neon-cyan" />
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    Dual deployment: Shared quota across URO & COR
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subType === "prepaid" ? (
                  <div className="space-y-1">
                    <Label className={labelClasses}>Shared Case Pool *</Label>
                    <Input type="number" {...register("subscription.case_limit", { valueAsNumber: true })} className={inputClasses} placeholder="5000" />
                  </div>
                ) : (
                  <div className="space-y-1">
                    <Label className={labelClasses}>Expiration Date *</Label>
                    <Input type="date" {...register("subscription.expiry_date")} className={inputClasses} />
                  </div>
                )}
                <div className="space-y-1">
                  <Label className={labelClasses}>Start Date *</Label>
                  <Input type="date" {...register("subscription.start_date")} className={inputClasses} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Notification System */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <Mail className="w-4 h-4 text-blue-500" />
              </div>
              <h2 className="text-xl font-bold tracking-tight text-white uppercase">Notification System</h2>
            </div>
            <Button
              type="button"
              onClick={() => appendRecipient("")}
              className="bg-blue-500/10 text-blue-500 border border-blue-500/20 hover:bg-blue-500/20 text-[10px] font-black tracking-widest py-1 h-8 rounded-lg"
            >
              <Plus className="w-3 h-3 mr-1" /> ADD RECIPIENT
            </Button>
          </div>
          
          <div className="space-y-4">
            {recipientFields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <Input {...register(`notification.recipients.${index}`)} placeholder="admin@hospital.com" className={inputClasses} />
                <Button type="button" variant="destructive" size="icon" onClick={() => removeRecipient(index)} className="rounded-xl shrink-0">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            {errors.notification?.recipients?.message && <p className="text-[10px] font-bold text-destructive uppercase tracking-widest mt-2">{errors.notification.recipients.message}</p>}
          </div>
        </div>
      </motion.div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-white/5 z-50 flex justify-center">
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-primary text-white hover:bg-primary/90 px-12 py-6 rounded-2xl font-black tracking-[0.2em] text-sm shadow-xl shadow-primary/20 transition-all hover:scale-105"
        >
          {isLoading ? "PROCESSING..." : mode === "create" ? "INITIALIZE DEPLOYMENT" : "COMMIT CHANGES"}
        </Button>
      </div>
    </form>
  );
}
