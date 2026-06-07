import { motion } from "motion/react";
import { ArrowRight, Play, TrendingUp, Building2, Star, Cpu } from "lucide-react";
import { HivictusLogo } from "./HivictusLogo";

const stats = [
  { icon: Building2, value: "100+", label: "Businesses Enabled", color: "#2563EB" },
  { icon: TrendingUp, value: "50+", label: "Digital Solutions", color: "#8B5CF6" },
  { icon: Star, value: "95%", label: "Client Satisfaction", color: "#10B981" },
  { icon: Cpu, value: "AI", label: "Powered Operations", color: "#F59E0B" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #F5F3FF 100%)" }}>
      {/* Background decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #2563EB, transparent)" }} />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #8B5CF6, transparent)" }} />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #2563EB, transparent)" }} />
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#2563EB" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Sticky header */}
      <header className="relative z-10 px-6 py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <HivictusLogo size="md" />
        <div className="flex items-center gap-4">
          <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Get Started</a>
          <a href="#contact" className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all hover:shadow-lg hover:scale-105" style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", fontFamily: "'Inter', sans-serif" }}>Schedule Demo</a>
        </div>
      </header>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex items-center px-6 py-16 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 border" style={{ background: "#EFF6FF", color: "#2563EB", borderColor: "#BFDBFE", fontFamily: "'Inter', sans-serif" }}>
              <Cpu size={12} />
              AI-Powered Commerce Platform
            </div>
            <h1 className="mb-6 leading-tight" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.5rem)", color: "#0F172A", lineHeight: 1.15 }}>
              Empowering Businesses Through{" "}
              <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                AI-Driven Commerce
              </span>{" "}
              Solutions
            </h1>
            <p className="mb-8 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", color: "#475569", maxWidth: "520px" }}>
              HIVICTUS helps businesses connect, grow, and automate operations through intelligent digital platforms, AI-powered insights, and seamless commerce solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold transition-all hover:shadow-xl hover:scale-105" style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", fontFamily: "'Inter', sans-serif" }}>
                Get Started <ArrowRight size={16} />
              </a>
              <a href="#contact" className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold border-2 transition-all hover:bg-blue-50" style={{ color: "#2563EB", borderColor: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
                <Play size={16} className="fill-current" /> Schedule Demo
              </a>
            </div>
          </motion.div>

          {/* Right: Dashboard illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main dashboard card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: "#E2E8F0", background: "#fff" }}>
              <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: "#E2E8F0", background: "#F8FAFC" }}>
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-slate-400" style={{ fontFamily: "'Inter', sans-serif" }}>HIVICTUS Dashboard</span>
              </div>
              <div className="p-5">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=360&fit=crop&auto=format"
                  alt="AI business analytics dashboard"
                  className="w-full rounded-lg object-cover"
                  style={{ height: "260px" }}
                />
                {/* Mini stats row */}
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {[
                    { label: "Revenue", value: "+28%", color: "#10B981" },
                    { label: "Users", value: "12.4K", color: "#2563EB" },
                    { label: "Growth", value: "+42%", color: "#8B5CF6" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: "#F8FAFC" }}>
                      <div className="font-bold text-sm" style={{ color: s.color, fontFamily: "'Manrope', sans-serif" }}>{s.value}</div>
                      <div className="text-xs text-slate-400 mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating stats bar */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-3 rounded-2xl px-5 py-4 border shadow-sm hover:shadow-md transition-shadow"
              style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)", borderColor: "#E2E8F0" }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}18` }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <div>
                <div className="font-bold text-base" style={{ color: s.color, fontFamily: "'Manrope', sans-serif" }}>{s.value}</div>
                <div className="text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
