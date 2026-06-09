import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedImageProps {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  animationType?: "zoom" | "float" | "reveal" | "none";
}

export default function AnimatedImage({
  src,
  alt,
  className = "",
  children,
  animationType = "reveal"
}: AnimatedImageProps) {
  // Different animation variants
  const animations = {
    zoom: {
      initial: { scale: 0.95, opacity: 0 },
      animate: { 
        scale: 1, 
        opacity: 1,
        transition: { duration: 0.5, ease: "easeOut" }
      },
      hover: { 
        scale: 1.03,
        transition: { duration: 0.3 }
      },
    },
    float: {
      initial: { y: 10, opacity: 0 },
      animate: { 
        y: 0, 
        opacity: 1,
        transition: { duration: 0.5, ease: "easeOut" }
      },
      hover: { 
        y: -7,
        transition: { 
          duration: 1.5, 
          repeat: Infinity, 
          repeatType: "reverse" 
        }
      },
    },
    reveal: {
      initial: { opacity: 0 },
      animate: { 
        opacity: 1,
        transition: { duration: 0.7, ease: "easeOut" }
      },
      hover: { 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.3 }
      },
    },
    none: {
      initial: { opacity: 1 },
      animate: { opacity: 1 },
      hover: {},
    },
  };

  const selectedAnimation = animations[animationType];

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      variants={selectedAnimation}
      viewport={{ once: true, amount: 0.3 }}
      className={`overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-auto transition-all duration-500"
      />
      {children}
    </motion.div>
  );
} 