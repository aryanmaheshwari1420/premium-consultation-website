"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO",
    company: "Tech Innovations Inc.",
    content: "The consultation services transformed our business strategy. The team provided actionable insights that resulted in 40% growth within the first year.",
    avatar: "👩‍💼",
    rating: 5,
  },
  {
    name: "Michael Chen",
    position: "Founder",
    company: "GrowthLabs",
    content: "Outstanding expertise and professionalism. They understood our startup challenges and provided exactly what we needed to scale efficiently.",
    avatar: "👨‍💼",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    position: "Operations Director",
    company: "Global Solutions Ltd.",
    content: "Transparent, dedicated, and results-driven. The team went above and beyond to ensure our success. Highly recommended!",
    avatar: "👩‍💻",
    rating: 5,
  },
  {
    name: "David Thompson",
    position: "COO",
    company: "Enterprise Corp",
    content: "Professional, knowledgeable, and easy to work with. The strategic guidance has been invaluable for our digital transformation.",
    avatar: "👨‍💻",
    rating: 5,
  },
];

export function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
            What Our Clients Say
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Success stories from businesses we've helped transform.
          </p>
        </motion.div>

        {/* Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="card p-8 md:p-12 text-center"
              >
                {/* Avatar */}
                <div className="text-6xl mb-6 flex justify-center">
                  {testimonials[current].avatar}
                </div>

                {/* Rating */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-accent-500 text-accent-500"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-8 italic leading-relaxed">
                  "{testimonials[current].content}"
                </p>

                {/* Author */}
                <div>
                  <h3 className="text-xl font-bold text-secondary-950 dark:text-white">
                    {testimonials[current].name}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400 mb-1">
                    {testimonials[current].position}
                  </p>
                  <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold">
                    {testimonials[current].company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prev}
                className="p-3 rounded-lg bg-secondary-200 dark:bg-secondary-700 text-secondary-950 dark:text-white hover:bg-primary-600 hover:text-white transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrent(index);
                      setIsAutoPlay(false);
                    }}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === current
                        ? "bg-primary-600 w-8"
                        : "bg-secondary-300 dark:bg-secondary-600 hover:bg-secondary-400"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-lg bg-secondary-200 dark:bg-secondary-700 text-secondary-950 dark:text-white hover:bg-primary-600 hover:text-white transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
