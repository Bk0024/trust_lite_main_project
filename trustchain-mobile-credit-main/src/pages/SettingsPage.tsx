
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import LanguageSelector from "@/components/LanguageSelector";

const SettingsPage = () => {
  const navigate = useNavigate();
  const [dataCollection, setDataCollection] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleToggleDataCollection = () => {
    setDataCollection(!dataCollection);
    toast.info(`Data collection ${dataCollection ? "paused" : "resumed"}`);
  };

  const handleToggleNotifications = () => {
    setNotifications(!notifications);
    toast.info(`Notifications ${notifications ? "disabled" : "enabled"}`);
  };

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
    // In a real app, we would toggle the dark mode class on the document here
    toast.info(`${darkMode ? "Light" : "Dark"} mode activated`);
  };

  const handleClearData = () => {
    // In a real app, we would clear user data here
    toast.success("Your data has been cleared");
    navigate("/");
  };

  const handleLogout = () => {
    // In a real app, we would handle logout here
    toast.success("You have been logged out");
    navigate("/");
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
            Settings & Privacy
          </h1>
          <div className="w-10"></div> {/* Placeholder for balance */}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow container-safe py-4">
        <div className="space-y-6">
          {/* Data & Privacy Section */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Data & Privacy</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h3 className="font-medium">Data Collection</h3>
                  <p className="text-sm text-muted-foreground">
                    Allow metadata analysis for trust score
                  </p>
                </div>
                <Switch 
                  checked={dataCollection}
                  onCheckedChange={handleToggleDataCollection}
                />
              </div>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                    Clear All My Data
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Are you absolutely sure?</DialogTitle>
                    <DialogDescription>
                      This action cannot be undone. This will permanently delete all 
                      your data and reset your trust score to zero.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => {}}>Cancel</Button>
                    <Button variant="destructive" onClick={handleClearData}>
                      Yes, delete my data
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              
              <Button variant="outline" className="w-full">
                Export Trust Score Report (PDF)
              </Button>
            </div>
          </div>
          
          {/* Preferences Section */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h3 className="font-medium">Notifications</h3>
                  <p className="text-sm text-muted-foreground">
                    Get updates about your score
                  </p>
                </div>
                <Switch 
                  checked={notifications}
                  onCheckedChange={handleToggleNotifications}
                />
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h3 className="font-medium">Dark Mode</h3>
                  <p className="text-sm text-muted-foreground">
                    Switch between light and dark theme
                  </p>
                </div>
                <Switch 
                  checked={darkMode}
                  onCheckedChange={handleToggleDarkMode}
                />
              </div>
              
              <div className="p-3 border rounded-lg">
                <h3 className="font-medium mb-2">Language</h3>
                <LanguageSelector className="w-full" />
              </div>
            </div>
          </div>
          
          {/* About Section */}
          <div>
            <h2 className="text-lg font-semibold mb-3">About</h2>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start" onClick={() => {}}>
                Privacy Policy
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => {}}>
                Terms of Service
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => {}}>
                Contact Support
              </Button>
              <div className="text-center text-sm text-muted-foreground pt-4">
                <p>TrustChain v1.0.0</p>
              </div>
            </div>
          </div>
          
          {/* Account Section */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Account</h2>
            <Button 
              variant="outline" 
              className="w-full text-trustRed border-trustRed hover:bg-trustRed/10" 
              onClick={handleLogout}
            >
              Log Out
            </Button>
          </div>
        </div>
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

export default SettingsPage;
