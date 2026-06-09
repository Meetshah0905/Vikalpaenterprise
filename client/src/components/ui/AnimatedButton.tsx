import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface AnimatedButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

export default function AnimatedButton({
  children,
  className = "",
  onClick,
  href,
  variant = "default",
  size = "default",
}: AnimatedButtonProps) {
  return (
    <Button
      onClick={onClick}
      className={`${className} transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg active:scale-[0.97]`}
      variant={variant}
      size={size}
      asChild={!!href}
    >
      {children}
    </Button>
  );
} 