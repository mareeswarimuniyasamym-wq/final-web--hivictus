import { motion } from "motion/react";
import { ShoppingCart, Brain, RefreshCw, Code2 } from "lucide-react";

const services = [
  {
    icon: ShoppingCart,
    title: "Business Commerce Platforms",
    desc: "Develop digital ecosystems connecting businesses, customers, and partners for seamless transactions.",
    color: "#2563EB",
    gradient: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
  },
  {
    icon: Brain,
    title: "AI-Powered Solutions",
    desc: "Improve decision-making and operational efficiency with intelligent automation and predictive analytics.",
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #F5F3FF, #EDE9FE)",
  },
  {
    icon: RefreshCw,
    title: "Digital Transformation",
    desc: "Transform traditional processes into scalable digital workflows that accelerate growth.",
    color: "#06B6D4",
    gradient: "linear-gradient(135deg, #ECFEFF, #CFFAFE)",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Build secure and tailored solutions for unique business needs with enterprise-grade quality.",
    color: "#10B981",
    gradient: "linear-gradient(135deg, #ECFDF5, #D1FAE5)",
  },
];

export function WhatWeDoSection() {
  return (
    <section id="services" className="py-24 px-6" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#EFF6FF", color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
            What We Do
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A", lineHeight: 1.2 }}>
            Comprehensive Digital{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Solutions
            </span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "1rem" }}>
            From AI-powered platforms to custom software, we deliver end-to-end solutions that drive real business results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl p-6 border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              style={{ background: "#fff", borderColor: "#E2E8F0" }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110" style={{ background: s.gradient }}>
                <s.icon size={26} style={{ color: s.color }} />
              </div>
              <h3 className="mb-3" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0F172A" }}>{s.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#64748B", lineHeight: 1.65 }}>{s.desc}</p>
              <div className="mt-5 flex items-center gap-1 text-xs font-semibold transition-colors group-hover:gap-2" style={{ color: s.color, fontFamily: "'Inter', sans-serif" }}>
                Learn More <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
