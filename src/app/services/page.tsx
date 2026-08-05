// Server component: don't import client-only libraries like framer-motion here
import Link from "next/link";
import {
  Briefcase,
  Code,
  TrendingUp,
  Gavel,
  PieChart,
  Rocket,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata = {
  title: "Our Services | Premium Consultation",
  description: "Comprehensive consultation services across business, IT, marketing, legal, finance, and startup sectors.",
};

const servicesDetail = [
  {
    icon: Briefcase,
    title: "Business Consultation",
    description: "Strategic guidance for growth and market expansion",
    benefits: [
      "Strategic planning and execution",
      "Organizational development",
      "Market analysis and positioning",
      "Operations optimization",
      "Leadership coaching",
    ],
  },
  {
    icon: Code,
    title: "IT Consultation",
    description: "Technology solutions and digital transformation",
    benefits: [
      "Digital transformation strategies",
      "Technology stack evaluation",
      "Infrastructure optimization",
      "Cybersecurity assessments",
      "Cloud migration planning",
    ],
  },
  {
    icon: TrendingUp,
    title: "Marketing Strategy",
    description: "Comprehensive marketing and brand solutions",
    benefits: [
      "Market research and analysis",
      "Brand positioning",
      "Customer acquisition strategy",
      "Digital marketing planning",
      "Campaign optimization",
    ],
  },
  {
    icon: Gavel,
    title: "Legal Consultation",
    description: "Legal compliance and regulatory guidance",
    benefits: [
      "Contract review and drafting",
      "Regulatory compliance",
      "Risk management",
      "Business structure optimization",
      "Dispute resolution strategy",
    ],
  },
  {
    icon: PieChart,
    title: "Financial Planning",
    description: "Investment and financial management solutions",
    benefits: [
      "Financial forecasting",
      "Investment strategy",
      "Cash flow optimization",
      "Tax planning",
      "Wealth management",
    ],
  },
  {
    icon: Rocket,
    title: "Startup Advisory",
    description: "End-to-end support for new ventures",
    benefits: [
      "Business model development",
      "Go-to-market strategy",
      "Funding guidance",
      "Team building",
      "Scaling strategies",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-secondary-950 dark:text-white">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Comprehensive consultation services across six major business domains.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-20">
            {servicesDetail.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {isEven ? (
                    <>
                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <div className="p-4 rounded-lg bg-primary-100 dark:bg-primary-900">
                            <Icon className="text-primary-600 dark:text-primary-400" size={40} />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold text-secondary-950 dark:text-white">
                              {service.title}
                            </h2>
                            <p className="text-secondary-600 dark:text-secondary-400">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3 mb-8">
                          {service.benefits.map((benefit, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <CheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={24} />
                              <span className="text-secondary-700 dark:text-secondary-300">
                                {benefit}
                              </span>
                            </div>
                          ))}
                        </div>

                        <Link href="/booking" className="btn-primary group">
                          Get Started
                          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>

                      <div className="hidden lg:block aspect-video bg-gradient-to-br from-primary-600/10 to-accent-500/10 rounded-2xl border border-primary-200 dark:border-primary-900" />
                    </>
                  ) : (
                    <>
                      <div className="hidden lg:block aspect-video bg-gradient-to-br from-primary-600/10 to-accent-500/10 rounded-2xl border border-primary-200 dark:border-primary-900" />

                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <div className="p-4 rounded-lg bg-primary-100 dark:bg-primary-900">
                            <Icon className="text-primary-600 dark:text-primary-400" size={40} />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold text-secondary-950 dark:text-white">
                              {service.title}
                            </h2>
                            <p className="text-secondary-600 dark:text-secondary-400">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3 mb-8">
                          {service.benefits.map((benefit, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <CheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={24} />
                              <span className="text-secondary-700 dark:text-secondary-300">
                                {benefit}
                              </span>
                            </div>
                          ))}
                        </div>

                        <Link href="/booking" className="btn-primary group">
                          Get Started
                          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule your free consultation today and discover which service is perfect for your business.
          </p>
          <Link href="/booking" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-lg hover:shadow-xl transition-all">
            Schedule Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
