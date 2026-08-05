"use client";

import { motion } from 'framer-motion';

export function Skeleton() {
  return (
    <div className="space-y-3">
      <motion.div
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, yoyo: Infinity }}
        className="h-6 bg-secondary-100 dark:bg-secondary-800 rounded"
      />
      <div className="grid grid-cols-3 gap-4">
        <div className="h-40 bg-secondary-100 dark:bg-secondary-800 rounded" />
        <div className="h-40 bg-secondary-100 dark:bg-secondary-800 rounded" />
        <div className="h-40 bg-secondary-100 dark:bg-secondary-800 rounded" />
      </div>
    </div>
  );
}
