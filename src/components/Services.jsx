import { services, site, countWord } from '../data.js';

export default function Services() {
  return (
    <section className="offer sec" id="services" aria-labelledby="services-h">
      <svg className="cv cv--scoop" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C380 0 470 72 720 72S1060 0 1440 0V90H0Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">What we offer</p>
            <h2 id="services-h" className="h-big split-words">
              {`${countWord(services.length)} ways we help you `}
              <em>own in the UAE.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">From the first viewing to the title deed and beyond, one team handles every stage of buying, selling and managing property.</p>
        </div>
        {" "}
        <div className="opanel" aria-roledescription="carousel" aria-label="Our core services">
          <div className="offer__bg" id="offerBg" aria-hidden="true" />
          {" "}
          <div className="opanel__in">
            <div className="offer__copy" id="offerCopy" aria-live="polite">
              <span className="offer__big" id="oBig" aria-hidden="true">01</span>
              {" "}
              <p className="offer__k" id="oKick">{services[0].category}</p>
              {" "}
              <h3 className="offer__h" id="oTitle">{services[0].title}</h3>
              {" "}
              <p className="offer__p" id="oDesc">{services[0].description}</p>
              {" "}
              <div className="btn-row">
                <a className="btn btn--gold magnetic" id="oCta" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
                  <svg>
                    <use href="#i-wa" />
                  </svg>
                  {" Ask on WhatsApp"}
                </a>
                {" "}
                <a className="btn btn--glass" href="#contact">Book a consultation</a>
              </div>
            </div>
            {" "}
            <div className="offer__view" id="offerView">
              <div className="offer__track" id="offerTrack">
                {services.slice(1).map(s => <article key={s.title}><p>{s.title}</p><p>{s.description}</p></article>)}
              </div>
            </div>
          </div>
          {" "}
          <div className="offer__ctrl">
            <button className="ibtn ibtn--glass ibtn--prev" id="oPrev" aria-label="Previous service">
              <svg>
                <use href="#i-arrow" />
              </svg>
            </button>
            {" "}
            <button className="ibtn ibtn--glass" id="oNext" aria-label="Next service">
              <svg>
                <use href="#i-arrow" />
              </svg>
            </button>
            {" "}
            <div className="obar" aria-hidden="true">
              <span id="oBar" />
            </div>
            {" "}
            <button className="ibtn ibtn--glass ibtn--s" id="oPause" aria-label="Pause automatic slides" aria-pressed="false">
              <svg>
                <use href="#i-pause" />
              </svg>
            </button>
            {" "}
            <span className="ocount" aria-hidden="true">
              <b id="oNum">01</b>
              {` / ${String(services.length).padStart(2, "0")}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
