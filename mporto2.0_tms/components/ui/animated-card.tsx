"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AnimatedCardProps extends Omit<HTMLMotionProps<"div">, "initial" | "animate" | "transition"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  initial?: any;
  animate?: any;
  transition?: any;
}

export function AnimatedCard({
  children,
  className,
  delay = 0,
  hover = true,
  initial = { opacity: 0, y: 20 },
  animate = { opacity: 1, y: 0 },
  transition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
    delay
  },
  ...props
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={initial}
      animate={animate}
      transition={transition}
      whileHover={hover ? {
        scale: 1.02,
        transition: { duration: 0.2 }
      } : undefined}
      className={cn("", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Convenience component that wraps Card with animation
interface AnimatedCardWrapperProps extends AnimatedCardProps {
  title?: string;
  headerClassName?: string;
  contentClassName?: string;
}

export function AnimatedCardWrapper({
  title,
  children,
  headerClassName,
  contentClassName,
  ...cardProps
}: AnimatedCardWrapperProps) {
  return (
    <AnimatedCard {...cardProps}>
      <Card className={cardProps.className}>
        {title && (
          <CardHeader className={headerClassName}>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
        )}
        <CardContent className={contentClassName}>
          {children}
        </CardContent>
      </Card>
    </AnimatedCard>
  );
}
