import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1D4ED8 0%, #7C3AED 60%, #6D28D9 100%)" }} />
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #ffffff, transparent)" }} />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #ffffff, transparent)" }} />
        {/* Circuit-like decoration */}
        <svg className="absolute right-0 top-0 h-full opacity-10" viewBox="0 0 400 600" fill="none">
          <circle cx="200" cy="200" r="180" stroke="white" strokeWidth="1"/>
          <circle cx="200" cy="200" r="120" stroke="white" strokeWidth="1"/>
          <circle cx="200" cy="200" r="60" stroke="white" strokeWidth="1"/>
          <line x1="200" y1="20" x2="200" y2="580" stroke="white" strokeWidth="0.5"/>
          <line x1="20" y1="200" x2="380" y2="200" stroke="white" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border" style={{ background: "rgba(255,255,255,0.15)", color: "#ffffff", borderColor: "rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif" }}>
            Get Started Today
          </div>
          <h2 className="mb-6" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4.5vw, 3.25rem)", color: "#ffffff", lineHeight: 1.15 }}>
            Ready to Transform Your{" "}
            <span style={{ color: "#FDE68A" }}>Business Commerce?</span>
          </h2>
          <p className="mb-10 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.7 }}>
            Let's build smarter, faster, and more connected business experiences together. Join 100+ businesses already powered by HIVICTUS.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#contact" className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 hover:shadow-2xl" style={{ background: "#ffffff", color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
              Get Started <ArrowRight size={17} />
            </a>
            <a href="#contact" className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 transition-all hover:bg-white/10" style={{ color: "#ffffff", borderColor: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif" }}>
              <MessageCircle size={17} /> Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
