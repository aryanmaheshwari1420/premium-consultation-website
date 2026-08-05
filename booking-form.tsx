"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";

type BookingFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
};

const services = [
  "Business Consultation",
  "IT Consultation",
  "Marketing Strategy",
  "Legal Consultation",
  "Financial Planning",
  "Startup Advisory",
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>();

  const onSubmit = async (data: BookingFormData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
      toast.success("Consultation booked successfully!");
      reset();

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="card p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-16 h-16 rounded-full bg-accent-100 dark:bg-accent-900 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="text-accent-500" size={40} />
        </motion.div>
        <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-2">
          Consultation Booked!
        </h2>
        <p className="text-secondary-600 dark:text-secondary-400 mb-4">
          Check your email for confirmation and meeting details.
        </p>
        <p className="text-sm text-secondary-500 dark:text-secondary-500">
          We'll see you soon! 🎉
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-8">
      <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-6">
        Schedule Your Call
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
          placeholder="John Doe"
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
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Phone Number *
        </label>
        <input
          type="tel"
          {...register("phone", { required: "Phone number is required" })}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          placeholder="+1 (234) 567-890"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
        )}
      </div>

      {/* Company */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Company Name
        </label>
        <input
          type="text"
          {...register("company")}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          placeholder="Your Company"
        />
      </div>

      {/* Service */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Service *
        </label>
        <select
          {...register("service", { required: "Please select a service" })}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
        >
          <option value="">Select a service...</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Preferred Date */}
        <div>
          <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
            Preferred Date *
          </label>
          <input
            type="date"
            {...register("preferredDate", { required: "Date is required" })}
            className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          />
          {errors.preferredDate && (
            <p className="text-red-500 text-sm mt-1">{errors.preferredDate.message}</p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
            Preferred Time *
          </label>
          <select
            {...register("preferredTime", { required: "Time is required" })}
            className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
          >
            <option value="">Select time...</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="text-red-500 text-sm mt-1">{errors.preferredTime.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-secondary-950 dark:text-white mb-2">
          Message
        </label>
        <textarea
          {...register("message")}
          className="w-full px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
          rows={4}
          placeholder="Tell us about your challenges and goals..."
        />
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
            Booking...
          </>
        ) : (
          <>
            Book Consultation
            <ArrowRight size={20} />
          </>
        )}
      </button>

      <p className="text-xs text-secondary-500 dark:text-secondary-500 text-center mt-4">
        We respect your privacy. Your information will never be shared.
      </p>
    </form>
  );
}
