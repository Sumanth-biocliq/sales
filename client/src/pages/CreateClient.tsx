/**
 * Create Client Page (/clients/new)
 * Design: Clinical Clarity - full-page form for creating new clients
 */

import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import ClientForm from "@/components/ClientForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CreateClient() {
  const [, navigate] = useLocation();

  const handleSubmit = async (data: any) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // In real app, would POST to /api/clients
    navigate("/clients");
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-background">
        <div className="p-8 max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate("/clients")}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Clients
            </button>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Create New Client
            </h1>
            <p className="text-muted-foreground">
              Add a new hospital or clinic to the system
            </p>
          </div>

          {/* Form */}
          <ClientForm
            onSubmit={handleSubmit}
            mode="create"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
