import { Link } from "react-router-dom";
import "../blocks/hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay">
        <div className="hero__content">
          <h1 className="hero__title">Feel The Beat</h1>
          <p className="hero__subtitle">
            Music Producer &bull; DJ &bull; Live Performer
          </p>
          <div className="hero__actions">
            <Link to="/music" className="hero__btn hero__btn_primary">
              Browse Music
            </Link>
            <Link to="/dj-services" className="hero__btn hero__btn_secondary">
              Book Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
