"use client";

import { motion } from "framer-motion";

interface SkeletonProps {
  variant?: "text" | "circular" | "rectangular";
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

export function Skeleton({
  variant = "text",
  width = "100%",
  height = "20px",
  className = "",
  count = 1,
}: SkeletonProps) {
  const baseClasses = "bg-secondary-200 dark:bg-secondary-700 animate-pulse";

  const variantClasses = {
    text: "rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  };

  const skeletons = Array.from({ length: count });

  return (
    <>
      {skeletons.map((_, index) => (
        <motion.div
          key={index}
          className={`${baseClasses} ${variantClasses[variant]} ${className}`}
          style={{ width, height }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
        />
      ))}
    </>
  );
}

export function CardSkeleton() {
  return (
    <div className="card p-6 space-y-4">
      <Skeleton width="60%" height="24px" />
      <Skeleton count={3} height="16px" />
      <Skeleton width="40%" height="40px" className="mt-4" />
    </div>
  );
}

export function GridSkeleton({ items = 3 }: { items?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: items }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}
