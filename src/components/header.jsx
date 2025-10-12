// src/components/header.jsx
// Simple header component for the PodcastApp

/**
 * Header component that displays the application title and sorting options.
 *
 * @component
 * @example
 * return (
 *   <Header />
 * )
 *
 * @returns {JSX.Element} The header section of the PodcastApp, including the app title and a sort dropdown.
 */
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
