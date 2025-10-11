// src/components/header.jsx
// Simple header component for the PodcastApp

import React from "react";

export default function Header() {
  return (
    <header className="app-header">
      <h1>🎧 PodcastApp</h1>
      <div className="filters">
        <label htmlFor="sort">Sort by:</label>
        <select id="sort" name="sort">
          <option value="recent">Most Recent</option>
          <option value="title">Title (A–Z)</option>
        </select>
      </div>
    </header>
  );
}
