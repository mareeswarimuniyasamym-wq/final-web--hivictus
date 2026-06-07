interface HivictusLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function HivictusLogo({ className = "", size = "md" }: HivictusLogoProps) {
  const sizes = { sm: 32, md: 44, lg: 60 };
  const h = sizes[size];
  const w = Math.round(h * 0.78);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Colorful bar icon recreation */}
      <svg width={w} height={h} viewBox="0 0 78 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Row 1: Blue tall, Blue short, Green tall, Green short */}
        <rect x="2" y="2" width="17" height="44" rx="6" fill="#2196F3"/>
        <rect x="22" y="18" width="17" height="28" rx="6" fill="#2196F3"/>
        <rect x="42" y="2" width="17" height="30" rx="6" fill="#4CAF50"/>
        <rect x="62" y="2" width="14" height="20" rx="6" fill="#4CAF50"/>
        {/* Row 2: Red short, Yellow tall, Red tall, Yellow tall */}
        <rect x="2" y="52" width="17" height="24" rx="6" fill="#F44336"/>
        <rect x="22" y="44" width="17" height="32" rx="6" fill="#FFC107"/>
        <rect x="42" y="38" width="17" height="38" rx="6" fill="#F44336"/>
        <rect x="62" y="28" width="14" height="48" rx="6" fill="#FFC107"/>
      </svg>
      {/* Text: Hi-Victus */}
      <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: h * 0.38 + "px", letterSpacing: "-0.02em" }}>
        <span style={{ color: "#0F172A" }}>Hi-V</span><span style={{ color: "#22C55E" }}>ictus</span>
      </span>
    </div>
  );
}
