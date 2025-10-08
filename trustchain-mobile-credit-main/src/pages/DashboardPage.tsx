
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TrustScore from "@/components/TrustScore";
import ProgressStepper from "@/components/ProgressStepper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("score");
  
  const steps = [
    { label: "Welcome", completed: true, current: false },
    { label: "Permissions", completed: true, current: false },
    { label: "Analysis", completed: true, current: false },
    { label: "Dashboard", completed: false, current: true },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with stepper */}
      <header className="p-4">
        <ProgressStepper steps={steps} className="mb-4" />
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold">Your Trust Score</h1>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow container-safe py-4 pb-20">
        {/* Score visualization */}
        <Card className="mb-6">
          <CardContent className="pt-6 flex flex-col items-center">
            <TrustScore score={72} size="lg" />
            
            <div className="mt-6 w-full">
              <Button 
                className="w-full mb-2" 
                onClick={() => navigate("/insights")}
              >
                See how your score is calculated
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => navigate("/credit")}
              >
                Check Credit Eligibility
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-1">Score Trend</p>
              <p className="text-xl font-bold text-green-500">+8 pts</p>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-1">Next Update</p>
              <p className="text-xl font-bold">2 days</p>
              <p className="text-xs text-muted-foreground">Weekly analysis</p>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Actions to Improve Score</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <ul className="space-y-3">
              <li className="flex items-center gap-3 border-b pb-3">
                <div className="w-8 h-8 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple">
                  1
                </div>
                <div>
                  <p className="font-medium">Make timely mobile payments</p>
                  <p className="text-xs text-muted-foreground">
                    Recharge before due date to gain +3 pts
                  </p>
                </div>
              </li>
              
              <li className="flex items-center gap-3 border-b pb-3">
                <div className="w-8 h-8 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple">
                  2
                </div>
                <div>
                  <p className="font-medium">Maintain regular call patterns</p>
                  <p className="text-xs text-muted-foreground">
                    Consistent communication improves your score
                  </p>
                </div>
              </li>
              
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple">
                  3
                </div>
                <div>
                  <p className="font-medium">Keep your frequently used apps</p>
                  <p className="text-xs text-muted-foreground">
                    App stability shows consistency
                  </p>
                </div>
              </li>
            </ul>
            
            <Button 
              variant="outline" 
              className="w-full mt-6"
              onClick={() => navigate("/learn")}
            >
              Learn More Tips
            </Button>
          </CardContent>
        </Card>
      </main>

      {/* Bottom navigation */}
      <footer className="fixed bottom-0 left-0 right-0 border-t bg-background">
        <div className="flex justify-around items-center h-16">
          <Button 
            variant="ghost" 
            className={`flex flex-col items-center h-full rounded-none ${activeTab === "score" ? "text-trustPurple border-t-2 border-trustPurple" : ""}`}
            onClick={() => setActiveTab("score")}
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
            className={`flex flex-col items-center h-full rounded-none ${activeTab === "insights" ? "text-trustPurple border-t-2 border-trustPurple" : ""}`}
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
            className={`flex flex-col items-center h-full rounded-none ${activeTab === "credit" ? "text-trustPurple border-t-2 border-trustPurple" : ""}`}
            onClick={() => navigate("/credit")}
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
            className={`flex flex-col items-center h-full rounded-none ${activeTab === "learn" ? "text-trustPurple border-t-2 border-trustPurple" : ""}`}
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
            className={`flex flex-col items-center h-full rounded-none ${activeTab === "settings" ? "text-trustPurple border-t-2 border-trustPurple" : ""}`}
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

export default DashboardPage;
