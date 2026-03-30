// ============================================================
// components/Header.jsx
// Top navigation bar with system status and sim controls.
// ============================================================

import React from "react";
import { Waves, Play, Square, Wifi, WifiOff } from "lucide-react";

const Header = ({ isSimulating, onToggleSimulation, isOnline }) => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour12: false });
  const dateStr = now.toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 bg-surface-900/90 backdrop-blur-xl border-b border-surface-500">
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
            <Waves size={18} className="text-accent" />
          </div>
          <div>
            <h1 className="font-display font-bold text-white text-lg leading-none tracking-wide">
              AquaGuard
            </h1>
            <p className="font-mono text-xs text-gray-500 leading-none mt-0.5">
              Drowning Detection System
            </p>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* System status */}
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-gray-500 bg-surface-800 border border-surface-500 px-4 py-2 rounded-xl">
          {isOnline ? (
            <Wifi size={13} className="text-safe" />
          ) : (
            <WifiOff size={13} className="text-gray-600" />
          )}
          <span className={isOnline ? "text-safe" : "text-gray-600"}>
            {isOnline ? "FIREBASE CONNECTED" : "DISCONNECTED"}
          </span>
        </div>

        {/* Sim toggle */}
        <button
          onClick={onToggleSimulation}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-xl font-display font-semibold text-sm
            transition-all duration-200
            ${isSimulating
              ? "bg-danger/20 text-danger border border-danger/30 hover:bg-danger/30"
              : "bg-safe/10 text-safe border border-safe/20 hover:bg-safe/20"
            }
          `}
        >
          {isSimulating ? <Square size={14} /> : <Play size={14} />}
          {isSimulating ? "Stop Sim" : "Start Sim"}
        </button>

        {/* Clock */}
        <div className="hidden md:block text-right">
          <div className="font-mono text-sm text-white">{timeStr}</div>
          <div className="font-mono text-xs text-gray-500">{dateStr}</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
