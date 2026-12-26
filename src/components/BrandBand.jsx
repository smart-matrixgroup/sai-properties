import { site } from '../data.js';

export default function BrandBand() {
  return (
    <section className="brandband" id="brand" aria-labelledby="bb-h">
      <div className="wrap">
        <div className="bb">
          <div className="bb__copy">
            <p className="bb__pre reveal">We don't just sell</p>
            {" "}
            <h2 id="bb-h" className="bb__big reveal">Properties</h2>
            {" "}
            <p className="bb__post reveal">
              {"We find your "}
              <em>future.</em>
            </p>
            {" "}
            <ul className="bb__feats">
              <li className="reveal">
                <svg>
                  <use href="#i-home" />
                </svg>
                Premium homes
              </li>
              {" "}
              <li className="reveal">
                <svg>
                  <use href="#i-pin" />
                </svg>
                Prime locations
              </li>
              {" "}
              <li className="reveal">
                <svg>
                  <use href="#i-hand" />
                </svg>
                Trusted deals
              </li>
              {" "}
              <li className="reveal">
                <svg>
                  <use href="#i-chart" />
                </svg>
                Better returns
              </li>
            </ul>
            {" "}
            <div className="bb__cta">
              <div className="bb__where">
                <b>Luxury apartments & villas</b>
                <span>Dubai | Sharjah | Palm Jumeirah</span>
                <i>Live the lifestyle you deserve.</i>
              </div>
              {" "}
              <a className="bb__call" href={`tel:${site.phone}`}>
                <span className="bb__ic">
                  <svg>
                    <use href="#i-phone" />
                  </svg>
                </span>
                <span>
                  <small>Book your site visit</small>
                  <b>{site.phoneDisplay}</b>
                </span>
              </a>
            </div>
          </div>
          {" "}
          <figure className="bb__img reveal-clip">
            <img src="assets/img/dubai-poster.jpg" width="736" height="981" alt="Poster of Dubai landmarks rising out of a map: Burj Al Arab, Museum of the Future, Dubai Creek and the desert" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
