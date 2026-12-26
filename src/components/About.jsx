import { site, area } from '../data.js';

export default function About() {
  return (
    <section className="about sec" id="about" aria-labelledby="about-h">
      <svg className="ribbon" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g className="ribbon__a">
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170L1440,330C1200,320 1040,460 820,480C580,500 360,420 0,520Z" fill="url(#rbA)" opacity=".5" />
          <path d="M0,480C260,430 480,380 700,410C920,440 1120,330 1440,290L1440,360C1160,380 960,500 720,500C480,500 280,470 0,540Z" fill="url(#rbB)" />
        </g>
        <g className="ribbon__b">
          <image href="assets/img/rb-glow-blue.webp" x="-40" y="0" width="1520" height="600" preserveAspectRatio="none" />
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170" fill="none" stroke="url(#rbL)" strokeWidth="1.4" />
          <path d="M0,525C300,475 560,425 820,452C1060,478 1240,402 1440,362" fill="none" stroke="url(#rbG)" strokeWidth="1.6" />
        </g>
      </svg>
      {" "}
      <svg className="cv cv--dome" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V70C300 70 470 0 720 0S1140 70 1440 70V90Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="about__grid">
          <div className="about__copy">
            <p className="kicker reveal">Who we are</p>
            {" "}
            <h2 id="about-h" className="h-big split-words">
              {"A decade of UAE property, handled with "}
              <em>integrity.</em>
            </h2>
            {" "}
            <p className="about__lead reveal">{`Operating from our office in ${area}, we leverage deep market knowledge and a vast global network to offer unparalleled real estate solutions.`}</p>
            {" "}
            <p className="muted reveal">From finding your first home to building a diversified real estate portfolio, we provide comprehensive services tailored to every stage of your property journey.</p>
            {" "}
            <div className="director reveal">
              <img src="assets/img/vaikunthan.webp" alt="K. Vaikunthan, Director of SAI Properties FZ-LLC, real estate agent in Dubai" width="900" height="495" loading="lazy" />
              {" "}
              <div className="director__txt">
                <p className="director__name">K. Vaikunthan</p>
                {" "}
                <p className="director__role">Director, SAI Properties FZ-LLC</p>
                {" "}
                <a className="director__aw" href="#awards">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4.5a3.5 3.5 0 0 0 3.6 4.6M16 5h3.5a3.5 3.5 0 0 1-3.6 4.6M12 13v4M8.5 21h7M9.5 17h5l.5 4h-6z" /></svg>
                  Azizi award
                </a>
                {" "}
                <a className="director__pf" href="https://www.vaikunthan.com/" target="_blank" rel="noopener">
                  <svg>
                    <use href="#i-globe" />
                  </svg>
                  View portfolio
                </a>
              </div>
              {" "}
              <div className="director__act">
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp K. Vaikunthan">
                  <svg>
                    <use href="#i-wa" />
                  </svg>
                </a>
                {" "}
                <a href={`tel:${site.phone}`} aria-label="Call K. Vaikunthan">
                  <svg>
                    <use href="#i-phone" />
                  </svg>
                </a>
                {" "}
                <a href={`mailto:${site.email}`} aria-label="Email K. Vaikunthan">
                  <svg>
                    <use href="#i-mail" />
                  </svg>
                </a>
              </div>
            </div>
            {" "}
            <dl className="minis">
              <div>
                <dd>
                  <span data-count="200">0</span>
                  +
                </dd>
                <dt>Properties sold</dt>
              </div>
              {" "}
              <div>
                <dd>
                  <span data-count="50">0</span>
                  +
                </dd>
                <dt>Luxury projects</dt>
              </div>
              {" "}
              <div>
                <dd>
                  <span data-count="500">0</span>
                  +
                </dd>
                <dt>Happy clients</dt>
              </div>
            </dl>
          </div>
          {" "}
          <div className="mosaic">
            <figure className="mo mo--film">
              <div className="sky__film" id="oval">
                <video id="ovalVid" src="assets/video/hero.mp4" poster="assets/img/u1.webp" muted loop playsInline preload="none" aria-label="Azizi residence film: exterior, living room and bedroom" />
              </div>
              {" "}
              <button className="sky__play" id="ovalPlay">
                <span>
                  <svg>
                    <use href="#i-play" />
                  </svg>
                </span>
                Watch the film
              </button>
            </figure>
            {" "}
            <figure className="mo mo--img">
              <img src="assets/img/u3.webp" alt="Bright living and dining room in a family home in Dubai" loading="lazy" />
            </figure>
            {" "}
            <div className="mo mo--card">
              <b>
                <span data-count="10">0</span>
                +
              </b>
              {" "}
              <p>years helping families and investors buy across the UAE</p>
              {" "}
              <a className="mo__link" href="#contact">
                {"Talk to our team "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
