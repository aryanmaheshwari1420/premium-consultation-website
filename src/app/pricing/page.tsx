import Link from "next/link";
import { Check } from "lucide-react";

export const metadata = {
  title: "Pricing | Premium Consultation",
  description: "Flexible pricing plans for every business size. Starter, Professional, and Enterprise packages.",
};

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for small businesses",
    price: "$2,999",
    period: "per consultation",
    features: [
      "Single consultation session",
      "Up to 2 hours",
      "1 Expert consultant",
      "Basic analysis",
      "Email support",
      "30-day follow-up",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    description: "For growing companies",
    price: "$9,999",
    period: "per quarter",
    features: [
      "Monthly consultation sessions",
      "Up to 10 hours/month",
      "Dedicated consultant",
      "Deep analysis & strategy",
      "Priority support",
      "Quarterly reports",
      "Strategy implementation",
      "Team training included",
    ],
    cta: "Choose Plan",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations",
    price: "Custom",
    period: "per your needs",
    features: [
      "Unlimited consultations",
      "Dedicated team access",
      "Custom solutions",
      "Full implementation support",
      "24/7 premium support",
      "Monthly strategy reviews",
      "Executive coaching",
      "Onsite visits available",
    ],
    cta: "Contact Sales",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-secondary-950 dark:text-white">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Choose the perfect plan for your business. All plans include free consultation.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`card group hover:shadow-2xl transition-all duration-300 ${
                  plan.highlighted
                    ? "md:scale-105 ring-2 ring-primary-600 dark:ring-primary-400"
                    : ""
                }`}
              >
                {/* Badge */}
                {plan.highlighted && (
                  <div className="mb-6">
                    <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold text-secondary-950 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                    {plan.price}
                  </span>
                  <span className="text-secondary-600 dark:text-secondary-400">
                    {" "}
                    {plan.period}
                  </span>
                </div>

                {/* CTA Button */}
                <Link
                  href="/booking"
                  className={`w-full block text-center mb-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                    plan.highlighted
                      ? "btn-primary"
                      : "bg-secondary-100 dark:bg-secondary-800 text-secondary-950 dark:text-white hover:bg-secondary-200"
                  }`}
                >
                  {plan.cta}
                </Link>

                {/* Features */}
                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="text-accent-500 flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-secondary-700 dark:text-secondary-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-secondary-950 dark:text-white">
            Pricing FAQs
          </h2>

          <div className="space-y-6">
            <div className="card">
              <h3 className="font-semibold text-secondary-950 dark:text-white mb-2">
                Can I customize a plan?
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                Absolutely! All our plans can be customized based on your specific needs.
                Contact our sales team for a tailored quote.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-secondary-950 dark:text-white mb-2">
                Do you offer money-back guarantee?
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                Yes! If you're not satisfied with your consultation within 30 days,
                we'll provide a full refund. No questions asked.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-secondary-950 dark:text-white mb-2">
                What's included in the free consultation?
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                Your free consultation includes initial assessment, goal discussion,
                and recommendations for the best solution for your business.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-secondary-950 dark:text-white mb-2">
                Is there a setup fee?
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                No setup fees! You only pay for the consultation service itself.
                Transparent pricing, no hidden costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">Not sure which plan is right?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule a free consultation with our team to discuss your needs and find the perfect solution.
          </p>
          <Link href="/booking" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-lg hover:shadow-xl transition-all">
            Get Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
