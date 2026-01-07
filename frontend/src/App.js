import React from "react";
import Planner from "./components/Planner";

/**
 * Simple app shell. The Planner component handles the form and shows recommendations.
 */
export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>AI Travel Planner</h1>
      <p>Enter your preferences and get simple AI-driven travel recommendations.</p>
      <Planner />
    </div>
  );
}
