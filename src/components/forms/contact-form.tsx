"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSubmitted(true);
      toast.success("Message sent! We'll get back to you soon.");
      reset();

      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-8">
      <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-6">
        Send us a Message
      </h2>

      {/* Name */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Full Name *
        </label>
        <input
          type="text"
          {...register("name", { required: "Name is required" })}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          placeholder="Your Name"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Email Address *
        </label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          placeholder="your@email.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Subject */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Subject *
        </label>
        <input
          type="text"
          {...register("subject", { required: "Subject is required" })}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          placeholder="What is this about?"
        />
        {errors.subject && (
          <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Message *
        </label>
        <textarea
          {...register("message", { required: "Message is required" })}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
          rows={5}
          placeholder="Tell us more..."
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary py-4 font-semibold flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <span className="loading-spinner">⏳</span>
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send size={20} />
          </>
        )}
      </button>

      <p className="text-xs text-secondary-500 dark:text-secondary-500 text-center mt-4">
        We respect your privacy and will never share your information.
      </p>
    </form>
  );
}
