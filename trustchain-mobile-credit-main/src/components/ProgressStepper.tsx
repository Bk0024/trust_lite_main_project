
import React from "react";
import { cn } from "@/lib/utils";

type Step = {
  label: string;
  completed: boolean;
  current: boolean;
};

type ProgressStepperProps = {
  steps: Step[];
  className?: string;
};

const ProgressStepper = ({ steps, className }: ProgressStepperProps) => {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            {/* Step circle */}
            <div
              className={cn(
                "relative flex items-center justify-center w-8 h-8 rounded-full border-2 z-10",
                step.completed
                  ? "bg-trustPurple border-trustPurple text-white"
                  : step.current
                  ? "bg-white border-trustPurple text-trustPurple"
                  : "bg-white border-muted text-muted-foreground"
              )}
            >
              {step.completed ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                index + 1
              )}
              
              {/* Step label */}
              <span className="absolute mt-10 -ml-10 w-20 text-xs text-center">
                {step.label}
              </span>
            </div>

            {/* Connector line between steps */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-grow h-[2px] -mx-1",
                  steps[index].completed ? "bg-trustPurple" : "bg-muted"
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProgressStepper;
