import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Wallet, LogOut, User } from "lucide-react";
import { BalanceCard } from "@/components/BalanceCard";
import { QuickActions } from "@/components/QuickActions";
import { TransactionItem } from "@/components/TransactionItem";
import { SavingsGoal } from "@/components/SavingsGoal";
import { GPSTracker } from "@/components/GPSTracker";
import { QRPay } from "@/components/QRPay";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import nuhaLogo from "@/assets/wallet-icon.png";

const Index = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) {
    return null; // or a loading spinner
  }

  const transactions = [
    { type: "receive" as const, title: "Weekly Allowance", date: "Today, 10:30 AM", amount: 50 },
    { type: "food" as const, title: "Lunch at School", date: "Today, 12:15 PM", amount: 12.50 },
    { type: "purchase" as const, title: "Book Store", date: "Yesterday", amount: 24.99 },
    { type: "send" as const, title: "Gift for Friend", date: "2 days ago", amount: 15 },
  ];

  const savingsGoals = [
    { title: "Education", current: 450, target: 800 },
    { title: "Toys", current: 120, target: 200 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <img src={nuhaLogo} alt="Nuha E-wallet" className="h-10 w-10" />
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Nuha E-wallet
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Welcome, {user.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Balance Card */}
          <section>
            <BalanceCard />
          </section>

          {/* Quick Actions */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Quick Actions</h2>
            <QuickActions />
          </section>

          {/* Recent Transactions */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Recent Transactions</h2>
            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <TransactionItem key={index} {...transaction} />
              ))}
            </div>
          </section>

          {/* Savings Goals */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Savings Goals</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {savingsGoals.map((goal, index) => (
                <SavingsGoal key={index} {...goal} />
              ))}
            </div>
          </section>

          {/* GPS Tracker & QR Pay */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Safety & Payments</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <GPSTracker />
              <QRPay />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Index;
