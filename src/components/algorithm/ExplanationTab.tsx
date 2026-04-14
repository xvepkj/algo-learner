"use client";

interface ExplanationTabProps {
  content: string;
}

export default function ExplanationTab({ content }: ExplanationTabProps) {
  const paragraphs = content.split("\n\n");

  return (
    <div style={{ fontSize: "13px", lineHeight: "1.6", maxWidth: 600 }}>
      {paragraphs.map((paragraph, i) => {
        const trimmed = paragraph.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={i} style={{ fontSize: "15px", margin: "16px 0 6px 0", color: "#336699" }}>
              {trimmed.slice(4)}
            </h3>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={i} style={{ fontSize: "16px", margin: "20px 0 8px 0", color: "#336699" }}>
              {trimmed.slice(3)}
            </h2>
          );
        }

        if (trimmed.includes("\n- ") || trimmed.startsWith("- ")) {
          const items = trimmed.split("\n").filter((line) => line.startsWith("- "));
          return (
            <ul key={i} style={{ margin: "6px 0", paddingLeft: 20 }}>
              {items.map((item, j) => (
                <li key={j}>{renderInline(item.slice(2))}</li>
              ))}
            </ul>
          );
        }

        if (/^\d+\./.test(trimmed)) {
          const items = trimmed.split("\n").filter((line) => /^\d+\./.test(line));
          return (
            <ol key={i} style={{ margin: "6px 0", paddingLeft: 20 }}>
              {items.map((item, j) => (
                <li key={j}>{renderInline(item.replace(/^\d+\.\s*/, ""))}</li>
              ))}
            </ol>
          );
        }

        return (
          <p key={i} style={{ margin: "8px 0" }}>
            {renderInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    const codeMatch = remaining.match(/`(.+?)`/);

    let nextMatch: { match: RegExpMatchArray; type: "bold" | "code" } | null = null;
    if (boldMatch && codeMatch) {
      nextMatch =
        (boldMatch.index ?? Infinity) < (codeMatch.index ?? Infinity)
          ? { match: boldMatch, type: "bold" }
          : { match: codeMatch, type: "code" };
    } else if (boldMatch) {
      nextMatch = { match: boldMatch, type: "bold" };
    } else if (codeMatch) {
      nextMatch = { match: codeMatch, type: "code" };
    }

    if (!nextMatch || nextMatch.match.index === undefined) {
      parts.push(remaining);
      break;
    }

    if (nextMatch.match.index > 0) {
      parts.push(remaining.slice(0, nextMatch.match.index));
    }

    if (nextMatch.type === "bold") {
      parts.push(<b key={key++}>{nextMatch.match[1]}</b>);
    } else {
      parts.push(
        <code
          key={key++}
          style={{ background: "#eee", padding: "1px 4px", fontSize: "12px", fontFamily: "'Courier New', monospace" }}
        >
          {nextMatch.match[1]}
        </code>
      );
    }

    remaining = remaining.slice(nextMatch.match.index + nextMatch.match[0].length);
  }

  return parts.length === 1 && typeof parts[0] === "string" ? parts[0] : <>{parts}</>;
}
