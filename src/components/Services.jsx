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
              {"Six ways we help you "}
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
              <p className="offer__k" id="oKick">Buy and sell</p>
              {" "}
              <h3 className="offer__h" id="oTitle">Residential Sales</h3>
              {" "}
              <p className="offer__p" id="oDesc">Find your dream home from our curated collection of villas, apartments, and townhouses across prime Dubai locations.</p>
              {" "}
              <div className="btn-row">
                <a className="btn btn--gold magnetic" id="oCta" href="https://wa.me/971567986455" target="_blank" rel="noopener">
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
                <article>
                  <h3>Commercial Properties</h3>
                  <p>Office spaces, retail units, and commercial plots strategically located to power your business growth in UAE.</p>
                </article>
                <article>
                  <h3>Property Investment</h3>
                  <p>Maximise your ROI with our expert investment advisory, from off-plan projects to ready properties with high yield.</p>
                </article>
                <article>
                  <h3>Property Management</h3>
                  <p>End-to-end property management including tenant sourcing, maintenance coordination, and rental income handling.</p>
                </article>
                <article>
                  <h3>Buyer & Seller Advisory</h3>
                  <p>Personalised guidance throughout your property journey, from valuation and listing to negotiations and closing.</p>
                </article>
                <article>
                  <h3>Legal & Documentation</h3>
                  <p>Seamless handling of all property documentation, title deed transfers, and RERA compliance for a stress-free transaction.</p>
                </article>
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
              <b id="oBar" />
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
              {" / 06"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
