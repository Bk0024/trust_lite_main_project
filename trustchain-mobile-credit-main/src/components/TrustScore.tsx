
import React from "react";
import { cn } from "@/lib/utils";

type TrustScoreProps = {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
};

const TrustScore = ({
  score,
  size = "md",
  showLabel = true,
  animated = true,
  className,
}: TrustScoreProps) => {
  // Calculate risk level based on score
  const getRiskLevel = (score: number) => {
    if (score >= 70) return { text: "Low Risk", color: "text-green-500" };
    if (score >= 40) return { text: "Medium Risk", color: "text-yellow-500" };
    return { text: "High Risk", color: "text-trustRed" };
  };

  // Get color for the progress circle
  const getScoreColor = (score: number) => {
    if (score >= 70) return "from-green-400 to-green-500";
    if (score >= 40) return "from-yellow-400 to-yellow-500";
    return "from-red-400 to-trustRed";
  };

  const sizes = {
    sm: "w-20 h-20 text-lg",
    md: "w-32 h-32 text-2xl",
    lg: "w-44 h-44 text-3xl",
  };

  const risk = getRiskLevel(score);
  const scoreColor = getScoreColor(score);
  const circumference = 2 * Math.PI * 45; // r = 45 units
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center justify-center", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full",
          sizes[size],
          animated && "animate-score-pulse"
        )}
      >
        {/* Background circle */}
        <div className="absolute inset-0 rounded-full bg-muted" />

        {/* SVG for progress circle */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="45"
            strokeWidth="10"
            fill="none"
            stroke="currentColor"
            className={cn("stroke-muted transition-all duration-1000 ease-in-out")}
          />
          <circle
            cx="50%"
            cy="50%"
            r="45"
            strokeWidth="10"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={cn(`bg-gradient-to-r ${scoreColor} transition-all duration-1000 ease-in-out`)}
          />
        </svg>

        {/* Score display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-bold", sizes[size])}>{score}</span>
        </div>
      </div>

      {/* Risk level label */}
      {showLabel && (
        <div className="mt-3 text-center">
          <p className={cn("font-medium", risk.color)}>{risk.text}</p>
        </div>
      )}
    </div>
  );
};

export default TrustScore;
