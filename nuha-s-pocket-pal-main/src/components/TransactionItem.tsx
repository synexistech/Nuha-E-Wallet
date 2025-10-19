import { ArrowUpRight, ArrowDownLeft, ShoppingBag, Utensils } from "lucide-react";

interface TransactionItemProps {
  type: "send" | "receive" | "purchase" | "food";
  title: string;
  date: string;
  amount: number;
}

export const TransactionItem = ({ type, title, date, amount }: TransactionItemProps) => {
  const icons = {
    send: ArrowUpRight,
    receive: ArrowDownLeft,
    purchase: ShoppingBag,
    food: Utensils,
  };

  const Icon = icons[type];
  const isPositive = type === "receive";

  return (
    <div className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-card transition-all hover:shadow-glow hover:scale-[1.01]">
      <div className="flex items-center gap-4">
        <div className={`rounded-xl p-3 ${
          isPositive ? "bg-accent/10" : "bg-muted"
        }`}>
          <Icon className={`h-5 w-5 ${isPositive ? "text-accent" : "text-muted-foreground"}`} />
        </div>
        <div>
          <p className="font-semibold text-card-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">{date}</p>
        </div>
      </div>
      <p className={`text-lg font-bold ${
        isPositive ? "text-accent" : "text-card-foreground"
      }`}>
        {isPositive ? "+" : "-"}RM {Math.abs(amount).toFixed(2)}
      </p>
    </div>
  );
};
