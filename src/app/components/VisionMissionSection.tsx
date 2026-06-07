import { motion } from "motion/react";
import { Eye, Rocket } from "lucide-react";

export function VisionMissionSection() {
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
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#ECFDF5", color: "#10B981", fontFamily: "'Inter', sans-serif" }}>
            Vision & Mission
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A" }}>
            Our Purpose &{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Direction
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden p-8 border shadow-sm"
            style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)", borderColor: "#BFDBFE" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 -translate-y-8 translate-x-8" style={{ background: "#2563EB" }} />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md" style={{ background: "#2563EB" }}>
                <Eye size={26} className="text-white" />
              </div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border" style={{ background: "#fff", color: "#2563EB", borderColor: "#BFDBFE", fontFamily: "'Inter', sans-serif" }}>
                Our Vision
              </div>
              <p className="leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", color: "#1E3A8A", lineHeight: 1.8 }}>
                To become a leading digital commerce ecosystem enabling businesses worldwide through innovation and intelligent technology.
              </p>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden p-8 border shadow-sm"
            style={{ background: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)", borderColor: "#DDD6FE" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 -translate-y-8 translate-x-8" style={{ background: "#8B5CF6" }} />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md" style={{ background: "#8B5CF6" }}>
                <Rocket size={26} className="text-white" />
              </div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border" style={{ background: "#fff", color: "#8B5CF6", borderColor: "#DDD6FE", fontFamily: "'Inter', sans-serif" }}>
                Our Mission
              </div>
              <p className="leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", color: "#4C1D95", lineHeight: 1.8 }}>
                To simplify business operations, enhance connectivity, and drive growth through scalable digital solutions that create lasting value for all stakeholders.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Illustration row */}
        <motion.div
          className="mt-10 rounded-2xl overflow-hidden border shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ borderColor: "#E2E8F0" }}
        >
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=320&fit=crop&auto=format"
            alt="Business growth and digital transformation"
            className="w-full object-cover"
            style={{ height: "220px" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
