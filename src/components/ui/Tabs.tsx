"use client";

import { useState } from "react";

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  children: (activeTab: string) => React.ReactNode;
}

export default function Tabs({ tabs, defaultTab, children }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  return (
    <div>
      <div style={{ display: "flex", gap: 0, marginBottom: 12, borderBottom: "1px solid #999" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "4px 14px",
              fontSize: "12px",
              fontFamily: "'Verdana', sans-serif",
              border: "1px solid #999",
              borderBottom: activeTab === tab.id ? "1px solid #fffff8" : "1px solid #999",
              background: activeTab === tab.id ? "#fffff8" : "#ddd",
              fontWeight: activeTab === tab.id ? "bold" : "normal",
              cursor: "pointer",
              marginBottom: -1,
              borderRadius: "3px 3px 0 0",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {children(activeTab)}
    </div>
  );
}
