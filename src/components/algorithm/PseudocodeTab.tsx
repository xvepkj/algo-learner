"use client";

interface PseudocodeTabProps {
  code: string;
  highlightLine?: number;
}

export default function PseudocodeTab({ code, highlightLine }: PseudocodeTabProps) {
  const lines = code.split("\n");

  return (
    <div
      style={{
        border: "2px inset #ccc",
        background: "#fffff0",
        fontFamily: "'Courier New', Courier, monospace",
        fontSize: "13px",
        lineHeight: "1.6",
        overflow: "auto",
        maxWidth: 600,
      }}
    >
      <table cellPadding={0} cellSpacing={0} style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const isHighlighted = highlightLine !== undefined && lineNum === highlightLine;
            return (
              <tr
                key={i}
                style={{
                  background: isHighlighted ? "#ffffcc" : undefined,
                }}
              >
                <td
                  style={{
                    textAlign: "right",
                    padding: "0 8px 0 6px",
                    color: "#999",
                    borderRight: "1px solid #ddd",
                    userSelect: "none",
                    width: 1,
                    whiteSpace: "nowrap",
                    fontSize: "11px",
                  }}
                >
                  {lineNum}
                </td>
                <td style={{ padding: "0 8px", whiteSpace: "pre" }}>{line}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
