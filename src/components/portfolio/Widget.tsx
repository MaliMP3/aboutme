import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface WidgetProps extends HTMLMotionProps<"div"> {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export const Widget = forwardRef<HTMLDivElement, WidgetProps>(
  ({ delay = 0, className = "", children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3 }}
        className={`glass-card overflow-hidden ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
Widget.displayName = "Widget";
