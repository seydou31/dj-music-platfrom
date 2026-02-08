import { UPLOADS_URL } from "../utils/constants";
import "../blocks/artists.css";

function ArtistCard({ artist }) {
  const imageSrc = artist.image ? `${UPLOADS_URL}/${artist.image}` : null;
  const { socialLinks } = artist;

  return (
    <div className="artist-card">
      {imageSrc ? (
        <img src={imageSrc} alt={artist.name} className="artist-card__image" />
      ) : (
        <div className="artist-card__image-placeholder">
          <span className="artist-card__initials">
            {artist.name.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      <div className="artist-card__content">
        <h3 className="artist-card__name">{artist.name}</h3>
        {artist.genre && <p className="artist-card__genre">{artist.genre}</p>}
        {artist.bio && <p className="artist-card__bio">{artist.bio}</p>}
        <div className="artist-card__socials">
          {socialLinks?.instagram && (
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="artist-card__social">Instagram</a>
          )}
          {socialLinks?.twitter && (
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="artist-card__social">Twitter</a>
          )}
          {socialLinks?.spotify && (
            <a href={socialLinks.spotify} target="_blank" rel="noopener noreferrer" className="artist-card__social">Spotify</a>
          )}
          {socialLinks?.soundcloud && (
            <a href={socialLinks.soundcloud} target="_blank" rel="noopener noreferrer" className="artist-card__social">SoundCloud</a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ArtistCard;
