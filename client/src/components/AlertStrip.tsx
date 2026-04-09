/**
 * Alert Strip Component
 * Design: Clinical Clarity - amber top-of-page warning banner
 * Lists top 2 most urgent alerts inline with "View all" link
 */

import { Link } from "wouter";
import { AlertCircle, X } from "lucide-react";
import { useState } from "react";

interface Alert {
  id: string;
  message: string;
  severity: "critical" | "warning";
}

interface AlertStripProps {
  alerts: Alert[];
  onDismiss?: (id: string) => void;
}

export default function AlertStrip({ alerts, onDismiss }: AlertStripProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || alerts.length === 0) {
    return null;
  }

  const topAlerts = alerts.slice(0, 2);
  const hasMore = alerts.length > 2;

  const handleDismiss = () => {
    setDismissed(true);
  };

  return (
    <div className="bg-[color:var(--color-warning)] bg-opacity-10 border-b border-[color:var(--color-warning)] border-opacity-30">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <AlertCircle className="w-5 h-5 text-[color:var(--color-warning)] flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="space-y-1">
              {topAlerts.map((alert) => (
                <p
                  key={alert.id}
                  className="text-sm text-foreground font-medium truncate"
                >
                  {alert.message}
                </p>
              ))}
            </div>
            {hasMore && (
              <Link href="/alerts">
                <a className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors inline-block mt-1">
                  View all {alerts.length} alerts →
                </a>
              </Link>
            )}
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 p-1 hover:bg-black/5 rounded transition-colors"
          aria-label="Dismiss alert"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
