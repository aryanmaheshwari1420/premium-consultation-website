"use client";

import { motion } from "framer-motion";
import { Phone, Clipboard, Lightbulb, Cog, Handshake } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Discovery Call",
    description: "We start with a comprehensive discussion to understand your needs and goals.",
  },
  {
    icon: Clipboard,
    title: "Requirement Analysis",
    description: "In-depth analysis of your business challenges and current situation.",
  },
  {
    icon: Lightbulb,
    title: "Strategy Planning",
    description: "Development of customized strategies and actionable roadmaps.",
  },
  {
    icon: Cog,
    title: "Execution",
    description: "Implementation of strategies with regular monitoring and adjustments.",
  },
  {
    icon: Handshake,
    title: "Ongoing Support",
    description: "Continuous support and guidance to ensure sustained success.",
  },
];

export function ProcessTimeline() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide mb-4">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
            Five-Step Consultation Process
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            A proven methodology designed to deliver results at every stage.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {/* Connection line - only visible on md+ */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <div className="text-center">
                  {/* Circle with number */}
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full opacity-10" />
                      <div className="relative bg-white dark:bg-secondary-900 w-20 h-20 rounded-full flex items-center justify-center border-2 border-primary-600 dark:border-primary-400 shadow-lg group hover:shadow-xl transition-shadow">
                        <Icon size={32} className="text-primary-600 dark:text-primary-400" />
                      </div>
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-secondary-950 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Timeline Alternative */}
        <div className="md:hidden mt-12 space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white font-bold text-lg">
                    {index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-12 bg-gradient-to-b from-primary-600 to-accent-500 mt-2" />
                  )}
                </div>
                <div className="pt-2 pb-8">
                  <h3 className="text-lg font-bold text-secondary-950 dark:text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
