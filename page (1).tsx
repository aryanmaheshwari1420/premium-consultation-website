import Link from "next/link";
import { Target, Lightbulb, Heart, Award, Users, TrendingUp } from "lucide-react";

export const metadata = {
  title: "About Us | Premium Consultation",
  description: "Learn about our company story, mission, vision, and the team behind our success.",
};

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Founder & CEO",
    avatar: "👩‍💼",
  },
  {
    name: "Michael Chen",
    role: "Chief Strategy Officer",
    avatar: "👨‍💼",
  },
  {
    name: "Emma Davis",
    role: "Head of Operations",
    avatar: "👩‍💻",
  },
  {
    name: "James Wilson",
    role: "Director of Client Success",
    avatar: "👨‍💻",
  },
];

const achievements = [
  {
    icon: Users,
    number: "500+",
    label: "Projects Completed",
  },
  {
    icon: TrendingUp,
    number: "98%",
    label: "Client Satisfaction",
  },
  {
    icon: Award,
    number: "50+",
    label: "Expert Consultants",
  },
  {
    icon: Heart,
    number: "15+",
    label: "Years Experience",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-secondary-950 dark:text-white">
            About <span className="gradient-text">Consultation</span>
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Building trust, delivering results, transforming businesses.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl font-bold text-secondary-950 dark:text-white mb-8">
            Our Story
          </h2>
          <div className="space-y-6 text-lg text-secondary-700 dark:text-secondary-300 leading-relaxed">
            <p>
              Founded in 2008, our company started with a simple mission: to help businesses
              succeed through expert consultation and strategic guidance. What began as a small
              team of passionate consultants has grown into a trusted partner for hundreds of
              companies across various industries.
            </p>
            <p>
              Over the past 15 years, we've witnessed the evolution of business landscapes,
              technological advancements, and market dynamics. Our experience across multiple
              sectors has given us unique insights and proven methodologies that we apply to
              every engagement.
            </p>
            <p>
              Today, we're proud to serve clients ranging from startups to Fortune 500 companies,
              helping them navigate challenges, capitalize on opportunities, and achieve sustainable
              growth. Our commitment to excellence, integrity, and client success remains as strong
              as it was on day one.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Mission */}
            <div className="card">
              <div className="p-4 rounded-lg bg-primary-100 dark:bg-primary-900 w-fit mb-4">
                <Target className="text-primary-600 dark:text-primary-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
                Mission
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                Empower businesses to achieve their goals through expert consultation,
                strategic guidance, and innovative solutions that drive real, measurable growth.
              </p>
            </div>

            {/* Vision */}
            <div className="card">
              <div className="p-4 rounded-lg bg-accent-100 dark:bg-accent-900 w-fit mb-4">
                <Lightbulb className="text-accent-600 dark:text-accent-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
                Vision
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                To be the most trusted and innovative consulting partner for businesses
                seeking transformational growth and competitive advantage in their industries.
              </p>
            </div>

            {/* Values */}
            <div className="card">
              <div className="p-4 rounded-lg bg-primary-100 dark:bg-primary-900 w-fit mb-4">
                <Heart className="text-primary-600 dark:text-primary-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
                Values
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                Integrity, excellence, innovation, and client success guide every decision
                we make and every relationship we build with our partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center text-secondary-950 dark:text-white mb-12">
            Our Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="card text-center">
                  <div className="p-4 rounded-lg bg-primary-100 dark:bg-primary-900 w-fit mx-auto mb-4">
                    <Icon className="text-primary-600 dark:text-primary-400" size={32} />
                  </div>
                  <div className="text-4xl font-bold gradient-text mb-2">
                    {achievement.number}
                  </div>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    {achievement.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center text-secondary-950 dark:text-white mb-4">
            Meet Our Leadership
          </h2>
          <p className="text-center text-secondary-600 dark:text-secondary-400 mb-12 max-w-2xl mx-auto">
            Our leadership team brings decades of combined experience across multiple industries.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-xl font-bold text-secondary-950 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center text-secondary-950 dark:text-white mb-12">
            Certifications & Partnerships
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["ISO 9001", "SOC 2 Type II", "GDPR Compliant", "Industry Partner"].map(
              (cert, index) => (
                <div key={index} className="card text-center py-8">
                  <p className="font-semibold text-secondary-950 dark:text-white">{cert}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule a free consultation and discover how we can help your business succeed.
          </p>
          <Link href="/booking" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-lg hover:shadow-xl transition-all">
            Book Your Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
