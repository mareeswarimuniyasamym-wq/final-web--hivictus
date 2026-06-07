import { motion } from "motion/react";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    title: "Future of AI in Commerce",
    category: "Artificial Intelligence",
    date: "May 28, 2026",
    img: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=600&h=300&fit=crop&auto=format",
    catColor: "#2563EB",
    catBg: "#EFF6FF",
    excerpt: "Explore how AI is reshaping commerce with personalized experiences and predictive supply chains.",
  },
  {
    title: "Digital Transformation Strategies",
    category: "Strategy",
    date: "May 20, 2026",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=300&fit=crop&auto=format",
    catColor: "#8B5CF6",
    catBg: "#F5F3FF",
    excerpt: "A practical guide to modernizing legacy systems without disrupting day-to-day operations.",
  },
  {
    title: "Business Growth Through Technology",
    category: "Growth",
    date: "May 12, 2026",
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&h=300&fit=crop&auto=format",
    catColor: "#10B981",
    catBg: "#ECFDF5",
    excerpt: "How companies are leveraging SaaS platforms to scale faster and more efficiently than ever.",
  },
  {
    title: "Automation Best Practices",
    category: "Automation",
    date: "May 5, 2026",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=300&fit=crop&auto=format",
    catColor: "#F59E0B",
    catBg: "#FFFBEB",
    excerpt: "Best practices for designing scalable automated workflows that save time and reduce errors.",
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="py-24 px-6" style={{ background: "#ffffff" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#EFF6FF", color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
              Blog
            </div>
            <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A", lineHeight: 1.2 }}>
              Latest{" "}
              <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Insights
              </span>
            </h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-sm font-semibold transition-colors hover:gap-3" style={{ color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
            View all articles <ArrowRight size={16} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              style={{ background: "#fff", borderColor: "#E2E8F0" }}
            >
              <div className="overflow-hidden" style={{ height: "180px", background: "#F1F5F9" }}>
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: post.catBg, color: post.catColor, fontFamily: "'Inter', sans-serif" }}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-400" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <Calendar size={11} />
                    {post.date}
                  </div>
                </div>
                <h4 className="mb-2 leading-snug" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#0F172A" }}>{post.title}</h4>
                <p className="mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#64748B", lineHeight: 1.6 }}>{post.excerpt}</p>
                <div className="flex items-center gap-1.5 text-xs font-semibold transition-all group-hover:gap-2.5" style={{ color: post.catColor, fontFamily: "'Inter', sans-serif" }}>
                  Read More <ArrowRight size={13} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
