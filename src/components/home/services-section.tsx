"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Briefcase,
  Code,
  TrendingUp,
  Gavel,
  PieChart,
  Rocket,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Business Consultation",
    description: "Strategic guidance for organizational growth, operations, and market expansion.",
  },
  {
    icon: Code,
    title: "IT Consultation",
    description: "Technology solutions, digital transformation, and infrastructure optimization.",
  },
  {
    icon: TrendingUp,
    title: "Marketing Strategy",
    description: "Comprehensive marketing plans, brand positioning, and customer acquisition.",
  },
  {
    icon: Gavel,
    title: "Legal Consultation",
    description: "Legal compliance, contract review, and regulatory guidance for businesses.",
  },
  {
    icon: PieChart,
    title: "Financial Planning",
    description: "Investment strategies, financial forecasting, and wealth management planning.",
  },
  {
    icon: Rocket,
    title: "Startup Advisory",
    description: "End-to-end support for startups from ideation to market launch and scaling.",
  },
];

export function ServicesSection() {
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
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
            Comprehensive Solutions for Your Business
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            From strategy to execution, we provide expert consultation across all major business domains.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card flex flex-col h-full group-hover:shadow-xl">
                  {/* Icon */}
                  <div className="p-4 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 w-fit mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={32} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-secondary-950 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400 mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Link */}
                  <Link
                    href={`/services#${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:gap-4 transition-all"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
