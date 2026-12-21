import { updates, updateSummary, updateCount } from '../data.js';

export default function Updates() {
  return (
    <section className="updates sec" id="updates" aria-labelledby="up-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Live progress</p>
            <h2 id="up-h" className="h-big split-words">
              {"Construction "}
              <em>updates.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">See how Azizi, Danube and Object 1 projects are moving on site: progress, stage and expected handover.</p>
        </div>
        {" "}
        <div className="cu" id="ub">
          <article className="cu__spot" id="uSpot" aria-live="polite">
            <img className="cu__img" id="sImg" src="assets/img/u2.webp" alt="Project under construction" />
            {" "}
            <div className="cu__top">
              <span className="cu__st" id="sSt" />
              <span className="cu__date" id="sDate" />
            </div>
            {" "}
            <div className="cu__glass">
              <div className="cu__ring">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" />
                  <circle cx="60" cy="60" r="52" id="sArc" />
                </svg>
                <b>
                  <span id="sPct">0</span>
                  <i>%</i>
                </b>
                <small>built</small>
              </div>
              {" "}
              <div className="cu__info">
                <h3 id="sName">{`${updates[0].project} site progress`}</h3>
                {" "}
                <p className="cu__loc">
                  <svg>
                    <use href="#i-pin" />
                  </svg>
                  <span id="sLoc">{updates[0].location}</span>
                </p>
                {" "}
                <dl className="cu__facts">
                  <div>
                    <dt>Handover</dt>
                    <dd id="sDel">{updates[0].handover}</dd>
                  </div>
                  <div>
                    <dt>Stage</dt>
                    <dd id="sStage" />
                  </div>
                </dl>
              </div>
              {" "}
              <p className="cu__txt" id="sTxt">{updates[0].text}</p>
              {" "}
              <a className="cu__link" id="sLink" href={updates[0].officialLink} target="_blank" rel="noopener">
                {"Official progress page "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
          {" "}
          <div className="cu__panel">
            <div className="cu__fil" id="uTabs" role="group" aria-label="Filter updates by developer">
              <button aria-pressed="true" data-f="All">
                <b>{updateCount('All')}</b>
                <span>All sites</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Azizi">
                <b>{updateCount('Azizi')}</b>
                <span>Azizi</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Danube">
                <b>{updateCount('Danube')}</b>
                <span>Danube</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Object 1">
                <b>{updateCount('Object 1')}</b>
                <span>Object 1</span>
              </button>
            </div>
            {" "}
            <div className="cu__rows" id="urows">
              {updates.slice(1).map(u => <article key={u.project}><p>{u.project}</p><p>{updateSummary(u)}</p></article>)}
            </div>
          </div>
        </div>
        {" "}
        <p className="src">
          {"Progress figures from "}
          <a href="https://www.azizidevelopments.com/construction-updates" target="_blank" rel="noopener">Azizi Developments</a>
          {" (October 2026) and "}
          <a href="https://danubeproperties.com/" target="_blank" rel="noopener">Danube Properties</a>
          {" (30 November 2026). Object 1 publishes site videos instead of percentages."}
        </p>
      </div>
    </section>
  );
}
