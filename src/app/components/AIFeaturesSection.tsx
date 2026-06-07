import { motion } from "motion/react";
import { Sparkles, LineChart, Workflow, PieChart, MessageSquareCode, Activity } from "lucide-react";

const features = [
  { icon: Sparkles, title: "Smart Recommendations", desc: "Personalized AI-driven suggestions that increase conversion and engagement.", color: "#2563EB", bg: "#EFF6FF" },
  { icon: LineChart, title: "Predictive Analytics", desc: "Forecast trends and anticipate business outcomes with machine learning.", color: "#8B5CF6", bg: "#F5F3FF" },
  { icon: Workflow, title: "Automated Workflows", desc: "Eliminate repetitive tasks with intelligent process automation engines.", color: "#06B6D4", bg: "#ECFEFF" },
  { icon: PieChart, title: "Business Intelligence", desc: "Transform raw data into actionable insights with powerful BI tools.", color: "#10B981", bg: "#ECFDF5" },
  { icon: MessageSquareCode, title: "AI Chat Support", desc: "Provide instant, intelligent customer support with conversational AI.", color: "#F59E0B", bg: "#FFFBEB" },
  { icon: Activity, title: "Real-Time Insights", desc: "Monitor key metrics live and react instantly to business changes.", color: "#EF4444", bg: "#FEF2F2" },
];

export function AIFeaturesSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #312E81 100%)" }}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #8B5CF6, transparent)" }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #2563EB, transparent)" }} />
        {/* Dots grid */}
        <svg className="absolute inset-0 w-full h-full opacity-5">
          <defs>
            <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border" style={{ background: "rgba(255,255,255,0.1)", color: "#A5B4FC", borderColor: "rgba(255,255,255,0.2)", fontFamily: "'Inter', sans-serif" }}>
            Powered by AI
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#ffffff", lineHeight: 1.2 }}>
            Intelligence at the{" "}
            <span style={{ background: "linear-gradient(135deg, #60A5FA, #A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Core of Everything
            </span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", color: "#94A3B8", fontSize: "1rem" }}>
            Our AI-powered features transform how businesses operate, decide, and grow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl p-6 border hover:border-opacity-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
              style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)", borderColor: "rgba(255,255,255,0.1)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ background: f.bg }}>
                <f.icon size={22} style={{ color: f.color }} />
              </div>
              <h3 className="mb-2" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#F1F5F9" }}>{f.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#94A3B8", lineHeight: 1.65 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
