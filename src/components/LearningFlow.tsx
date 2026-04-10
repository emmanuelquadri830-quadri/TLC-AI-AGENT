import { motion } from "motion/react";
import { CheckCircle2, Circle, Play, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const modules = [
  {
    id: 1,
    title: "Foundations of Neural Networks",
    status: "completed",
    duration: "45 mins",
    steps: ["Biological Inspiration", "Perceptrons", "Activation Functions"],
  },
  {
    id: 2,
    title: "Backpropagation & Optimization",
    status: "current",
    duration: "60 mins",
    steps: ["Gradient Descent", "Chain Rule", "Loss Functions"],
  },
  {
    id: 3,
    title: "Convolutional Architectures",
    status: "locked",
    duration: "90 mins",
    steps: ["Feature Maps", "Pooling Layers", "Stride & Padding"],
  },
  {
    id: 4,
    title: "Sequence Modeling",
    status: "locked",
    duration: "75 mins",
    steps: ["RNNs", "LSTMs", "Attention Mechanism"],
  },
];

export function LearningFlow() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-semibold">Learning Path: Deep Learning Specialization</h2>
        <span className="text-sm text-muted-foreground font-medium">Module 2 of 12</span>
      </div>

      <div className="relative space-y-4">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={cn(
              "relative overflow-hidden transition-all duration-300",
              module.status === "current" ? "border-primary ring-1 ring-primary/20 shadow-lg shadow-primary/5" : "border-border/50"
            )}>
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center border-2",
                      module.status === "completed" ? "bg-primary/10 border-primary text-primary" :
                      module.status === "current" ? "bg-primary border-primary text-primary-foreground" :
                      "bg-muted border-muted-foreground/20 text-muted-foreground"
                    )}>
                      {module.status === "completed" ? <CheckCircle2 className="w-6 h-6" /> :
                       module.status === "current" ? <Play className="w-5 h-5 fill-current" /> :
                       <Lock className="w-5 h-5" />}
                    </div>
                    {index < modules.length - 1 && (
                      <div className="w-0.5 h-12 bg-border" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={cn(
                        "text-lg font-semibold",
                        module.status === "locked" ? "text-muted-foreground" : "text-foreground"
                      )}>
                        {module.title}
                      </h3>
                      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                        {module.duration}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {module.steps.map((step) => (
                        <div
                          key={step}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium border",
                            module.status === "completed" ? "bg-primary/5 border-primary/20 text-primary" :
                            module.status === "current" ? "bg-accent border-accent-foreground/10 text-accent-foreground" :
                            "bg-muted/50 border-border text-muted-foreground"
                          )}
                        >
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
