import { Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface SavingsGoalProps {
  title: string;
  current: number;
  target: number;
  icon?: string;
}

export const SavingsGoal = ({ title, current, target }: SavingsGoalProps) => {
  const percentage = (current / target) * 100;

  return (
    <div className="rounded-2xl bg-gradient-card p-6 shadow-card backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-primary/10 p-3">
          <Target className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-card-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">
            RM {current.toFixed(2)} of RM {target.toFixed(2)}
          </p>
        </div>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  );
};
