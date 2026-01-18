import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const orders = [
  { id: "#ORD-7892", customer: "Emma Wilson", product: "Premium Headphones", amount: "$299.00", status: "completed", date: "2 min ago" },
  { id: "#ORD-7891", customer: "James Chen", product: "Wireless Keyboard", amount: "$149.00", status: "processing", date: "15 min ago" },
  { id: "#ORD-7890", customer: "Sarah Miller", product: "Smart Watch Pro", amount: "$449.00", status: "completed", date: "1 hour ago" },
  { id: "#ORD-7889", customer: "Michael Brown", product: "Laptop Stand", amount: "$79.00", status: "pending", date: "2 hours ago" },
  { id: "#ORD-7888", customer: "Lisa Anderson", product: "USB-C Hub", amount: "$89.00", status: "completed", date: "3 hours ago" },
];

const statusStyles = {
  completed: "bg-success/10 text-success border-success/20",
  processing: "bg-warning/10 text-warning border-warning/20",
  pending: "bg-muted text-muted-foreground border-border",
};

export const RecentOrders = () => {
  return (
    <motion.div
      className="bg-card border border-border rounded-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Recent Orders</h3>
          <p className="text-sm text-muted-foreground">Latest customer transactions</p>
        </div>
        <button className="text-sm text-primary hover:text-primary/80 font-medium transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">
                  {order.customer.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{order.customer}</p>
                <p className="text-sm text-muted-foreground">{order.product}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-foreground">{order.amount}</p>
                <p className="text-xs text-muted-foreground">{order.date}</p>
              </div>
              <Badge 
                variant="outline" 
                className={cn("capitalize", statusStyles[order.status as keyof typeof statusStyles])}
              >
                {order.status}
              </Badge>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
