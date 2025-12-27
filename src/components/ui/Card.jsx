import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const Card = ({ children, className, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "bg-slate-800/80 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 shadow-xl",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const CardHeader = ({ children, className }) => (
  <div className={cn("mb-4", className)}>{children}</div>
);

export const CardTitle = ({ children, className }) => (
  <h3 className={cn("text-xl font-bold text-white", className)}>{children}</h3>
);

export const CardContent = ({ children, className }) => (
  <div className={cn("space-y-4", className)}>{children}</div>
);
