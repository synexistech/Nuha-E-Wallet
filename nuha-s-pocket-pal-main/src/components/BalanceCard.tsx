import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export const BalanceCard = () => {
  const [showBalance, setShowBalance] = useState(true);
  const balance = 2847.50;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 shadow-glow">
      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-sm font-medium text-primary-foreground/80">Total Balance</span>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="rounded-full p-2 transition-colors hover:bg-primary-foreground/10"
          >
            {showBalance ? (
              <Eye className="h-5 w-5 text-primary-foreground" />
            ) : (
              <EyeOff className="h-5 w-5 text-primary-foreground" />
            )}
          </button>
        </div>
        
        <div className="mb-8">
          <h2 className="text-5xl font-bold text-primary-foreground">
            {showBalance ? `RM ${balance.toFixed(2)}` : "••••••"}
          </h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-primary-foreground/70">Card Holder</p>
            <p className="mt-1 text-sm font-semibold text-primary-foreground">Nuha Ammara</p>
          </div>
          <div className="h-12 w-16 rounded-lg bg-primary-foreground/20 backdrop-blur-sm" />
        </div>
      </div>
      
      {/* Decorative gradient overlay */}
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
    </div>
  );
};
