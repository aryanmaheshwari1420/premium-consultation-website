"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Target, Lightbulb, Heart, ArrowRight } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission",
    description: "Empower businesses to achieve their goals through expert consultation and strategic guidance.",
  },
  {
    icon: Lightbulb,
    title: "Vision",
    description: "Become the most trusted partner for businesses seeking transformational growth and innovation.",
  },
  {
    icon: Heart,
    title: "Values",
    description: "Integrity, excellence, and client success drive everything we do every single day.",
  },
];

export function AboutPreview() {
  return (
    <section className="section-padding bg-secondary-50/50 dark:bg-secondary-900/30">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
              Your Partner in{" "}
              <span className="gradient-text">Business Success</span>
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 mb-8 leading-relaxed">
              With over 15 years of industry experience, we've helped hundreds of companies
              navigate complex challenges and achieve remarkable growth. Our team of expert
              consultants brings deep knowledge and proven methodologies to every engagement.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:gap-4 transition-all"
            >
              Learn More About Us
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          {/* Right Values Cards */}
          <div className="space-y-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card group hover:shadow-xl"
                >
                  <div className="flex gap-4">
                    <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                      <Icon size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-secondary-950 dark:text-white mb-2">
                        {value.title}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-400">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
