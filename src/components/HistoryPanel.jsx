// ============================================================
// components/HistoryPanel.jsx
// Scrollable log of recent sensor readings from Firestore.
// Shows the last 50 entries with color-coded status.
// ============================================================

import React from "react";
import { ClipboardList } from "lucide-react";

const formatTime = (ts) => {
  if (!ts) return "—";
  const date = ts?.toDate ? ts.toDate() : new Date(ts);
  return date.toLocaleTimeString("en-IN", { hour12: false });
};

const HistoryPanel = ({ history }) => {
  return (
    <div className="bg-surface-800 border border-surface-500 rounded-2xl flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-surface-500 flex items-center gap-3">
        <ClipboardList size={18} className="text-accent" />
        <h2 className="font-display font-semibold text-white text-lg">
          Event Log
        </h2>
        <span className="ml-auto font-mono text-xs text-gray-500">
          LAST {history.length} ENTRIES
        </span>
      </div>

      {/* Scrollable entries */}
      <div className="overflow-y-auto max-h-96 divide-y divide-surface-600">
        {history.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500 font-mono text-sm">
            No history yet...
          </div>
        ) : (
          history.map((entry) => {
            const isDanger = entry.prediction === 1;
            return (
              <div
                key={entry.id}
                className={`px-5 py-3 flex items-center gap-4 text-sm transition-colors
                  ${isDanger ? "bg-danger/5" : "hover:bg-surface-700/30"}
                `}
              >
                {/* Status dot */}
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isDanger ? "bg-danger" : "bg-safe"}`} />

                {/* Person info */}
                <div className="flex-1 min-w-0">
                  <span className={`font-mono text-xs font-semibold ${isDanger ? "text-danger" : "text-safe"}`}>
                    {entry.person_id}
                  </span>
                  <span className="text-gray-400 ml-2 font-body text-xs">
                    {entry.name}
                  </span>
                </div>

                {/* Vitals */}
                <div className="font-mono text-xs text-gray-500 flex gap-3">
                  <span>{entry.heart_rate}bpm</span>
                  <span>{entry.spo2}%</span>
                  <span>{parseFloat(entry.depth || 0).toFixed(1)}m</span>
                </div>

                {/* Status badge */}
                <span className={`
                  flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-bold
                  ${isDanger ? "bg-danger/20 text-danger" : "bg-safe/10 text-safe"}
                `}>
                  {isDanger ? "DANGER" : "SAFE"}
                </span>

                {/* Time */}
                <span className="flex-shrink-0 font-mono text-xs text-gray-600">
                  {formatTime(entry.timestamp)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
