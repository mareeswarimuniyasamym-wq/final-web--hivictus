import { motion } from "motion/react";
import { Lightbulb, TrendingUp, Heart } from "lucide-react";

const cards = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "Leveraging modern technologies to solve real business challenges.",
    color: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    desc: "Helping organizations scale through smart digital solutions.",
    color: "#8B5CF6",
    bg: "#F5F3FF",
  },
  {
    icon: Heart,
    title: "Customer Success",
    desc: "Focused on delivering measurable value and long-term partnerships.",
    color: "#10B981",
    bg: "#ECFDF5",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6" style={{ background: "#ffffff" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#EFF6FF", color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
              About Us
            </div>
            <h2 className="mb-5" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A", lineHeight: 1.2 }}>
              Building the Future of{" "}
              <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Digital Commerce
              </span>
            </h2>
            <p className="mb-8 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", color: "#475569" }}>
              At HIVICTUS, we empower businesses with innovative technology solutions that streamline operations, connect stakeholders, and drive sustainable growth. We combine deep industry expertise with cutting-edge AI to create platforms that truly make a difference.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="font-bold" style={{ fontSize: "2rem", color: "#2563EB", fontFamily: "'Manrope', sans-serif" }}>100+</div>
                <div className="text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>Businesses</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="text-center">
                <div className="font-bold" style={{ fontSize: "2rem", color: "#8B5CF6", fontFamily: "'Manrope', sans-serif" }}>50+</div>
                <div className="text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>Solutions</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="text-center">
                <div className="font-bold" style={{ fontSize: "2rem", color: "#10B981", fontFamily: "'Manrope', sans-serif" }}>95%</div>
                <div className="text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>Satisfaction</div>
              </div>
            </div>
          </motion.div>

          {/* Right cards */}
          <div className="flex flex-col gap-5">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex items-start gap-4 rounded-2xl p-5 border shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                style={{ background: "#fff", borderColor: "#E2E8F0" }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: card.bg }}>
                  <card.icon size={22} style={{ color: card.color }} />
                </div>
                <div>
                  <h4 className="mb-1" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, color: "#0F172A" }}>{card.title}</h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#64748B", lineHeight: 1.6 }}>{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
