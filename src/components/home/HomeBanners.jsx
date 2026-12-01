
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import "./HomeBanners.css";
import farmhouseBg from "../../assets/farmhouse.png";

export default function HomeBanners() {
  return (
    <section className="vd-hero-grid">

      {/* FARMHOUSE BANNER — FIRST */}
      <article
        className="vd-hero-banner vd-hero-retreat"
        style={{ "--hero-bg": `url(${farmhouseBg})` }}
      >
        <div className="vd-hero-overlay" />

        <div className="vd-hero-content">
          <span className="vd-hero-tag">
            ✦ THE VEDIKA FARMHOUSE STAYS
          </span>

          <h1>Escape to Your Private Getaway</h1>

          {/* <p>
            Discover beautiful farmhouses with private pools,
            lawns and peaceful weekend escapes near Hyderabad.
          </p> */}

          <div className="vd-hero-actions">
            <Link to="/farmhouses" className="vd-primary-button">
              Explore Farmhouses <ArrowRight size={15} />
            </Link>
          </div>

          <span className="vd-hero-note">
            Private pools · Spacious lawns · Weekend stays
          </span>
        </div>
      </article>

      {/* BANQUET BANNER — SECOND */}
      <article className="vd-hero-banner vd-hero-banquet">
        <div className="vd-hero-overlay" />

        <div className="vd-hero-content">
          <span className="vd-hero-tag">
            ✦ THE VEDIKA BANQUET HALLS
          </span>

          <h2>Celebrate Your Special Moments</h2>

          {/* <p>
            Beautiful venues for weddings, celebrations,
            family gatherings and unforgettable events.
          </p> */}

          <div className="vd-hero-actions">
            <Link
              to="/farmhouses?type=banquet"
              className="vd-light-button"
            >
              Explore Banquet Halls <ArrowRight size={15} />
            </Link>
          </div>

          <span className="vd-hero-note">
            Weddings · Parties · Celebrations
          </span>
        </div>
      </article>

    </section>
  );
}
