import { motion } from "motion/react";
import { Shield, Target, Cpu, LifeBuoy } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Trusted Technology",
    desc: "Modern and scalable architecture built on enterprise-grade infrastructure you can rely on.",
    color: "#2563EB",
    gradient: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
  },
  {
    icon: Target,
    title: "Customer-Centric Approach",
    desc: "Solutions built around your specific business goals, not generic templates.",
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #F5F3FF, #EDE9FE)",
  },
  {
    icon: Cpu,
    title: "Innovation & AI",
    desc: "Future-ready intelligent automation that evolves with your business needs.",
    color: "#06B6D4",
    gradient: "linear-gradient(135deg, #ECFEFF, #CFFAFE)",
  },
  {
    icon: LifeBuoy,
    title: "Dedicated Support",
    desc: "Continuous assistance and optimization from a team that cares about your success.",
    color: "#10B981",
    gradient: "linear-gradient(135deg, #ECFDF5, #D1FAE5)",
  },
];

export function WhyHivictusSection() {
  return (
    <section className="py-24 px-6" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#EFF6FF", color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
            Why HIVICTUS
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A", lineHeight: 1.2 }}>
            The HIVICTUS{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Advantage
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl p-7 border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center"
              style={{ background: "#fff", borderColor: "#E2E8F0" }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110" style={{ background: r.gradient }}>
                <r.icon size={28} style={{ color: r.color }} />
              </div>
              <h3 className="mb-3" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0F172A" }}>{r.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#64748B", lineHeight: 1.65 }}>{r.desc}</p>
              <div className="mt-4 h-1 rounded-full mx-auto w-12 transition-all group-hover:w-20" style={{ background: `linear-gradient(135deg, ${r.color}, ${r.color}88)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
