import { BookingForm } from "@/components/forms/booking-form";
import { motion } from "framer-motion";

export const metadata = {
  title: "Book Your Consultation | Premium Consultation Services",
  description: "Schedule your free consultation with our expert consultants. Fast, easy, and available 24/7.",
};

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24 pb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-secondary-950 dark:text-white">
              Book Your <span className="gradient-text">Consultation</span>
            </h1>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 mb-8">
              Schedule a free 30-minute consultation with one of our expert consultants. We'll discuss your challenges, goals, and how we can help.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                    30-Minute Discovery Call
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    Comprehensive discussion of your business needs and goals.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                    Expert Analysis
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    Our team will assess your situation and provide initial insights.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                    No Commitment Required
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    Explore our services with no pressure or obligation.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-secondary-50 dark:bg-secondary-900 rounded-xl">
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                <span className="font-semibold text-secondary-950 dark:text-white">Response Time:</span> We typically respond to booking requests within 2 hours during business hours.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
