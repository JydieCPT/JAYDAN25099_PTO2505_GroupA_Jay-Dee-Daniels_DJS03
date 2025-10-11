import { useEffect, useState } from "react";
import { fetchPodcasts } from "./api/fetchPodcasts";
import PodcastGrid from "./components/podcastGrid";
import Header from "./components/header";

function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchPodcasts();
        setPodcasts(data);
      } catch (err) {
        setError("Failed to load podcasts. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p>Loading podcasts...</p>;
  if (error) return <p>{error}</p>;
  if (podcasts.length === 0) return <p>No podcasts found.</p>;

  return (
    <div>
      <Header />
      <PodcastGrid podcasts={podcasts} />
    </div>
  );
}

export default App;
