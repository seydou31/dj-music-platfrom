import "../blocks/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__brand">DJ Platform</p>
        <div className="footer__links">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__link">Instagram</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__link">Twitter</a>
          <a href="https://soundcloud.com" target="_blank" rel="noopener noreferrer" className="footer__link">SoundCloud</a>
          <a href="https://spotify.com" target="_blank" rel="noopener noreferrer" className="footer__link">Spotify</a>
        </div>
        <p className="footer__copy">&copy; {new Date().getFullYear()} DJ Platform. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
