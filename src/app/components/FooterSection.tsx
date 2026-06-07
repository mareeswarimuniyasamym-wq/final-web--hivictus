import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Twitter } from "lucide-react";
import { HivictusLogo } from "./HivictusLogo";

const quickLinks = ["Home", "About", "What We Do", "Blog", "Contact"];
const solutions = ["AI Solutions", "Commerce Platforms", "Digital Transformation", "Software Development"];

export function FooterSection() {
  return (
    <footer style={{ background: "#0F172A", color: "#CBD5E1" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <HivictusLogo size="md" className="mb-4" />
            <p className="leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#94A3B8" }}>
              Empowering businesses through AI-driven commerce solutions and digital transformation.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "X (Twitter)" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110 hover:bg-blue-600"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <s.icon size={16} className="text-slate-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold" style={{ fontFamily: "'Manrope', sans-serif", color: "#F1F5F9", fontSize: "0.95rem" }}>Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm transition-colors hover:text-blue-400" style={{ fontFamily: "'Inter', sans-serif", color: "#94A3B8" }}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="mb-4 font-semibold" style={{ fontFamily: "'Manrope', sans-serif", color: "#F1F5F9", fontSize: "0.95rem" }}>Solutions</h4>
            <ul className="flex flex-col gap-2.5">
              {solutions.map((s) => (
                <li key={s}>
                  <a href="#" className="text-sm transition-colors hover:text-blue-400" style={{ fontFamily: "'Inter', sans-serif", color: "#94A3B8" }}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold" style={{ fontFamily: "'Manrope', sans-serif", color: "#F1F5F9", fontSize: "0.95rem" }}>Contact Us</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:info@hivictus.com" className="flex items-start gap-3 hover:text-blue-400 transition-colors group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0" style={{ background: "rgba(37,99,235,0.2)" }}>
                  <Mail size={14} style={{ color: "#60A5FA" }} />
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#94A3B8" }}>info@hivictus.com</span>
              </a>
              <div className="flex flex-col gap-1.5">
                {["+91 9952492456", "+91 8807192932"].map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-blue-400 transition-colors">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(37,99,235,0.2)" }}>
                      <Phone size={14} style={{ color: "#60A5FA" }} />
                    </div>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#94A3B8" }}>{phone}</span>
                  </a>
                ))}
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0" style={{ background: "rgba(37,99,235,0.2)" }}>
                  <MapPin size={14} style={{ color: "#60A5FA" }} />
                </div>
                <address className="not-italic" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8", lineHeight: 1.7 }}>
                  6/1, Velan Nagar,<br />
                  Chennimalai–Arachalur Road,<br />
                  Chennimalai (PO),<br />
                  Erode (DT) – 638051
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Divider & copyright */}
        <div className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#64748B" }}>
            © 2026 HIVICTUS. All Rights Reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a key={link} href="#" className="text-xs transition-colors hover:text-blue-400" style={{ fontFamily: "'Inter', sans-serif", color: "#64748B" }}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
