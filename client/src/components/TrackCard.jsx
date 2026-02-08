import { UPLOADS_URL } from "../utils/constants";
import "../blocks/music.css";

function TrackCard({ track, onPlay, onBuy, isPlaying }) {
  const coverSrc = track.coverImage
    ? `${UPLOADS_URL}/${track.coverImage}`
    : null;

  return (
    <div className="track-card">
      <div className="track-card__cover" onClick={() => onPlay(track)}>
        {coverSrc ? (
          <img src={coverSrc} alt={track.title} className="track-card__image" />
        ) : (
          <div className="track-card__placeholder">
            <span className="track-card__icon">{isPlaying ? "||" : "\u266B"}</span>
          </div>
        )}
      </div>
      <div className="track-card__details">
        <h3 className="track-card__title">{track.title}</h3>
        <p className="track-card__artist">{track.artist}</p>
        <p className="track-card__meta">
          {track.genre && <span className="track-card__genre">{track.genre}</span>}
          {track.duration && <span className="track-card__duration">{track.duration}</span>}
        </p>
      </div>
      <div className="track-card__actions">
        <span className="track-card__price">${track.price.toFixed(2)}</span>
        <button className="track-card__buy-btn" onClick={() => onBuy(track._id)}>
          Buy
        </button>
      </div>
    </div>
  );
}

export default TrackCard;
