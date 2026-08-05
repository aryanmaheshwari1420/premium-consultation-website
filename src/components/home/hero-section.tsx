"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const trustBadges = [
  { icon: "⭐", text: "500+ Projects Completed" },
  { icon: "👥", text: "98% Client Satisfaction" },
  { icon: "🏆", text: "Award-Winning Team" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-600/10 rounded-full blur-3xl dark:bg-primary-500/5" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl dark:bg-accent-500/5" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary-50 dark:bg-primary-950 rounded-full"
            >
              <span className="text-2xl">✨</span>
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                Premium Consultation Services
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-secondary-950 dark:text-white"
            >
              Transform Your Business with{" "}
              <span className="gradient-text">Expert Guidance</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-secondary-600 dark:text-secondary-300 mb-8 max-w-xl leading-relaxed"
            >
              Access top-tier consultation from industry experts. Whether you need business strategy,
              IT solutions, or financial planning, we deliver results that drive real growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link href="/booking" className="btn-primary group">
                Book Consultation
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link href="/services" className="btn-outline">
                Explore Services
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-3"
            >
              <p className="text-sm font-semibold text-secondary-600 dark:text-secondary-400 uppercase tracking-wide">
                Why Choose Us
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {trustBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-800/50"
                  >
                    <span className="text-3xl">{badge.icon}</span>
                    <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                      {badge.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Animated gradient orb */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-br from-primary-600 to-accent-500 rounded-3xl opacity-20 blur-2xl"
              />

              {/* Card elements */}
              <div className="relative space-y-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="glass p-6 rounded-2xl"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="text-accent-500" size={24} />
                    <span className="font-semibold text-secondary-950 dark:text-white">Business Strategy</span>
                  </div>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    Comprehensive analysis and strategic planning for sustainable growth.
                  </p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="glass p-6 rounded-2xl ml-8"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="text-accent-500" size={24} />
                    <span className="font-semibold text-secondary-950 dark:text-white">Expert Support</span>
                  </div>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    Dedicated professionals available 24/7 to guide your journey.
                  </p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                  className="glass p-6 rounded-2xl"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="text-accent-500" size={24} />
                    <span className="font-semibold text-secondary-950 dark:text-white">Proven Results</span>
                  </div>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    Track record of delivering measurable business outcomes.
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { label: "Projects", value: "500+" },
            { label: "Happy Clients", value: "98%" },
            { label: "Team Experts", value: "50+" },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass rounded-xl p-6 text-center"
            >
              <div className="text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-secondary-600 dark:text-secondary-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
