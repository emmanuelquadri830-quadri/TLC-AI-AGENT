import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, Code, Database, LineChart } from "lucide-react";

const skills = [
  { name: "Neural Architectures", progress: 78, icon: Brain, color: "text-blue-500" },
  { name: "Python for AI", progress: 92, icon: Code, color: "text-green-500" },
  { name: "Data Engineering", progress: 45, icon: Database, color: "text-orange-500" },
  { name: "Statistical Analysis", progress: 64, icon: LineChart, color: "text-purple-500" },
];

export function SkillTracker() {
  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-heading font-semibold">Skill Proficiency</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {skills.map((skill) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <skill.icon className={cn("w-4 h-4", skill.color)} />
                <span className="text-sm font-medium">{skill.name}</span>
              </div>
              <span className="text-xs font-mono text-muted-foreground">{skill.progress}%</span>
            </div>
            <Progress value={skill.progress} className="h-1.5" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

import { cn } from "@/lib/utils";
