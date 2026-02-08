import { useState, useEffect } from "react";
import { getArtists } from "../utils/api";
import ArtistCard from "./ArtistCard";
import "../blocks/artists.css";

function Artists() {
  const [artists, setArtists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getArtists()
      .then(setArtists)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <div className="artists__loading">Loading artists...</div>;
  }

  return (
    <section className="artists">
      <div className="artists__container">
        <h2 className="artists__title">Featured Artists</h2>
        <p className="artists__subtitle">Check out these talented artists I work with</p>

        {artists.length === 0 ? (
          <p className="artists__empty">No featured artists yet. Check back soon!</p>
        ) : (
          <div className="artists__grid">
            {artists.map((artist) => (
              <ArtistCard key={artist._id} artist={artist} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Artists;
