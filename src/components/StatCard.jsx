// ============================================================
// components/StatCard.jsx
// Overview metric cards at the top of the dashboard.
// ============================================================

import React from "react";

const StatCard = ({ icon: Icon, label, value, variant = "default", sublabel }) => {
  const variants = {
    default: {
      border: "border-surface-500",
      icon: "text-accent",
      bg: "bg-accent/5",
      value: "text-white",
    },
    danger: {
      border: "border-danger/40",
      icon: "text-danger",
      bg: "bg-danger/5",
      value: "text-danger",
      glow: "shadow-[0_0_30px_rgba(255,45,85,0.15)]",
    },
    safe: {
      border: "border-safe/40",
      icon: "text-safe",
      bg: "bg-safe/5",
      value: "text-safe",
    },
    warning: {
      border: "border-warning/40",
      icon: "text-warning",
      bg: "bg-warning/5",
      value: "text-warning",
    },
  };

  const v = variants[variant] || variants.default;

  return (
    <div
      className={`
        relative rounded-2xl border ${v.border} ${v.bg} ${v.glow || ""}
        p-6 flex flex-col gap-3 overflow-hidden animate-fade-in
        backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]
      `}
    >
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-5 rounded-bl-full bg-white" />

      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl ${v.bg} border ${v.border}`}>
          <Icon size={20} className={v.icon} />
        </div>
        <span className="text-sm font-body font-medium text-gray-400 tracking-wide uppercase">
          {label}
        </span>
      </div>

      <div className={`text-4xl font-display font-bold ${v.value}`}>
        {value}
      </div>

      {sublabel && (
        <div className="text-xs font-mono text-gray-500">{sublabel}</div>
      )}
    </div>
  );
};

export default StatCard;
