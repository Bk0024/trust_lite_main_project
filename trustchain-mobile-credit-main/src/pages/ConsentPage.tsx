
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PermissionItem from "@/components/PermissionItem";
import ProgressStepper from "@/components/ProgressStepper";
import { toast } from "sonner";

const ConsentPage = () => {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  const steps = [
    { label: "Welcome", completed: true, current: false },
    { label: "Permissions", completed: false, current: true },
    { label: "Analysis", completed: false, current: false },
    { label: "Dashboard", completed: false, current: false },
  ];

  const handleContinue = () => {
    if (!agreed) {
      toast.error("Please agree to the terms to continue");
      return;
    }
    
    // In a real app, this is where we'd initiate the permission requests
    // to call logs, SMS logs, app usage data, etc.
    
    // Navigate to dashboard after a brief loading screen
    navigate("/analyze");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with stepper */}
      <header className="p-4">
        <ProgressStepper steps={steps} className="mb-4" />
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">Your Data, Your Control</h1>
          <p className="text-muted-foreground">
            We respect your privacy and keep your data secure
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow container-safe py-4">
        <div className="mb-8 p-4 bg-muted rounded-lg">
          <p className="text-sm">
            To calculate your trust score, we use metadata like call patterns, SMS stats, app usage, and mobile payments.
            <br /><br />
            <strong>We do NOT read message content, GPS, or personal files.</strong>
            <br /><br />
            All scoring happens locally on your device.
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <PermissionItem 
            title="Call Statistics" 
            description="Pattern analysis of call activity, not content." 
            required={true}
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor" 
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            }
          />
          
          <PermissionItem 
            title="SMS Patterns" 
            description="Analysis of messaging frequency, not content." 
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            }
          />
          
          <PermissionItem 
            title="App Usage" 
            description="Statistics on app usage and stability." 
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="M6 8h.01"></path>
                <path d="M10 8h.01"></path>
                <path d="M14 8h.01"></path>
                <path d="M18 8h.01"></path>
                <path d="M8 12h.01"></path>
                <path d="M12 12h.01"></path>
                <path d="M16 12h.01"></path>
                <path d="M7 16h10"></path>
              </svg>
            }
          />
          
          <PermissionItem 
            title="Transaction Metadata" 
            description="Payment timing and patterns, not amounts or details." 
            required={true}
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 2v20h20"></path>
                <path d="M6 17l3-3 4 4 8-8"></path>
                <path d="M15 9h6v6"></path>
              </svg>
            }
          />
        </div>

        <div className="flex items-center mb-8">
          <input 
            type="checkbox" 
            id="agreement" 
            checked={agreed} 
            onChange={(e) => setAgreed(e.target.checked)}
            className="mr-2 rounded"
          />
          <label htmlFor="agreement" className="text-sm">
            I understand and agree to TrustChain's <a href="#" className="text-trustPurple underline">Privacy Policy</a> and <a href="#" className="text-trustPurple underline">Terms of Service</a>
          </label>
        </div>
      </main>

      {/* Footer with actions */}
      <footer className="p-4 border-t">
        <div className="container-safe flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
          <Button 
            onClick={handleContinue}
            disabled={!agreed}
          >
            I Understand and Agree
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default ConsentPage;
