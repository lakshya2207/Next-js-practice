"use client";
import React, { useState } from "react";

export default function Dashboard() {
  const [inputValue, setInputValue] = useState("");
  console.log("dashboard");
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Dashboard</h1>
      <input
        type="text"
        placeholder="Type something..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "0.5rem", fontSize: "1rem", marginBottom: "1rem" }}
      />
      <h2>Input Value: {inputValue}</h2>
    </div>
  );
}
