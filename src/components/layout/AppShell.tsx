"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div>
      {/* Top banner */}
      <div
        style={{
          background: "#336699",
          color: "#fff",
          padding: "6px 12px",
          fontFamily: "'Verdana', 'Geneva', sans-serif",
          fontSize: "16px",
          fontWeight: "bold",
          borderBottom: "2px outset #4477aa",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="retro-btn lg:hidden"
            style={{ color: "#000", fontSize: "11px", padding: "2px 6px" }}
          >
            Menu
          </button>
          <span>AlgoLearn</span>
          <span style={{ fontSize: "11px", fontWeight: "normal", opacity: 0.8, marginLeft: 4 }}>
            Algorithm Reference &amp; Visualizer
          </span>
        </div>
        <span style={{ fontSize: "10px", fontWeight: "normal", opacity: 0.6 }}>
          [Space: play/pause] [Arrows: step] [R: reset]
        </span>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 36px)" }}>
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main style={{ flex: 1, padding: "12px 16px", overflow: "auto", background: "#fffff8" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
