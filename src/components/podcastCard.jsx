// src/components/podcastCard.jsx
// Card component to display basic podcast details

/**
 * Displays an individual podcast card containing its image, title, genre, and last updated date.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object} props.podcast - The podcast data to display.
 * @param {string} props.podcast.image - The URL of the podcast's cover image.
 * @param {string} props.podcast.title - The title of the podcast.
 * @param {string} props.podcast.genre - The genre or category of the podcast.
 * @param {string|number|Date} props.podcast.updated - The date the podcast was last updated.
 *
 * @returns {JSX.Element} A card element displaying podcast details.
 *
 * @example
 * const podcast = {
 *   image: "https://example.com/cover.jpg",
 *   title: "The Tech Hour",
 *   genre: "Technology",
 *   updated: "2025-10-10"
 * };
 *
 * return <PodcastCard podcast={podcast} />;
 */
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
