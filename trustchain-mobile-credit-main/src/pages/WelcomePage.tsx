
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/LanguageSelector";
import { motion } from "framer-motion";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with language selector */}
      <header className="p-4 flex justify-end">
        <LanguageSelector />
      </header>

      {/* Main content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-md">
          {/* Logo or icon could go here */}
          <div className="w-20 h-20 rounded-full trust-gradient mx-auto mb-6 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold mb-3">Welcome to TrustChain</h1>
          <p className="mb-8 text-lg">
            Your phone behavior can help unlock credit—securely and privately.
          </p>

          <div className="space-y-4">
            <Button 
              className="w-full py-6 text-lg"
              onClick={() => navigate("/consent")}
            >
              Get Started
            </Button>
            
            <Button 
              variant="outline"
              className="w-full"
              onClick={() => navigate("/learn")}
            >
              Learn More
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-sm text-muted-foreground">
        <p>Privacy-Preserving Trust Score for Microcredit</p>
      </footer>
    </div>
  );
};

export default WelcomePage;
