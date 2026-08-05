"use client";

import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  Zap,
  Clock,
  Eye,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Experienced Experts",
    description: "Our team brings 15+ years of industry expertise and proven track record.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Flexible pricing models that work with your budget and business needs.",
  },
  {
    icon: Zap,
    title: "Personalized Solutions",
    description: "Customized strategies tailored specifically to your unique challenges.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Quick turnaround times and responsive support throughout the project.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    description: "Clear communication and visibility into every step of the engagement.",
  },
  {
    icon: TrendingUp,
    title: "Long-term Support",
    description: "Ongoing guidance and support to ensure sustained success and growth.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-secondary-50/50 dark:bg-secondary-900/30">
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
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
            What Sets Us Apart
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            We're committed to delivering excellence in every consultation we undertake.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="card group hover:shadow-xl h-full">
                  <div className="p-3 rounded-lg bg-accent-100 dark:bg-accent-900 text-accent-600 dark:text-accent-400 w-fit mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-secondary-950 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    {feature.description}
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
