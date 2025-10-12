// src/api/fetchPodcasts.js
// Function to fetch podcast data from the provided API endpoint

/**
 * Fetches the list of podcasts from the Podcast API.
 *
 * @async
 * @function fetchPodcasts
 * @returns {Promise<Object[]>} A promise that resolves to an array of podcast objects.
 * @throws {Error} Throws an error if the fetch request fails or returns a non-OK status.
 *
 * @example
 * fetchPodcasts()
 *   .then(podcasts => console.log(podcasts))
 *   .catch(error => console.error("Failed to load podcasts:", error));
 */
export async function fetchPodcasts() {
  const API_URL = "https://podcast-api.netlify.app/";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching podcasts:", error);
    throw error;
  }
}
