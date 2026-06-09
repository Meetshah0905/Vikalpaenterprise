import { motion, Variant } from "framer-motion";
import { ReactNode } from "react";

type AnimationVariant = 
  | "fadeIn" 
  | "fadeInUp" 
  | "fadeInDown" 
  | "fadeInLeft" 
  | "fadeInRight" 
  | "scaleIn" 
  | "flipIn"
  | "pulse"
  | "bounce";

interface AnimatedElementProps {
  children: ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
  viewport?: { once?: boolean; amount?: number };
}

export default function AnimatedElement({
  children,
  variant = "fadeIn",
  delay = 0,
  duration = 0.5,
  className = "",
  viewport = { once: true, amount: 0.3 },
}: AnimatedElementProps) {
  const variants = {
    hidden: {} as Variant,
    visible: {} as Variant,
  };

  // Base transition settings
  const transition = {
    duration,
    delay,
    ease: [0.25, 0.1, 0.25, 1.0], // Customize easing function
  };

  // Configure animation variants
  switch (variant) {
    case "fadeIn":
      variants.hidden = { opacity: 0 };
      variants.visible = { opacity: 1 };
      break;
      
    case "fadeInUp":
      variants.hidden = { opacity: 0, y: 30 };
      variants.visible = { opacity: 1, y: 0 };
      break;
      
    case "fadeInDown":
      variants.hidden = { opacity: 0, y: -30 };
      variants.visible = { opacity: 1, y: 0 };
      break;
      
    case "fadeInLeft":
      variants.hidden = { opacity: 0, x: -30 };
      variants.visible = { opacity: 1, x: 0 };
      break;
      
    case "fadeInRight":
      variants.hidden = { opacity: 0, x: 30 };
      variants.visible = { opacity: 1, x: 0 };
      break;
      
    case "scaleIn":
      variants.hidden = { opacity: 0, scale: 0.8 };
      variants.visible = { opacity: 1, scale: 1 };
      break;
      
    case "flipIn":
      variants.hidden = { opacity: 0, rotateX: 90 };
      variants.visible = { opacity: 1, rotateX: 0 };
      break;
      
    case "pulse":
      variants.hidden = { scale: 1 };
      variants.visible = { 
        scale: [1, 1.05, 1],
        transition: {
          duration: 1.5,
          repeat: Infinity,
          repeatType: "loop"
        }
      };
      break;
      
    case "bounce":
      variants.hidden = { y: 0 };
      variants.visible = { 
        y: [0, -10, 0],
        transition: {
          duration: 0.7,
          repeat: Infinity,
          repeatType: "loop"
        }
      };
      break;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
} 