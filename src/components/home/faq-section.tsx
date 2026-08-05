"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "What consultation services do you offer?",
    answer: "We provide comprehensive consultation across six main areas: Business Consultation, IT Consultation, Marketing Strategy, Legal Consultation, Financial Planning, and Startup Advisory. Each service is tailored to your specific needs.",
  },
  {
    question: "How long does a typical consultation project take?",
    answer: "Project duration varies based on scope and complexity. Most projects take between 4-12 weeks from discovery call to delivery. We'll provide a specific timeline during your initial consultation.",
  },
  {
    question: "What is your pricing model?",
    answer: "We offer flexible pricing options including hourly rates, project-based fees, and retainer packages. We'll work with you to create a pricing structure that fits your budget and needs.",
  },
  {
    question: "Can you work with startups?",
    answer: "Absolutely! Our Startup Advisory service is specifically designed for early-stage companies. We provide end-to-end support from ideation through market launch and scaling.",
  },
  {
    question: "Do you provide ongoing support after the project?",
    answer: "Yes! We offer long-term support options to ensure sustained success. Many of our clients engage us on a retainer basis for continuous guidance and strategic support.",
  },
  {
    question: "How do you ensure confidentiality?",
    answer: "Confidentiality is paramount. All our consultants sign strict NDAs, and we implement industry-standard security practices. Your business information is always protected.",
  },
  {
    question: "What is your typical response time?",
    answer: "We pride ourselves on fast response times. Most inquiries receive a response within 24 hours, and we aim to schedule initial consultations within 48 hours.",
  },
  {
    question: "Can you work with remote teams?",
    answer: "Yes, we work with remote teams seamlessly. We use modern collaboration tools and can conduct all meetings and consultations virtually.",
  },
  {
    question: "Do you offer customized solutions?",
    answer: "Absolutely. Every business is unique, and so is every consultation. We develop customized strategies tailored specifically to your challenges and goals.",
  },
  {
    question: "How do I get started?",
    answer: "Simply book a free consultation call through our website. During this call, we'll discuss your needs, answer questions, and outline next steps.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding" id="faq">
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
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Find answers to common questions about our services and process.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full group"
              >
                <div className="card p-6 text-left hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-secondary-950 dark:text-white group-hover:text-primary-600 transition-colors">
                      {item.question}
                    </h3>
                    <ChevronDown
                      size={24}
                      className={`text-primary-600 flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {/* Answer */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: openIndex === index ? "auto" : 0,
                      opacity: openIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-secondary-600 dark:text-secondary-400 mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-800">
                      {item.answer}
                    </p>
                  </motion.div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
