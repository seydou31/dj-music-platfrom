import { useState, useEffect } from "react";
import { getTracks, checkoutTrack } from "../utils/api";
import { UPLOADS_URL } from "../utils/constants";
import TrackCard from "./TrackCard";
import AudioPlayer from "./AudioPlayer";
import "../blocks/music.css";

function MusicStore() {
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getTracks()
      .then(setTracks)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const handlePlay = (track) => {
    setCurrentTrack(track);
  };

  const handleBuy = (trackId) => {
    checkoutTrack(trackId)
      .then((data) => {
        if (data.url) {
          window.location.href = data.url;
        }
      })
      .catch((err) => {
        console.error("Checkout error:", err);
        alert("Could not start checkout. Please try again.");
      });
  };

  if (isLoading) {
    return <div className="music__loading">Loading tracks...</div>;
  }

  return (
    <section className="music">
      <div className="music__container">
        <h2 className="music__title">Music Store</h2>
        <p className="music__subtitle">Browse and buy beats, tracks, and albums</p>

        {tracks.length === 0 ? (
          <p className="music__empty">No tracks available yet. Check back soon!</p>
        ) : (
          <div className="music__grid">
            {tracks.map((track) => (
              <TrackCard
                key={track._id}
                track={track}
                onPlay={handlePlay}
                onBuy={handleBuy}
                isPlaying={currentTrack?._id === track._id}
              />
            ))}
          </div>
        )}

        {currentTrack && (
          <div className="music__player-bar">
            <AudioPlayer
              src={currentTrack.audioFile ? `${UPLOADS_URL}/${currentTrack.audioFile}` : ""}
              title={currentTrack.title}
              artist={currentTrack.artist}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default MusicStore;
