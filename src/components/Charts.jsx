// ============================================================
// components/Charts.jsx
// Real-time bar charts for heart rate, SpO2, and depth.
// Uses Recharts with custom dark theme styling.
// ============================================================

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";

// ── Custom Tooltip ───────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, unit, dangerThreshold }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    const isDanger = dangerThreshold
      ? (dangerThreshold.direction === "above" ? val > dangerThreshold.value : val < dangerThreshold.value)
      : false;
    return (
      <div className="bg-surface-700 border border-surface-500 rounded-xl px-4 py-3 shadow-2xl">
        <div className="font-mono text-xs text-gray-400 mb-1">{label}</div>
        <div className={`font-display font-bold text-xl ${isDanger ? "text-danger" : "text-white"}`}>
          {val}{unit}
        </div>
      </div>
    );
  }
  return null;
};

// ── Single Chart Card ────────────────────────────────────────
const ChartCard = ({ title, data, dataKey, unit, color, dangerColor, dangerThreshold, domain, refLine }) => {
  return (
    <div className="bg-surface-800 border border-surface-500 rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-white text-base">{title}</h3>
        <span className="font-mono text-xs text-gray-500 bg-surface-700 px-2 py-1 rounded-lg">
          LIVE
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1E2A42"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: "#6B7280", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={domain || ["auto", "auto"]}
            tick={{ fill: "#6B7280", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            content={<CustomTooltip unit={unit} dangerThreshold={dangerThreshold} />}
            cursor={{ fill: "rgba(255,255,255,0.03)" }}
          />
          {refLine && (
            <ReferenceLine
              y={refLine.value}
              stroke={refLine.color}
              strokeDasharray="4 4"
              label={{
                value: refLine.label,
                position: "insideTopRight",
                fill: refLine.color,
                fontSize: 10,
                fontFamily: "JetBrains Mono",
              }}
            />
          )}
          <Bar dataKey={dataKey} radius={[4, 4, 0, 0]} maxBarSize={36}>
            {data.map((entry) => {
              const isDanger = dangerThreshold
                ? (dangerThreshold.direction === "above"
                    ? entry[dataKey] > dangerThreshold.value
                    : entry[dataKey] < dangerThreshold.value)
                : false;
              return (
                <Cell
                  key={entry.name}
                  fill={isDanger ? dangerColor : color}
                  opacity={isDanger ? 1 : 0.75}
                />
              );
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── Main Charts Panel ────────────────────────────────────────
const Charts = ({ chartData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Heart Rate Chart */}
      <ChartCard
        title="Heart Rate (bpm)"
        data={chartData}
        dataKey="heart_rate"
        unit=" bpm"
        color="#4FC3F7"
        dangerColor="#FF2D55"
        dangerThreshold={{ direction: "above", value: 110 }}
        domain={[40, 160]}
        refLine={{ value: 110, color: "#FFB800", label: "THRESHOLD" }}
      />

      {/* SpO2 Chart */}
      <ChartCard
        title="Blood Oxygen SpO₂ (%)"
        data={chartData}
        dataKey="spo2"
        unit="%"
        color="#00E5A0"
        dangerColor="#FF2D55"
        dangerThreshold={{ direction: "below", value: 92 }}
        domain={[75, 102]}
        refLine={{ value: 92, color: "#FFB800", label: "MIN SAFE" }}
      />

      {/* Depth Chart */}
      <ChartCard
        title="Depth (meters)"
        data={chartData}
        dataKey="depth"
        unit="m"
        color="#818CF8"
        dangerColor="#FF2D55"
        dangerThreshold={{ direction: "above", value: 2.5 }}
        domain={[0, 6]}
        refLine={{ value: 2.5, color: "#FFB800", label: "ALERT" }}
      />
    </div>
  );
};

export default Charts;
