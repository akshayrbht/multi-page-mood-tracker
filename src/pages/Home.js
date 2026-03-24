import React, { useState } from "react";

function Home() {
  const [mood, setMood] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Mood Tracker</h1>
      <input
        type="text"
        placeholder="Enter your mood"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        style={{ padding: "5px", fontSize: "16px", marginRight: "10px" }}
      />
      <button
        onClick={() => alert(`Your mood is: ${mood}`)}
        style={{ padding: "5px 10px", fontSize: "16px" }}
      >
        Save Mood
      </button>
      <p style={{ marginTop: "10px" }}>Your mood: {mood}</p>
    </div>
  );
}

export default Home;