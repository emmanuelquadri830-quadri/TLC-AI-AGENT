import { Sidebar } from "./components/Sidebar";
import { LearningFlow } from "./components/LearningFlow";
import { SkillTracker } from "./components/SkillTracker";
import { NextStepPanel } from "./components/NextStepPanel";
import { Search, Bell, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function App() {
  return (
    <div className="flex min-h-screen bg-background font-sans text-foreground">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b bg-card/50 backdrop-blur-md sticky top-0 z-50 px-8 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search concepts, labs, or courses..." 
              className="pl-10 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary/50"
            />
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-card" />
            </Button>
            <div className="h-8 w-[1px] bg-border mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold leading-none">Emmanuel Quadri</p>
                <p className="text-xs text-muted-foreground mt-1">Pro Learner</p>
              </div>
              <Avatar className="h-9 w-9 border-2 border-background shadow-sm">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>EQ</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Learning Flow */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-heading font-bold tracking-tight">Welcome back, Emmanuel</h1>
              <p className="text-muted-foreground">You're making great progress. You've completed 4 modules this week.</p>
            </div>
            
            <LearningFlow />
          </div>

          {/* Right Column: Tracking & Adaptive Panels */}
          <div className="lg:col-span-4 space-y-8">
            <NextStepPanel />
            <SkillTracker />
            
            {/* Guided Tutoring Stages Card */}
            <div className="bg-accent/30 rounded-2xl p-6 border border-accent-foreground/5">
              <h4 className="text-sm font-bold uppercase tracking-widest text-accent-foreground/60 mb-4">Tutoring Stages</h4>
              <div className="space-y-4">
                {[
                  { stage: "Concept Intuition", status: "completed" },
                  { stage: "Mathematical Proof", status: "active" },
                  { stage: "Code Implementation", status: "pending" },
                  { stage: "Real-world Project", status: "pending" },
                ].map((s, i) => (
                  <div key={s.stage} className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      s.status === 'completed' ? 'bg-primary' : 
                      s.status === 'active' ? 'bg-primary animate-pulse' : 
                      'bg-muted-foreground/30'
                    }`} />
                    <span className={`text-sm ${s.status === 'active' ? 'font-bold' : 'text-muted-foreground'}`}>
                      {s.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
