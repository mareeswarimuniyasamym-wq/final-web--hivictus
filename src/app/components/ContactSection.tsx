import { motion } from "motion/react";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", business: "", phone: "", goal: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 px-6" style={{ background: "#F8FAFC" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "#EFF6FF", color: "#2563EB", fontFamily: "'Inter', sans-serif" }}>
            Contact
          </div>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", color: "#0F172A", lineHeight: 1.2 }}>
            Start Your Business{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Transformation
            </span>
          </h2>
          <p className="mt-3" style={{ fontFamily: "'Inter', sans-serif", color: "#64748B" }}>Tell us about your business and we'll reach out to discuss how we can help.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-3xl border shadow-xl overflow-hidden"
          style={{ background: "#ffffff", borderColor: "#E2E8F0" }}
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20 px-8 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#ECFDF5" }}>
                <CheckCircle size={32} style={{ color: "#10B981" }} />
              </div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#0F172A" }}>Message Sent!</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B" }}>Thank you for reaching out. Our team will contact you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", fontFamily: "'Inter', sans-serif" }}>
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                {[
                  { name: "name", label: "Full Name", placeholder: "John Smith", type: "text" },
                  { name: "email", label: "Email Address", placeholder: "john@company.com", type: "email" },
                  { name: "business", label: "Business Name", placeholder: "Acme Corp", type: "text" },
                  { name: "phone", label: "Phone Number", placeholder: "+91 9999999999", type: "tel" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block mb-1.5 text-sm font-medium" style={{ color: "#374151", fontFamily: "'Inter', sans-serif" }}>{f.label}</label>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      value={(form as Record<string, string>)[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="w-full rounded-xl px-4 py-3 border outline-none transition-all focus:ring-2 focus:ring-blue-200"
                      style={{ borderColor: "#E2E8F0", fontSize: "0.9rem", fontFamily: "'Inter', sans-serif", background: "#F8FAFC", color: "#0F172A" }}
                    />
                  </div>
                ))}
              </div>
              <div className="mb-6">
                <label className="block mb-1.5 text-sm font-medium" style={{ color: "#374151", fontFamily: "'Inter', sans-serif" }}>What Do You Want To Achieve?</label>
                <textarea
                  required
                  name="goal"
                  value={form.goal}
                  onChange={handleChange}
                  placeholder="Describe your business goals and what transformation you're looking for..."
                  rows={4}
                  className="w-full rounded-xl px-4 py-3 border outline-none transition-all focus:ring-2 focus:ring-blue-200 resize-none"
                  style={{ borderColor: "#E2E8F0", fontSize: "0.9rem", fontFamily: "'Inter', sans-serif", background: "#F8FAFC", color: "#0F172A" }}
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold transition-all hover:opacity-90 hover:shadow-xl hover:scale-[1.01]"
                style={{ background: "linear-gradient(135deg, #2563EB, #8B5CF6)", fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}
              >
                <Send size={18} /> Start My Journey
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
