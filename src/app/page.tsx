"use client";

import Link from "next/link";
import { categories } from "@/data/categories";
import { getAlgorithmsByCategory } from "@/data/algorithms";
import { algorithmList } from "@/data/algorithms";

export default function Home() {
  return (
    <div style={{ maxWidth: 640 }}>
      <h1 style={{ fontSize: "20px", margin: "0 0 4px 0" }}>
        Welcome to AlgoLearn
      </h1>
      <p style={{ color: "#555", fontSize: "13px", margin: "0 0 16px 0" }}>
        A collection of algorithms with explanations, pseudocode, and step-by-step visualizations.
        <br />
        Select an algorithm from the sidebar or browse below.
      </p>

      <hr />

      <table
        cellPadding={4}
        cellSpacing={0}
        style={{ borderCollapse: "collapse", width: "100%", fontSize: "13px" }}
      >
        <thead>
          <tr style={{ background: "#ddd", textAlign: "left" }}>
            <th style={{ borderBottom: "2px solid #999", padding: "4px 8px" }}>Category</th>
            <th style={{ borderBottom: "2px solid #999", padding: "4px 8px" }}>Algorithms</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category, idx) => {
            const algos = getAlgorithmsByCategory(category.id);
            return (
              <tr key={category.id} style={{ background: idx % 2 === 0 ? "#f5f5ee" : "#fff" }}>
                <td
                  style={{
                    padding: "4px 8px",
                    fontWeight: "bold",
                    verticalAlign: "top",
                    borderBottom: "1px solid #ddd",
                    whiteSpace: "nowrap",
                    color: "#336699",
                  }}
                >
                  {category.name}
                </td>
                <td style={{ padding: "4px 8px", borderBottom: "1px solid #ddd" }}>
                  {algos.map((algo, i) => (
                    <span key={algo.slug}>
                      <Link href={`/algorithms/${algo.slug}`}>{algo.name}</Link>
                      {i < algos.length - 1 && " | "}
                    </span>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <hr />

      <p style={{ fontSize: "11px", color: "#888" }}>
        {algorithmList.length} algorithms across {categories.length} categories.
      </p>
    </div>
  );
}
