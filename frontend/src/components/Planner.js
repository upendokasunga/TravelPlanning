import React, { useState } from "react";
import RecommendationList from "./RecommendationList";

/**
 * Planner component collects user preferences and calls the backend API.
 * It keeps the UI minimal and easy to understand for beginners.
 */
export default function Planner() {
  const [budget, setBudget] = useState(2000);
  const [travelType, setTravelType] = useState("relax");
  const [season, setSeason] = useState("summer");
  const [tags, setTags] = useState([]);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);

  const availableTags = ["beach", "hiking", "culture", "adventure", "relax", "romantic", "city"];

  const toggleTag = (tag) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const prefs = { budget: Number(budget), travel_type: travelType, season, tags };
    try {
      // The proxy in package.json sends this to http://localhost:8000/api/recommendations/
      const res = await fetch("/api/recommendations/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs),
      });
      const data = await res.json();
      setRecommendations(data.recommendations);
    } catch (err) {
      console.error("Failed to fetch recommendations", err);
      setRecommendations([{ name: "Error fetching recommendations", description: String(err) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 800 }}>
      <form onSubmit={submit} style={{ marginBottom: 20 }}>
        <div style={{ marginBottom: 10 }}>
          <label>Budget (USD): </label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            min="0"
            style={{ width: 120 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Travel Type: </label>
          <select value={travelType} onChange={(e) => setTravelType(e.target.value)}>
            <option value="relax">Relax</option>
            <option value="adventure">Adventure</option>
            <option value="culture">Culture</option>
            <option value="romantic">Romantic</option>
          </select>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Preferred season: </label>
          <select value={season} onChange={(e) => setSeason(e.target.value)}>
            <option value="summer">Summer</option>
            <option value="spring">Spring</option>
            <option value="dry">Dry</option>
            <option value="winter">Winter</option>
          </select>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Tags: </label>
          <div>
            {availableTags.map((t) => (
              <label key={t} style={{ marginRight: 8 }}>
                <input type="checkbox" checked={tags.includes(t)} onChange={() => toggleTag(t)} /> {t}
              </label>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Get Recommendations"}
        </button>
      </form>

      {recommendations && <RecommendationList items={recommendations} />}
    </div>
  );
}
