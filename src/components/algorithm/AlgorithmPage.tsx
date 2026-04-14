"use client";

import { Algorithm } from "@/lib/types";
import Tabs from "@/components/ui/Tabs";
import ExplanationTab from "./ExplanationTab";
import PseudocodeTab from "./PseudocodeTab";
import VisualizationTab from "./VisualizationTab";

interface AlgorithmPageProps {
  algorithm: Algorithm;
}

const tabs = [
  { id: "visualization", label: "Visualization" },
  { id: "explanation", label: "Explanation" },
  { id: "pseudocode", label: "Pseudocode" },
];

export default function AlgorithmPage({ algorithm }: AlgorithmPageProps) {
  return (
    <div style={{ maxWidth: 700 }}>
      <h1 style={{ fontSize: "18px", margin: "0 0 2px 0" }}>{algorithm.name}</h1>
      <p style={{ color: "#555", fontSize: "12px", margin: "0 0 4px 0" }}>
        {algorithm.description}
      </p>
      <p style={{ fontFamily: "'Courier New', monospace", fontSize: "12px", color: "#666", margin: "0 0 12px 0" }}>
        Time: {algorithm.timeComplexity.worst} &middot; Space: {algorithm.spaceComplexity}
      </p>

      <Tabs tabs={tabs} defaultTab="visualization">
        {(activeTab) => (
          <>
            {activeTab === "explanation" && (
              <ExplanationTab content={algorithm.explanation} />
            )}
            {activeTab === "pseudocode" && (
              <PseudocodeTab code={algorithm.pseudocode} />
            )}
            {activeTab === "visualization" && (
              <VisualizationTab slug={algorithm.slug} />
            )}
          </>
        )}
      </Tabs>
    </div>
  );
}
