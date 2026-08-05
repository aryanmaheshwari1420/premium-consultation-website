import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog | Consultation Insights",
  description: "Read our latest articles on business strategy, consulting, and industry insights.",
};

const blogPosts = [
  {
    id: 1,
    title: "5 Key Strategies for Business Growth in 2024",
    excerpt:
      "Discover proven strategies that successful companies are using to drive growth and scale their operations.",
    date: "January 15, 2024",
    author: "Sarah Johnson",
    category: "Strategy",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Digital Transformation: A Practical Guide",
    excerpt:
      "Navigate the digital transformation journey with our comprehensive guide for business leaders.",
    date: "January 12, 2024",
    author: "Michael Chen",
    category: "Technology",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "The Future of Remote Work in Consulting",
    excerpt:
      "Explore how remote work is reshaping the consulting industry and what it means for your business.",
    date: "January 10, 2024",
    author: "Emma Davis",
    category: "Trends",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Building High-Performance Teams",
    excerpt:
      "Learn the essential practices for building and maintaining high-performance teams in your organization.",
    date: "January 8, 2024",
    author: "James Wilson",
    category: "Management",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Market Analysis: Industry Trends Q1 2024",
    excerpt:
      "Our comprehensive analysis of market trends and what they mean for your business strategy.",
    date: "January 5, 2024",
    author: "Sarah Johnson",
    category: "Market",
    readTime: "9 min read",
  },
  {
    id: 6,
    title: "Financial Planning for Sustainable Growth",
    excerpt:
      "Develop a financial strategy that ensures long-term sustainability and profitability.",
    date: "January 1, 2024",
    author: "Michael Chen",
    category: "Finance",
    readTime: "6 min read",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-secondary-950 dark:text-white">
            Insights & <span className="gradient-text">Resources</span>
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Stay updated with the latest business trends, consulting insights, and industry news.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-2xl p-8 md:p-12 mb-16">
            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">
              Featured
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {blogPosts[0].title}
            </h2>
            <p className="text-white/90 mb-6 text-lg">
              {blogPosts[0].excerpt}
            </p>
            <div className="flex flex-wrap gap-4 items-center mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{blogPosts[0].date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{blogPosts[0].author}</span>
              </div>
              <span className="text-sm">{blogPosts[0].readTime}</span>
            </div>
            <Link href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:shadow-lg transition-all">
              Read Full Article
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <div key={post.id} className="card group hover:shadow-xl transition-all">
                <div className="h-48 bg-gradient-to-br from-primary-600/10 to-accent-500/10 rounded-lg mb-6 group-hover:scale-105 transition-transform" />

                <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 text-sm font-semibold rounded-full mb-3">
                  {post.category}
                </span>

                <h3 className="text-xl font-bold text-secondary-950 dark:text-white mb-3">
                  {post.title}
                </h3>

                <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-3 text-sm text-secondary-500 dark:text-secondary-500 mb-4">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <Link href="#" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:gap-4 transition-all">
                  Read Article
                  <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/30">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-secondary-950 dark:text-white mb-4">
            Don't Miss Our Latest Insights
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 mb-8">
            Subscribe to our newsletter to get expert insights and industry trends delivered to your inbox.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
