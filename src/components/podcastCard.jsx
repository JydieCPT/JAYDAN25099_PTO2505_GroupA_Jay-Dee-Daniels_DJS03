// src/components/podcastCard.jsx
// Card component to display basic podcast details

import React from "react";
import { formatDate } from "../utils/formatDate";

export default function PodcastCard({ podcast }) {
  return (
    <div className="card">
      <img src={podcast.image} alt={podcast.title} />
      <h3>{podcast.title}</h3>
      <p>{podcast.genre}</p>
      <p className="updated-text">
        Last updated: {formatDate(podcast.updated)}
      </p>
    </div>
  );
}
