// src/components/podcastGrid.jsx
// Displays all podcasts in a responsive grid layout

import React from "react";
import PodcastCard from "./podcastCard";

/**
 * Displays a grid of podcast cards.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object[]} props.podcasts - The list of podcast objects to display.
 * @param {string|number} props.podcasts[].id - The unique ID of the podcast.
 * @param {string} props.podcasts[].image - The URL of the podcast’s cover image.
 * @param {string} props.podcasts[].title - The podcast’s title.
 * @param {string} props.podcasts[].genre - The podcast’s genre or category.
 * @param {string|number|Date} props.podcasts[].updated - The date the podcast was last updated.
 *
 * @returns {JSX.Element} A grid layout displaying multiple {@link PodcastCard} components.
 *
 * @example
 * const podcasts = [
 *   { id: 1, image: "cover.jpg", title: "The Daily Talk", genre: "News", updated: "2025-10-10" },
 *   { id: 2, image: "cover2.jpg", title: "Tech Buzz", genre: "Technology", updated: "2025-10-09" },
 * ];
 *
 * return <PodcastGrid podcasts={podcasts} />;
 */
export default function PodcastGrid({ podcasts }) {
  return (
    <main className="grid">
      {podcasts.map((podcast) => (
        <PodcastCard key={podcast.id} podcast={podcast} />
      ))}
    </main>
  );
}
