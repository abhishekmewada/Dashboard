import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  index?: number;
  variant?: "default" | "primary" | "accent";
}

export const MetricCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  index = 0,
  variant = "default" 
}: MetricCardProps) => {
  const isPositive = change >= 0;

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl p-6 border transition-all duration-300 hover:shadow-lg group",
        variant === "primary" && "bg-primary/5 border-primary/20 hover:border-primary/40",
        variant === "accent" && "bg-accent/5 border-accent/20 hover:border-accent/40",
        variant === "default" && "bg-card border-border hover:border-primary/30"
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -2 }}
    >
      {/* Background gradient glow */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        variant === "primary" && "bg-gradient-to-br from-primary/10 to-transparent",
        variant === "accent" && "bg-gradient-to-br from-accent/10 to-transparent",
        variant === "default" && "bg-gradient-to-br from-muted/50 to-transparent"
      )} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={cn(
            "p-3 rounded-lg",
            variant === "primary" && "bg-primary/10",
            variant === "accent" && "bg-accent/10",
            variant === "default" && "bg-secondary"
          )}>
            <Icon className={cn(
              "w-5 h-5",
              variant === "primary" && "text-primary",
              variant === "accent" && "text-accent",
              variant === "default" && "text-muted-foreground"
            )} />
          </div>
          
          <div className={cn(
            "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
            isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
          )}>
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(change)}%</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </div>
    </motion.div>
  );
};
