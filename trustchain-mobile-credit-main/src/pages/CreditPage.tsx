
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TrustScore from "@/components/TrustScore";

const CreditPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col pb-20">
      {/* Header */}
      <header className="p-4 border-b">
        <div className="container-safe flex items-center mb-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate("/dashboard")}
            className="mr-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </Button>
          <h1 className="text-xl font-bold flex-grow text-center">
            Credit Eligibility
          </h1>
          <div className="w-10"></div> {/* Placeholder for balance */}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow container-safe py-4">
        <div className="flex justify-center mb-8">
          <TrustScore score={72} size="md" />
        </div>

        <Card className="mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Your Credit Potential</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm mb-4">
              Based on your trust score, we estimate your credit tier:
            </p>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg border-2 border-green-500 bg-green-50 dark:bg-green-900/20">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500"></div>
                    <h3 className="font-semibold">Tier 1</h3>
                  </div>
                  <span className="text-green-600 dark:text-green-400 font-bold">
                    Current Tier
                  </span>
                </div>
                <p className="text-sm mb-1">Loan potential:</p>
                <p className="font-bold text-lg">₹2,000 - ₹5,000</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Interest: 12-15% | Term: Up to 6 months
                </p>
              </div>
              
              <div className="p-4 rounded-lg border bg-muted/30">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                  <h3 className="font-semibold">Tier 2</h3>
                </div>
                <p className="text-sm mb-1">Loan potential:</p>
                <p className="font-bold text-lg">₹500 - ₹2,000</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Interest: 15-18% | Term: Up to 3 months
                </p>
              </div>
              
              <div className="p-4 rounded-lg border bg-muted/30">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-trustRed"></div>
                  <h3 className="font-semibold">Tier 3</h3>
                </div>
                <p className="text-sm mb-1">Not yet eligible</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Score needs to be at least 40 to qualify
                </p>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              <Button className="w-full">Apply for Loan</Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/learn")}>
                Improve Your Score First
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Credit History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-32 border rounded-lg bg-muted/50">
              <p className="text-muted-foreground text-center">
                No credit history yet
                <br />
                <span className="text-sm">
                  Apply for your first loan to start building history
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Bottom navigation - we'll use the shared component later */}
      <footer className="fixed bottom-0 left-0 right-0 border-t bg-background">
        <div className="flex justify-around items-center h-16">
          <Button 
            variant="ghost" 
            className="flex flex-col items-center h-full rounded-none"
            onClick={() => navigate("/dashboard")}
          >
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
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            </svg>
            <span className="text-xs mt-1">Score</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center h-full rounded-none"
            onClick={() => navigate("/insights")}
          >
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
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
            </svg>
            <span className="text-xs mt-1">Insights</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center h-full rounded-none text-trustPurple border-t-2 border-trustPurple"
          >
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
              <rect x="2" y="5" width="20" height="14" rx="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
            <span className="text-xs mt-1">Credit</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center h-full rounded-none"
            onClick={() => navigate("/learn")}
          >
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
              <path d="M12 20v-6M6 20V10M18 20V4"></path>
            </svg>
            <span className="text-xs mt-1">Learn</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center h-full rounded-none"
            onClick={() => navigate("/settings")}
          >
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
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            <span className="text-xs mt-1">Settings</span>
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default CreditPage;
