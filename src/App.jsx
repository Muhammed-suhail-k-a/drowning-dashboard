// ============================================================
// App.jsx — Root component
// Wires together all components, hooks, and simulation.
// ============================================================

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Users, ShieldCheck, ShieldAlert, Activity } from "lucide-react";

import Header from "./components/Header";
import StatCard from "./components/StatCard";
import LiveTable from "./components/LiveTable";
import Charts from "./components/Charts";
import DangerAlert from "./components/DangerAlert";
import HistoryPanel from "./components/HistoryPanel";

import { useLiveData, useHistory } from "./hooks/useLiveData";
import { startSimulation } from "./utils/simulator";

function App() {
  const { persons, dangerPersons, stats, chartData } = useLiveData();
  const history = useHistory();

  // Simulation state
  const [isSimulating, setIsSimulating] = useState(false);
  const stopSimRef = useRef(null);

  const handleToggleSimulation = useCallback(() => {
    if (isSimulating) {
      // Stop
      if (stopSimRef.current) stopSimRef.current();
      stopSimRef.current = null;
      setIsSimulating(false);
    } else {
      // Start
      const stop = startSimulation(4000); // update every 4 seconds
      stopSimRef.current = stop;
      setIsSimulating(true);
    }
  }, [isSimulating]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stopSimRef.current) stopSimRef.current();
    };
  }, []);

  // Live clock refresh for header
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-surface-900 font-body text-white">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-64 -left-64 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-64 -right-64 w-[600px] h-[600px] rounded-full bg-safe/5 blur-3xl" />
        {dangerPersons.length > 0 && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-danger/3 blur-3xl animate-pulse" />
        )}
      </div>

      {/* Header */}
      <Header
        isSimulating={isSimulating}
        onToggleSimulation={handleToggleSimulation}
        isOnline={stats.systemOnline}
      />

      {/* Main layout */}
      <main className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* ── Simulation Banner ── */}
        {!isSimulating && persons.length === 0 && (
          <div className="bg-accent/10 border border-accent/30 rounded-2xl px-6 py-5 flex items-center gap-4 animate-slide-up">
            <Activity size={20} className="text-accent flex-shrink-0" />
            <div>
              <p className="font-display font-semibold text-white">
                No live data detected
              </p>
              <p className="text-gray-400 text-sm font-body mt-0.5">
                Press <span className="font-mono text-accent">Start Sim</span> to generate realistic multi-person sensor data, or connect a real Firebase project and sensor device.
              </p>
            </div>
          </div>
        )}

        {/* ── Overview Cards ── */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Users}
            label="Total Monitored"
            value={stats.total}
            sublabel="Wristband sensors active"
          />
          <StatCard
            icon={ShieldCheck}
            label="Safe"
            value={stats.safe}
            variant="safe"
            sublabel="Normal vitals detected"
          />
          <StatCard
            icon={ShieldAlert}
            label="Danger"
            value={stats.danger}
            variant={stats.danger > 0 ? "danger" : "default"}
            sublabel={stats.danger > 0 ? "Immediate response needed" : "No incidents"}
          />
          <StatCard
            icon={Activity}
            label="System Status"
            value={stats.systemOnline ? "ONLINE" : "OFFLINE"}
            variant={stats.systemOnline ? "safe" : "warning"}
            sublabel={isSimulating ? "Simulation active" : "Awaiting data"}
          />
        </section>

        {/* ── Live Charts ── */}
        <section>
          <h2 className="font-display font-semibold text-gray-400 text-sm uppercase tracking-widest mb-4">
            Vitals Overview
          </h2>
          <Charts chartData={chartData} />
        </section>

        {/* ── Live Table ── */}
        <section>
          <h2 className="font-display font-semibold text-gray-400 text-sm uppercase tracking-widest mb-4">
            Real-Time Monitoring
          </h2>
          <LiveTable persons={persons} />
        </section>

        {/* ── Event Log ── */}
        <section>
          <h2 className="font-display font-semibold text-gray-400 text-sm uppercase tracking-widest mb-4">
            Event History
          </h2>
          <HistoryPanel history={history} />
        </section>

        {/* Footer */}
        <footer className="text-center font-mono text-xs text-gray-600 pb-4">
          AquaGuard v1.0 · Firebase Firestore · Real-time Drowning Detection System
        </footer>
      </main>

      {/* ── Danger Alert Modal ── */}
      <DangerAlert dangerPersons={dangerPersons} />
    </div>
  );
}

export default App;
