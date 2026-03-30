// ============================================================
// components/DangerAlert.jsx
// Full-screen danger overlay when one or more persons are at risk.
// Appears automatically; dismissed manually.
// ============================================================

import React, { useState, useEffect } from "react";
import { ShieldAlert, X, Phone } from "lucide-react";

const DangerAlert = ({ dangerPersons }) => {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  // Show alert whenever new danger persons appear
  useEffect(() => {
    if (dangerPersons.length > 0) {
      setDismissed(false);
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [dangerPersons.length]);

  if (!visible || dismissed || dangerPersons.length === 0) return null;

  return (
    <>
      {/* Overlay backdrop */}
      <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-fade-in" />

      {/* Alert modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="
            pointer-events-auto w-full max-w-lg
            bg-surface-800 border-2 border-danger rounded-3xl
            p-8 shadow-[0_0_80px_rgba(255,45,85,0.4)]
            animate-slide-up
          "
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-danger/20 border border-danger/40 flex items-center justify-center animate-pulse">
                <ShieldAlert size={28} className="text-danger" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl text-danger">
                  DROWNING RISK DETECTED
                </h2>
                <p className="text-gray-400 text-sm font-body mt-1">
                  Immediate action required
                </p>
              </div>
            </div>
            <button
              onClick={() => setDismissed(true)}
              className="p-2 rounded-xl bg-surface-700 hover:bg-surface-600 text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Danger persons list */}
          <div className="space-y-3 mb-6">
            {dangerPersons.map((person) => (
              <div
                key={person.person_id}
                className="flex items-center gap-4 bg-danger/10 border border-danger/30 rounded-2xl px-5 py-4"
              >
                <div className="w-10 h-10 rounded-full bg-danger/20 flex items-center justify-center font-mono font-bold text-danger text-sm">
                  {person.person_id.slice(1)}
                </div>
                <div className="flex-1">
                  <div className="font-display font-semibold text-white">
                    {person.name || person.person_id}
                  </div>
                  <div className="font-mono text-xs text-gray-400 mt-0.5">
                    HR: {person.heart_rate} bpm · SpO₂: {person.spo2}% · Depth: {parseFloat(person.depth || 0).toFixed(1)}m
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-danger animate-ping" />
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-danger hover:bg-danger/90 text-white font-display font-semibold py-3 px-4 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(255,45,85,0.4)]">
              <Phone size={16} />
              Alert Lifeguard
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="flex-1 bg-surface-700 hover:bg-surface-600 text-gray-300 font-display font-medium py-3 px-4 rounded-xl transition-colors"
            >
              Acknowledge
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DangerAlert;
