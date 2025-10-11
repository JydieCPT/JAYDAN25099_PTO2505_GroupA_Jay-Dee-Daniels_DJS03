// src/api/fetchPodcasts.js
// Function to fetch podcast data from the provided API endpoint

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
