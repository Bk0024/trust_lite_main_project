
import React from "react";
import { cn } from "@/lib/utils";

type InsightItemProps = {
  icon: React.ReactNode;
  title: string;
  points: number;
  description?: string;
  className?: string;
};

const InsightItem = ({
  icon,
  title,
  points,
  description,
  className,
}: InsightItemProps) => {
  const isPositive = points > 0;

  return (
    <div className={cn("flex items-start gap-3 p-3 rounded-lg border", className)}>
      <div className="flex-shrink-0 p-2 rounded-full bg-accent">{icon}</div>
      <div className="flex-grow">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-sm">{title}</h3>
          <span
            className={cn(
              "font-bold text-sm",
              isPositive ? "text-green-500" : "text-trustRed"
            )}
          >
            {isPositive ? "+" : ""}
            {points} pts
          </span>
        </div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </div>
    </div>
  );
};

export default InsightItem;
