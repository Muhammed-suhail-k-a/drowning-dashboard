// ============================================================
// components/LiveTable.jsx
// Real-time monitoring table showing all persons.
// Danger rows flash red; safe rows glow green.
// ============================================================

import React from "react";
import { Activity, Droplets, ArrowDown, Waves, ShieldAlert, ShieldCheck } from "lucide-react";

const formatTimestamp = (ts) => {
  if (!ts) return "—";
  // Firebase serverTimestamp resolves to a Timestamp object
  const date = ts?.toDate ? ts.toDate() : new Date(ts);
  return date.toLocaleTimeString("en-IN", { hour12: false });
};

const LiveTable = ({ persons }) => {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-surface-500 bg-surface-800">
      {/* Table header */}
      <div className="px-6 py-4 border-b border-surface-500 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-safe animate-ping-slow" />
        <h2 className="font-display font-semibold text-white text-lg tracking-wide">
          Live Monitoring
        </h2>
        <span className="ml-auto font-mono text-xs text-gray-500">
          {persons.length} TRACKED
        </span>
      </div>

      <table className="w-full text-sm font-body">
        <thead>
          <tr className="text-gray-500 text-xs uppercase tracking-widest border-b border-surface-600">
            <th className="px-6 py-3 text-left font-medium">Person</th>
            <th className="px-6 py-3 text-center font-medium">
              <span className="flex items-center justify-center gap-1">
                <Activity size={13} /> Heart Rate
              </span>
            </th>
            <th className="px-6 py-3 text-center font-medium">
              <span className="flex items-center justify-center gap-1">
                <Droplets size={13} /> SpO₂
              </span>
            </th>
            <th className="px-6 py-3 text-center font-medium">
              <span className="flex items-center justify-center gap-1">
                <ArrowDown size={13} /> Depth
              </span>
            </th>
            <th className="px-6 py-3 text-center font-medium">
              <span className="flex items-center justify-center gap-1">
                <Waves size={13} /> Immersion
              </span>
            </th>
            <th className="px-6 py-3 text-center font-medium">Status</th>
            <th className="px-6 py-3 text-right font-medium">Updated</th>
          </tr>
        </thead>
        <tbody>
          {persons.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-6 py-12 text-center text-gray-500 font-mono text-sm">
                Waiting for sensor data...
              </td>
            </tr>
          ) : (
            persons.map((person) => {
              const isDanger = person.prediction === 1;
              return (
                <tr
                  key={person.person_id}
                  className={`
                    border-b border-surface-600 last:border-0 transition-all duration-500
                    ${isDanger
                      ? "bg-danger/5 animate-pulse-danger"
                      : "hover:bg-surface-700/50"
                    }
                  `}
                >
                  {/* Person ID + Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold
                        ${isDanger ? "bg-danger/20 text-danger" : "bg-safe/10 text-safe"}
                      `}>
                        {person.person_id.slice(1)}
                      </div>
                      <div>
                        <div className="font-medium text-white">{person.name || person.person_id}</div>
                        <div className="text-xs text-gray-500 font-mono">{person.person_id}</div>
                      </div>
                    </div>
                  </td>

                  {/* Heart Rate */}
                  <td className="px-6 py-4 text-center">
                    <span className={`
                      font-mono font-semibold text-base
                      ${person.heart_rate > 110 ? "text-danger" : "text-white"}
                    `}>
                      {person.heart_rate}
                    </span>
                    <span className="text-gray-500 text-xs ml-1">bpm</span>
                  </td>

                  {/* SpO2 */}
                  <td className="px-6 py-4 text-center">
                    <span className={`
                      font-mono font-semibold text-base
                      ${person.spo2 < 92 ? "text-danger" : "text-white"}
                    `}>
                      {person.spo2}
                    </span>
                    <span className="text-gray-500 text-xs ml-1">%</span>
                  </td>

                  {/* Depth */}
                  <td className="px-6 py-4 text-center">
                    <span className={`
                      font-mono font-semibold text-base
                      ${person.depth > 2.5 ? "text-warning" : "text-white"}
                    `}>
                      {parseFloat(person.depth || 0).toFixed(1)}
                    </span>
                    <span className="text-gray-500 text-xs ml-1">m</span>
                  </td>

                  {/* Immersion */}
                  <td className="px-6 py-4 text-center">
                    <span className={`
                      inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
                      ${person.immersion
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-600 text-gray-400"
                      }
                    `}>
                      <Waves size={10} />
                      {person.immersion ? "Submerged" : "Surface"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 text-center">
                    {isDanger ? (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-danger/15 text-danger text-xs font-bold border border-danger/30 animate-pulse">
                        <ShieldAlert size={12} />
                        DANGER
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-safe/10 text-safe text-xs font-medium border border-safe/20">
                        <ShieldCheck size={12} />
                        SAFE
                      </span>
                    )}
                  </td>

                  {/* Timestamp */}
                  <td className="px-6 py-4 text-right font-mono text-xs text-gray-500">
                    {formatTimestamp(person.timestamp || person.client_timestamp)}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LiveTable;
