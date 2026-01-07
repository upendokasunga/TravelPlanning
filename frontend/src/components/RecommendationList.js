import React from "react";

/**
 * Simple presentational component that lists recommendation items.
 */
export default function RecommendationList({ items }) {
  if (!items || items.length === 0) {
    return <div>No recommendations yet.</div>;
  }
  return (
    <div>
      <h2>Recommendations</h2>
      <ul>
        {items.map((it, idx) => (
          <li key={idx} style={{ marginBottom: 12 }}>
            <strong>{it.name} — {it.country} (score: {it.score ?? "n/a"})</strong>
            <div style={{ fontSize: 14 }}>{it.description}</div>
            <div style={{ fontSize: 12, color: "#555" }}>Tags: {it.tags && it.tags.join(", ")}</div>
            <div style={{ fontSize: 12, color: "#555" }}>Avg cost: ${it.average_cost}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
