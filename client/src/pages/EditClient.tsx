import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import ClientForm from "@/components/ClientForm";
import ConfirmDialog from "@/components/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, Lock, ShieldAlert, Cpu } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const mockClientData = {
  centerName: "Apollo Hospitals",
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  contactName: "Dr. Rajesh Kumar",
  contactEmail: "rajesh@apollo.com",
  contactPhone: "+91 98765 43210",
  subscriptions: [
    {
      product: "urologiq" as const,
      plan: "annual" as const,
      startDate: "2024-06-15",
      expiryDate: "2025-06-15",
      caseLimit: 5000,
      notes: "Primary subscription",
    },
  ],
  expiryWarningThreshold: 30,
  lowActivityThreshold: 5,
};

export default function EditClient() {
  const [showDeactivateDialog, setShowDeactivateDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("NODE RECONFIGURED", {
        className: "glass-card border-neon-cyan/20 text-neon-cyan font-bold tracking-widest text-[10px]"
      });
    } catch (error) {
      toast.error("PROTOCOL UPLOAD FAILED");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeactivate = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("NODE LOCKED");
      setShowDeactivateDialog(false);
    } catch (error) {
      toast.error("LOCKDOWN FAILED");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("NODE PURGED");
      setShowDeleteDialog(false);
      window.history.back();
    } catch (error) {
      toast.error("PURGE SEQUENCE FAILED");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
             <button
              onClick={() => window.history.back()}
              className="group flex items-center gap-3 text-[10px] font-black tracking-[0.2em] text-muted-foreground hover:text-neon-cyan transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              RETURN TO HUB
            </button>
            <h1 className="text-4xl font-black tracking-tighter text-white uppercase">
              RECONFIGURE <span className="text-neon-cyan">NODE</span>
            </h1>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-neon-cyan" />
              MODAL COMMAND OVERRIDE
            </p>
          </motion.div>
        </div>

        {/* Form */}
        <ClientForm
          initialData={mockClientData}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          mode="edit"
        />

        {/* Danger Zone */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 rounded-3xl border border-neon-pink/20 bg-neon-pink/5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <ShieldAlert className="w-32 h-32 text-neon-pink" />
          </div>
          
          <h3 className="text-xl font-black tracking-tighter text-neon-pink uppercase mb-6 flex items-center gap-3">
             <ShieldAlert className="w-6 h-6" />
             Termination Protocols
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-4">
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest leading-relaxed">
                Execute a node-wide lockdown. This will suspend all data intake but preserve existing records in the archive.
              </p>
              <Button
                variant="outline"
                onClick={() => setShowDeactivateDialog(true)}
                className="w-full md:w-auto h-12 px-8 rounded-xl border-neon-pink/30 text-neon-pink hover:bg-neon-pink/10 font-black tracking-widest text-[10px]"
              >
                <Lock className="w-4 h-4 mr-2" />
                INITIATE LOCKDOWN
              </Button>
            </div>

            <div className="space-y-4 border-t md:border-t-0 md:border-l border-neon-pink/10 pt-8 md:pt-0 md:pl-8">
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest leading-relaxed text-neon-pink/60">
                CRITICAL: Permanently purge this node and all associated data flows from the network registry. This cannot be undone.
              </p>
              <Button
                variant="destructive"
                onClick={() => setShowDeleteDialog(true)}
                className="w-full md:w-auto h-12 px-8 rounded-xl bg-neon-pink/80 hover:bg-neon-pink text-white font-black tracking-widest text-[10px] border-none"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                EXECUTE PURGE
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      <ConfirmDialog
        open={showDeactivateDialog}
        onOpenChange={setShowDeactivateDialog}
        title="INITIATE LOCKDOWN?"
        description="NODE SIGNAL WILL BE SUSPENDED. ARCHIVAL ACCESS RETAINED."
        actionLabel="EXECUTE"
        onConfirm={handleDeactivate}
        isLoading={isLoading}
      />

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="EXECUTE PURGE SEQUENCE?"
        description="WARNING: ALL NODE DATA WILL BE PERMANENTLY ERASED FROM REGISTRY."
        actionLabel="PURGE"
        onConfirm={handleDelete}
        isLoading={isLoading}
        variant="destructive"
      />
    </DashboardLayout>
  );
}

