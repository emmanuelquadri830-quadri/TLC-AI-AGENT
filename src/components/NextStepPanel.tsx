import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, MessageSquare, Zap } from "lucide-react";
import { motion } from "motion/react";

export function NextStepPanel() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap className="w-24 h-24" />
          </div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">AI Recommendation</span>
            </div>
            <h3 className="text-xl font-heading font-bold mb-2">Ready for Gradient Descent?</h3>
            <p className="text-primary-foreground/80 text-sm mb-6 leading-relaxed">
              Based on your performance in Neural Foundations, we recommend focusing on the mathematical intuition of gradients before moving to coding.
            </p>
            <Button variant="secondary" className="w-full font-semibold group">
              Start Adaptive Lab
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">Guided Tutoring</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your AI tutor is ready to explain the Chain Rule using a visual analogy.
              </p>
              <Button variant="link" className="p-0 h-auto text-primary text-xs font-semibold">
                Start conversation
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
