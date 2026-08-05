import Link from "next/link";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = {
  title: "Contact Us | Premium Consultation",
  description: "Get in touch with our team. We're available 24/7 to help you.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-secondary-950 dark:text-white">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Have a question? We'd love to hear from you. Send us a message and we'll respond as quickly as possible.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-secondary-950 dark:text-white mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:hello@consultation.com"
                      className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 transition-colors"
                    >
                      hello@consultation.com
                    </a>
                    <p className="text-sm text-secondary-500 mt-1">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:+1234567890"
                      className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 transition-colors"
                    >
                      +1 (234) 567-890
                    </a>
                    <p className="text-sm text-secondary-500 mt-1">
                      Available Monday to Friday, 9 AM - 6 PM EST
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                      Office Address
                    </h3>
                    <p className="text-secondary-600 dark:text-secondary-400">
                      123 Business Avenue
                      <br />
                      San Francisco, CA 94105
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                      Business Hours
                    </h3>
                    <p className="text-secondary-600 dark:text-secondary-400">
                      Monday - Friday: 9:00 AM - 6:00 PM EST
                      <br />
                      Saturday: 10:00 AM - 4:00 PM EST
                      <br />
                      Sunday: By appointment only
                    </p>
                  </div>
                </div>

                {/* Chat */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 h-fit">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-950 dark:text-white mb-1">
                      Live Chat
                    </h3>
                    <p className="text-secondary-600 dark:text-secondary-400">
                      Chat with our support team
                      <br />
                      Available during business hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-12 p-6 bg-secondary-50 dark:bg-secondary-900 rounded-xl">
                <h3 className="font-semibold text-secondary-950 dark:text-white mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {["Facebook", "Twitter", "LinkedIn", "Instagram"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
                    >
                      {social[0]}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-secondary-200 dark:bg-secondary-800 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-secondary-400 mx-auto mb-4" />
            <p className="text-secondary-600 dark:text-secondary-400">
              Google Maps integration would go here
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
