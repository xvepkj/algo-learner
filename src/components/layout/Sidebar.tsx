"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/categories";
import { getAlgorithmsByCategory } from "@/data/algorithms";
import { algorithmList } from "@/data/algorithms";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(categories.map((c) => c.id))
  );
  const [search, setSearch] = useState("");

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredAlgorithms = search
    ? algorithmList.filter(
        (a) =>
          a.name.toLowerCase().includes(search.toLowerCase()) ||
          a.description.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 40 }}
          className="lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`lg:block ${isOpen ? "block" : "hidden"}`}
        style={{
          width: 220,
          background: "#ececdf",
          borderRight: "2px outset #ccc",
          padding: "8px",
          fontFamily: "'Verdana', 'Geneva', sans-serif",
          fontSize: "12px",
          overflowY: "auto",
          position: isOpen ? "fixed" : undefined,
          top: isOpen ? 36 : undefined,
          left: isOpen ? 0 : undefined,
          bottom: isOpen ? 0 : undefined,
          zIndex: isOpen ? 50 : undefined,
        }}
      >
        {/* Search */}
        <div style={{ marginBottom: 8 }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            style={{ width: "100%", boxSizing: "border-box" }}
          />
        </div>

        {filteredAlgorithms ? (
          <div>
            <div style={{ color: "#666", fontSize: "10px", marginBottom: 4 }}>
              {filteredAlgorithms.length} result{filteredAlgorithms.length !== 1 ? "s" : ""}
            </div>
            {filteredAlgorithms.map((algo) => (
              <div key={algo.slug} style={{ padding: "2px 0" }}>
                <Link
                  href={`/algorithms/${algo.slug}`}
                  onClick={onClose}
                  style={{
                    fontWeight: pathname === `/algorithms/${algo.slug}` ? "bold" : "normal",
                    fontSize: "12px",
                  }}
                >
                  {algo.name}
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <nav>
            {categories.map((category) => {
              const algos = getAlgorithmsByCategory(category.id);
              const isExpanded = expandedCategories.has(category.id);
              return (
                <div key={category.id} style={{ marginBottom: 6 }}>
                  <div
                    onClick={() => toggleCategory(category.id)}
                    style={{
                      cursor: "pointer",
                      fontWeight: "bold",
                      color: "#336699",
                      padding: "3px 0",
                      borderBottom: "1px solid #ccc",
                      fontSize: "12px",
                      userSelect: "none",
                    }}
                  >
                    {isExpanded ? "[-]" : "[+]"} {category.name}
                  </div>
                  {isExpanded && (
                    <div style={{ paddingLeft: 12, paddingTop: 2 }}>
                      {algos.map((algo) => (
                        <div key={algo.slug} style={{ padding: "2px 0" }}>
                          <Link
                            href={`/algorithms/${algo.slug}`}
                            onClick={onClose}
                            style={{
                              fontWeight: pathname === `/algorithms/${algo.slug}` ? "bold" : "normal",
                              textDecoration: pathname === `/algorithms/${algo.slug}` ? "none" : "underline",
                              color: pathname === `/algorithms/${algo.slug}` ? "#000" : "#0000cc",
                              fontSize: "12px",
                            }}
                          >
                            {pathname === `/algorithms/${algo.slug}` ? "\u25B6 " : ""}{algo.name}
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        )}
      </aside>
    </>
  );
}
