export default function Videos() {
  return (
    <section className="videos sec" id="videos" aria-labelledby="vid-h">
      <svg className="cv cv--gable" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90L720 8L1440 90Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Official Videos</p>
            <h2 id="vid-h" className="h-big split-words">
              {"Project "}
              <em>videos.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">Watch official property tours, project showcases and lifestyle videos.</p>
        </div>
        {" "}
        <div className="devtabs" id="vDev" role="group" aria-label="Choose a developer">
          <button type="button" aria-pressed="true" data-v="Azizi" data-yt="_Zob0a89-Ew" data-t="Azizi Venice video tour" data-im="https://img.youtube.com/vi/_Zob0a89-Ew/maxresdefault.jpg">Azizi</button>
          <button type="button" aria-pressed="false" data-v="Danube" data-yt="R8FwSQkBTxk" data-t="Shahrukhz Residences by Danube" data-im="assets/img/partners/shahrukhz-campaign.webp">Danube</button>
          <button type="button" aria-pressed="false" data-v="Object 1" data-yt="47__zbKw3cU" data-t="1WOOD by Object 1" data-im="assets/img/partners/yt47__zbKw3cU.webp">Object 1</button>
        </div>
        {" "}
        <div className="vgrid">
          <div className="vmain" id="vmain">
            <img src="https://img.youtube.com/vi/_Zob0a89-Ew/maxresdefault.jpg" alt="Azizi Venice, Dubai: video tour" width="1280" height="720" />
            {" "}
            <button className="vplay" id="vPlay" aria-label="Play the Azizi Venice video tour">
              <svg>
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <span className="vtag">
              <i />
              <span id="vTag">Azizi Venice video tour</span>
            </span>
          </div>
          {" "}
          <div className="vlist" data-v="Azizi">
            <div className="vitem vreel">
              <img className="vcover" src="assets/img/reel-1.jpg" alt="Azizi Developments reel: Project showcase, video still" width="853" height="480" loading="lazy" />
              <iframe data-src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1602607494683952&show_text=false&width=560&height=315&t=0" title="Azizi Developments reel: Project showcase" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
            </div>
            {" "}
            <div className="vitem vreel">
              <img className="vcover" src="assets/img/reel-2.jpg" alt="Azizi Developments reel: Community tour, video still" width="853" height="480" loading="lazy" />
              <iframe data-src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1679734180157167&show_text=false&width=560&height=315&t=0" title="Azizi Developments reel: Community tour" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
            </div>
            {" "}
            <div className="vitem vreel">
              <img className="vcover" src="assets/img/reel-3.jpg" alt="Azizi Developments reel: Lifestyle, video still" width="853" height="480" loading="lazy" />
              <iframe data-src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1745548686505877&show_text=false&width=560&height=315&t=0" title="Azizi Developments reel: Lifestyle" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
            </div>
            {" "}
            <div className="vitem vreel">
              <img className="vcover" src="assets/img/reel-4.jpg" alt="Azizi Developments reel: Latest update, video still" width="853" height="480" loading="lazy" />
              <iframe data-src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2157121364876987&show_text=false&width=560&height=315&t=0" title="Azizi Developments reel: Latest update" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
            </div>
            {" "}
            <div className="vlinks">
              <a href="https://www.youtube.com/@AziziDevelopments" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-play" />
                </svg>
                Watch on YouTube
              </a>
              <a href="https://www.facebook.com/AziziGroup/videos" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-play" />
                </svg>
                More reels on Facebook
              </a>
            </div>
          </div>
          {" "}
          <div className="vlist" data-v="Danube" hidden>
            <button type="button" className="vitem vy" data-yt="YtFPdCZSUuw" data-t="Oceanz, tower 3">
              <img src="assets/img/partners/oceanz.webp" alt="Oceanz, tower 3, video still" loading="lazy" />
              <span>
                <b>Oceanz, tower 3</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <button type="button" className="vitem vy" data-yt="_LSbAwRULfg" data-t="Bayz101, Business Bay">
              <img src="assets/img/partners/yt_LSbAwRULfg.webp" alt="Bayz101, Business Bay, video still" loading="lazy" />
              <span>
                <b>Bayz101, Business Bay</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <button type="button" className="vitem vy" data-yt="2k7358XqZHk" data-t="Fashionz, JVT">
              <img src="assets/img/partners/yt2k7358XqZHk.webp" alt="Fashionz, JVT, video still" loading="lazy" />
              <span>
                <b>Fashionz, JVT</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <button type="button" className="vitem vy" data-yt="NBffziF05Ig" data-t="Aspirz, Dubai Sports City">
              <img src="assets/img/partners/ytNBffziF05Ig.webp" alt="Aspirz, Dubai Sports City, video still" loading="lazy" />
              <span>
                <b>Aspirz, Dubai Sports City</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <div className="vlinks">
              <a href="https://www.youtube.com/@danubepropertiesUAE" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-play" />
                </svg>
                More Danube videos
              </a>
            </div>
          </div>
          {" "}
          <div className="vlist" data-v="Object 1" hidden>
            <button type="button" className="vitem vy" data-yt="Gtr3YfThVWY" data-t="RA1N Residence">
              <img src="assets/img/partners/ytGtr3YfThVWY.webp" alt="RA1N Residence, video still" loading="lazy" />
              <span>
                <b>RA1N Residence</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <button type="button" className="vitem vy" data-yt="D57Pnxuu10k" data-t="1WOOD site update">
              <img src="assets/img/partners/ytD57Pnxuu10k.webp" alt="1WOOD site update, video still" loading="lazy" />
              <span>
                <b>1WOOD site update</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <button type="button" className="vitem vy" data-yt="3KelDC3aEDM" data-t="LUM1NAR site update">
              <img src="assets/img/partners/yt3KelDC3aEDM.webp" alt="LUM1NAR site update, video still" loading="lazy" />
              <span>
                <b>LUM1NAR site update</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <button type="button" className="vitem vy" data-yt="59AD3FpCLJE" data-t="EVERGR1N site update">
              <img src="assets/img/partners/yt59AD3FpCLJE.webp" alt="EVERGR1N site update, video still" loading="lazy" />
              <span>
                <b>EVERGR1N site update</b>
              </span>
              <svg aria-hidden="true">
                <use href="#i-play" />
              </svg>
            </button>
            {" "}
            <div className="vlinks">
              <a href="https://www.youtube.com/@object-1" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-play" />
                </svg>
                More Object 1 videos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
