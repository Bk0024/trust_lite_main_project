
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const LearnPage = () => {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const toggleNotifications = () => {
    const newState = !notificationsEnabled;
    setNotificationsEnabled(newState);
    
    if (newState) {
      toast.success("Daily tips notifications enabled");
    } else {
      toast.info("Daily tips notifications disabled");
    }
  };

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
            Learn and Earn Trust
          </h1>
          <div className="w-10"></div> {/* Placeholder for balance */}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow container-safe py-4">
        <Tabs defaultValue="tips">
          <TabsList className="w-full mb-6">
            <TabsTrigger value="tips" className="flex-1">Daily Tips</TabsTrigger>
            <TabsTrigger value="guides" className="flex-1">Guides</TabsTrigger>
            <TabsTrigger value="faqs" className="flex-1">FAQs</TabsTrigger>
          </TabsList>
          
          <TabsContent value="tips" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-green-600">
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20v-6M6 20V10M18 20V4"></path>
                    </svg>
                    Today's Tip
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-medium mb-2">
                  Recharge before due date to gain +3 pts
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Setting up auto-pay or recharging your mobile balance 2-3 days 
                  before the due date demonstrates reliability and improves your score.
                </p>
                <div className="text-xs text-muted-foreground">Tip updated: Today</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="notifications" className="font-medium">
                      Daily Tips Notification
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Get a new tip every day to improve your score
                    </p>
                  </div>
                  <Switch 
                    id="notifications" 
                    checked={notificationsEnabled}
                    onCheckedChange={toggleNotifications}
                  />
                </div>
              </CardContent>
            </Card>
            
            <h2 className="font-medium text-lg mt-6 mb-3">Recent Tips</h2>
            
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <h3 className="font-medium mb-1">
                  Maintain consistent calling patterns
                </h3>
                <p className="text-sm text-muted-foreground">
                  Regular communication habits demonstrate stability.
                </p>
                <div className="text-xs text-muted-foreground mt-2">2 days ago</div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <h3 className="font-medium mb-1">
                  Keep your core apps installed
                </h3>
                <p className="text-sm text-muted-foreground">
                  Frequently installing and uninstalling apps can lower your score.
                </p>
                <div className="text-xs text-muted-foreground mt-2">5 days ago</div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="guides" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">
                  Understanding Your Trust Score
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium mb-1">What is the Trust Score?</h3>
                  <p className="text-sm text-muted-foreground">
                    Your Trust Score is a privacy-preserving measure of financial 
                    reliability based on your mobile behavior patterns, not your 
                    personal data.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">How is it calculated?</h3>
                  <p className="text-sm text-muted-foreground">
                    We analyze metadata patterns such as:
                  </p>
                  <ul className="text-sm text-muted-foreground mt-2 list-disc list-inside space-y-1">
                    <li>Consistency of call patterns</li>
                    <li>Regularity of SMS usage</li>
                    <li>App stability and usage</li>
                    <li>Mobile payment timeliness</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">Data Privacy</h3>
                  <p className="text-sm text-muted-foreground">
                    We never access the content of your calls, messages, or personal 
                    files. All scoring happens locally on your device.
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">
                  How to Improve Your Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <h3 className="font-medium">Regular Communication Patterns</h3>
                      <p className="text-sm text-muted-foreground">
                        Maintain consistent call and messaging habits
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <h3 className="font-medium">Timely Bill Payments</h3>
                      <p className="text-sm text-muted-foreground">
                        Pay mobile bills and recharges before the due date
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <h3 className="font-medium">App Stability</h3>
                      <p className="text-sm text-muted-foreground">
                        Keep core apps installed without frequent changes
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-trustPurple/20 flex items-center justify-center text-trustPurple flex-shrink-0 mt-0.5">
                      4
                    </div>
                    <div>
                      <h3 className="font-medium">Device Stability</h3>
                      <p className="text-sm text-muted-foreground">
                        Avoid frequent SIM or device changes
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="faqs" className="space-y-4">
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">What data do you collect?</h3>
                <p className="text-sm text-muted-foreground">
                  We only collect metadata - patterns of usage, not the content. 
                  For example, we see that you made a call, but not who you called 
                  or what you discussed.
                </p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Can I delete my data?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes, you can delete all your data at any time from the Settings 
                  page. This will reset your trust score.
                </p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">How often is my score updated?</h3>
                <p className="text-sm text-muted-foreground">
                  Your score is recalculated weekly based on your recent activity 
                  patterns. You'll receive a notification when your score changes.
                </p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Who can see my trust score?</h3>
                <p className="text-sm text-muted-foreground">
                  Only you can see your detailed score. If you apply for a loan, 
                  only the lender you choose will receive your credit tier (not 
                  your full data).
                </p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">How long does it take to improve my score?</h3>
                <p className="text-sm text-muted-foreground">
                  You can see improvement in as little as 2-4 weeks of consistent 
                  positive behavior. Each weekly update will reflect your recent habits.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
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
            className="flex flex-col items-center h-full rounded-none"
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

export default LearnPage;
