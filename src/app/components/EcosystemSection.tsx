import { motion } from "motion/react";
import { Settings, Users2, MessageCircle, BarChart3, UserCheck, Globe, Star, Headphones, Zap, Link2, TrendingUp, Cpu } from "lucide-react";

const bizFeatures = [
  { icon: Settings, label: "Operations Management" },
  { icon: Users2, label: "Vendor Management" },
  { icon: MessageCircle, label: "Customer Engagement" },
  { icon: BarChart3, label: "Analytics Dashboard" },
];

const custFeatures = [
  { icon: UserCheck, label: "Personalized Services" },
  { icon: Globe, label: "Easy Access" },
  { icon: Star, label: "Better Experience" },
  { icon: Headphones, label: "Real-Time Support" },
];

const benefits = [
  { icon: Link2, label: "Seamless Communication", color: "#2563EB" },
  { icon: MessageCircle, label: "Better Engagement", color: "#8B5CF6" },
  { icon: Zap, label: "Increased Efficiency", color: "#10B981" },
  { icon: TrendingUp, label: "Faster Growth", color: "#F59E0B" },
];

export function EcosystemSection() {
  return (
    <section className="py-24 px-6" style={{ background: "#ffffff" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#F5F3FF", color: "#8B5CF6", fontFamily: "'Inter', sans-serif" }}>
            Dual-Sided Ecosystem
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A" }}>
            Connecting{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Businesses & Customers
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Business side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-6 border shadow-sm"
            style={{ background: "linear-gradient(135deg, #EFF6FF, #DBEAFE)", borderColor: "#BFDBFE" }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#2563EB" }}>
              <Users2 size={22} className="text-white" />
            </div>
            <h3 className="mb-4" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#1E40AF" }}>Businesses</h3>
            <div className="flex flex-col gap-3">
              {bizFeatures.map((f) => (
                <div key={f.label} className="flex items-center gap-3 rounded-xl px-4 py-3 border shadow-sm" style={{ background: "rgba(255,255,255,0.8)", borderColor: "#BFDBFE" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#EFF6FF" }}>
                    <f.icon size={16} style={{ color: "#2563EB" }} />
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500, color: "#1E3A8A" }}>{f.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center: connection illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative w-40 h-40 flex items-center justify-center">
              {/* Pulsing circles */}
              <div className="absolute inset-0 rounded-full opacity-20 animate-ping" style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", animationDuration: "3s" }} />
              <div className="absolute inset-4 rounded-full opacity-30" style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)" }} />
              <div className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-xl" style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)" }}>
                <Cpu size={36} className="text-white" />
              </div>
            </div>
            <div className="text-center">
              <div className="font-bold mb-1" style={{ fontFamily: "'Manrope', sans-serif", color: "#0F172A", fontSize: "1rem" }}>Connected Ecosystem</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#64748B" }}>Real-time data flow</div>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full">
              {benefits.map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1 rounded-xl p-3 border text-center" style={{ background: "#F8FAFC", borderColor: "#E2E8F0" }}>
                  <b.icon size={18} style={{ color: b.color }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: "#475569", fontWeight: 500 }}>{b.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Customer side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-6 border shadow-sm"
            style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)", borderColor: "#DDD6FE" }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#8B5CF6" }}>
              <UserCheck size={22} className="text-white" />
            </div>
            <h3 className="mb-4" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#6D28D9" }}>Customers</h3>
            <div className="flex flex-col gap-3">
              {custFeatures.map((f) => (
                <div key={f.label} className="flex items-center gap-3 rounded-xl px-4 py-3 border shadow-sm" style={{ background: "rgba(255,255,255,0.8)", borderColor: "#DDD6FE" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#F5F3FF" }}>
                    <f.icon size={16} style={{ color: "#8B5CF6" }} />
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500, color: "#4C1D95" }}>{f.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
