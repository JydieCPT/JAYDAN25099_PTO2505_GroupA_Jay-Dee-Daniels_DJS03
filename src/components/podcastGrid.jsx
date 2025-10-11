// src/components/podcastGrid.jsx
// Displays all podcasts in a responsive grid layout

import React from "react";
import PodcastCard from "./podcastCard";

export default function PodcastGrid({ podcasts }) {
  return (
    <main className="grid">
      {podcasts.map((podcast) => (
        <PodcastCard key={podcast.id} podcast={podcast} />
      ))}
    </main>
  );
}
