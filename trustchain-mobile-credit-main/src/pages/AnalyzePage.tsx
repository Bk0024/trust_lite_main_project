
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProgressStepper from "@/components/ProgressStepper";

const AnalyzePage = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  
  const steps = [
    { label: "Welcome", completed: true, current: false },
    { label: "Permissions", completed: true, current: false },
    { label: "Analysis", completed: false, current: true },
    { label: "Dashboard", completed: false, current: false },
  ];

  const tasks = [
    "Analyzing call patterns...",
    "Processing SMS metadata...",
    "Evaluating app usage...",
    "Checking payment history...",
    "Calculating trust score...",
  ];

  useEffect(() => {
    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 5;
        if (newProgress >= 100) {
          clearInterval(interval);
          // Navigate to dashboard after completing
          setTimeout(() => navigate("/dashboard"), 500);
          return 100;
        }
        return newProgress;
      });
    }, 300);

    return () => clearInterval(interval);
  }, [navigate]);

  // Calculate which task to show based on progress
  const currentTaskIndex = Math.min(Math.floor(progress / 20), tasks.length - 1);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with stepper */}
      <header className="p-4">
        <ProgressStepper steps={steps} className="mb-4" />
      </header>

      {/* Main content */}
      <main className="flex-grow container-safe flex flex-col items-center justify-center py-8">
        <div className="w-full max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold mb-8">Analyzing Your Data</h1>

          <div className="mb-8">
            <div className="w-full bg-muted rounded-full h-4 mb-2">
              <div
                className="trust-gradient h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-right text-sm">{progress}%</p>
          </div>

          <p className="text-lg animate-pulse">{tasks[currentTaskIndex]}</p>
          
          <div className="mt-12 text-sm text-muted-foreground">
            <p>All analysis is done locally on your device.</p>
            <p>Your data privacy is our priority.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalyzePage;
