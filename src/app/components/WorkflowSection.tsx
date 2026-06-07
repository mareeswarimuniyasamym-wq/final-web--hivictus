import { motion } from "motion/react";
import { MessageSquare, Map, Code2, Cpu, Rocket, Headphones } from "lucide-react";

const steps = [
  { icon: MessageSquare, label: "Consultation", desc: "Understanding your goals", color: "#2563EB", num: "01" },
  { icon: Map, label: "Strategy Planning", desc: "Tailored roadmap design", color: "#8B5CF6", num: "02" },
  { icon: Code2, label: "Platform Development", desc: "Agile build & delivery", color: "#06B6D4", num: "03" },
  { icon: Cpu, label: "AI Integration", desc: "Intelligence layer added", color: "#F59E0B", num: "04" },
  { icon: Rocket, label: "Deployment", desc: "Smooth go-live process", color: "#10B981", num: "05" },
  { icon: Headphones, label: "Continuous Support", desc: "Ongoing optimization", color: "#EF4444", num: "06" },
];

export function WorkflowSection() {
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
            Streamlined Workflow
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A", lineHeight: 1.2 }}>
            How We{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Deliver Results
            </span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "1rem" }}>
            A proven 6-step process that takes your idea from concept to a fully deployed, AI-powered platform.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 mx-20" style={{ background: "linear-gradient(90deg, #2563EB, #8B5CF6, #06B6D4, #F59E0B, #10B981, #EF4444)" }} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Circle */}
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-lg relative z-10 transition-transform group-hover:scale-110"
                  style={{ background: `${s.color}18` }}
                >
                  <s.icon size={28} style={{ color: s.color }} />
                </div>
                {/* Step number */}
                <div className="absolute -top-1 -right-1 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white z-20 shadow" style={{ background: s.color, fontSize: "0.6rem", fontWeight: 700, fontFamily: "'Manrope', sans-serif" }}>
                  {s.num}
                </div>
                <h4 className="mb-1" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#0F172A" }}>{s.label}</h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#64748B", lineHeight: 1.5 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
