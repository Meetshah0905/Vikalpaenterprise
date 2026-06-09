import React from "react";
import { motion } from "framer-motion";

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverEffect?: "lift" | "grow" | "highlight" | "none";
}

export default function AnimatedCard({
  children,
  className = "",
  delay = 0,
  hoverEffect = "lift"
}: AnimatedCardProps) {
  // Initial animation when card comes into view
  const initialAnimation = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        delay,
        ease: "easeOut"
      }
    }
  };

  // Different hover effects - now applied only when explicitly needed, not on the entire card
  const getHoverAnimation = () => {
    switch (hoverEffect) {
      case "lift":
        return { 
          y: -10, 
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          transition: { duration: 0.2 }
        };
      case "grow":
        return { 
          scale: 1.03,
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          transition: { duration: 0.2 }
        };
      case "highlight":
        return { 
          boxShadow: "0 0 0 2px #e7d9c2, 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          transition: { duration: 0.2 }
        };
      default:
        return {};
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={initialAnimation}
      className={`transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
} 