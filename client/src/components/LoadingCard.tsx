/**
 * Loading Card Skeleton Component
 * Design: Clinical Clarity - subtle pulse animation for perceived performance
 */

import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface LoadingCardProps {
  count?: number;
  height?: "sm" | "md" | "lg";
}

export default function LoadingCard({
  count = 1,
  height = "md",
}: LoadingCardProps) {
  const heightClass = {
    sm: "h-12",
    md: "h-24",
    lg: "h-48",
  }[height];

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardHeader>
            <div className="h-6 bg-muted rounded w-1/3" />
          </CardHeader>
          <CardContent>
            <div className={`${heightClass} bg-muted rounded`} />
          </CardContent>
        </Card>
      ))}
    </>
  );
}
