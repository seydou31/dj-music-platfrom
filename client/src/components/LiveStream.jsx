import { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import "../blocks/livestream.css";

function LiveStream() {
  const { isLoggedIn } = useContext(AuthContext);
  const [streamUrl, setStreamUrl] = useState(localStorage.getItem("streamUrl") || "");
  const [inputUrl, setInputUrl] = useState("");

  const getEmbedUrl = (url) => {
    if (!url) return null;

    // YouTube
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (ytMatch) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
    }

    // Twitch channel
    const twitchChannel = url.match(/twitch\.tv\/([a-zA-Z0-9_]+)/);
    if (twitchChannel) {
      return `https://player.twitch.tv/?channel=${twitchChannel[1]}&parent=${window.location.hostname}`;
    }

    return null;
  };

  const handleSetStream = (e) => {
    e.preventDefault();
    setStreamUrl(inputUrl);
    localStorage.setItem("streamUrl", inputUrl);
    setInputUrl("");
  };

  const handleClearStream = () => {
    setStreamUrl("");
    localStorage.removeItem("streamUrl");
  };

  const embedUrl = getEmbedUrl(streamUrl);

  return (
    <section className="livestream">
      <div className="livestream__container">
        <h2 className="livestream__title">Live Stream</h2>

        {isLoggedIn && (
          <div className="livestream__admin">
            <form onSubmit={handleSetStream} className="livestream__form">
              <input
                type="url"
                placeholder="Paste YouTube or Twitch URL..."
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                className="livestream__input"
                required
              />
              <button type="submit" className="livestream__set-btn">
                Set Stream
              </button>
            </form>
            {streamUrl && (
              <button onClick={handleClearStream} className="livestream__clear-btn">
                Clear Stream
              </button>
            )}
          </div>
        )}

        {embedUrl ? (
          <div className="livestream__player">
            <iframe
              src={embedUrl}
              title="Live Stream"
              className="livestream__iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="livestream__offline">
            <div className="livestream__offline-icon">&#x1F4E1;</div>
            <h3 className="livestream__offline-title">Currently Offline</h3>
            <p className="livestream__offline-text">
              No live stream right now. Follow me on social media to get notified when I go live!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default LiveStream;
