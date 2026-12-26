import { awards, site, devNames, projectsOf } from '../data.js';

// the developers' full names for the partner band; a developer added in the admin shows its short name
const FULL = { Azizi: 'Azizi Developments', Danube: 'Danube Properties', 'Object 1': 'Object 1', Zoya: 'Zoya Developments' };
const pos = a => (a.focus ? { objectPosition: a.focus } : undefined);

/*
 * Awards and recognition: the award film plays in a tall frame, the photos open one at a time in the viewer beside it.
 * Everything here comes from the admin panel (Awards tab: the heading and text, then the photos and films in order).
 * The motion (viewer, film, larger view) is set up in src/site/awards.js.
 */
export default function Awards() {
  const film = awards.find(a => a.video);
  const rest = awards.filter(a => a !== film);
  const first = rest[0] || film;
  const n = rest.length;
  return (
    <section className="awards sec" id="awards" aria-labelledby="aw-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">{site.awardsKicker}</p>
            <h2 id="aw-h" className="h-big split-words">{site.awardsTitle}</h2>
          </div>
          <p className="muted reveal">{site.awardsText}</p>
        </div>

        <div className={'aw' + (film ? '' : ' aw--nofilm')}>
          {film && (
            <figure className="aw__film" data-i={awards.indexOf(film)}>
              <video id="awFilm" src={film.video} poster={film.image} muted loop playsInline preload="none" aria-label={film.alt || film.caption} />
              <div className="aw__badge">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4.5a3.5 3.5 0 0 0 3.6 4.6M16 5h3.5a3.5 3.5 0 0 1-3.6 4.6M12 13v4M8.5 21h7M9.5 17h5l.5 4h-6z" /></svg>
                <span><b>Azizi Channel Partnership Award</b><small>Honoring Your Journey</small></span>
              </div>
              <figcaption className="aw__fcap">{film.caption}</figcaption>
              <button className="aw__sound" type="button" id="awSound" data-src={film.video} data-cap={film.caption}>
                <span><svg aria-hidden="true"><use href="#i-play" /></svg></span>
                Watch with sound
              </button>
            </figure>
          )}

          {first && (
            <div className="aw__view">
              <div className="aw__stage" id="awStage">
                <img className="aw__blur" id="awBlur" src={first.image} width="1200" height="800" alt="" aria-hidden="true" />
                <img className="aw__main" id="awMain" src={first.image} width="1200" height="800" alt={first.alt || first.caption} style={pos(first)} />
                <button className="aw__open" type="button" id="awOpen" aria-label="Open larger">
                  <svg aria-hidden="true"><use href="#i-expand" /></svg>
                </button>
                <div className="aw__cap">
                  <span className="aw__num" id="awNum">{`01 / ${String(n).padStart(2, '0')}`}</span>
                  <p id="awCap">{first.caption}</p>
                </div>
                <div className="aw__nav">
                  <button className="ibtn ibtn--glass ibtn--prev" type="button" id="awPrev" aria-label="Previous photo"><svg><use href="#i-arrow" /></svg></button>
                  <button className="ibtn ibtn--glass" type="button" id="awNext" aria-label="Next photo"><svg><use href="#i-arrow" /></svg></button>
                </div>
                <span className="aw__bar" aria-hidden="true"><i id="awBar" /></span>
              </div>

              <div className="aw__thumbs" id="awThumbs" role="group" aria-label="Award photos and films">
                {rest.map((a, k) => (
                  <button key={a._id || k} className="aw__th" type="button" data-i={awards.indexOf(a)} data-k={k} aria-pressed={k === 0 ? 'true' : 'false'}
                    data-src={a.image} data-cap={a.caption} data-alt={a.alt || a.caption} data-focus={a.focus || ''} data-video={a.video || ''} aria-label={`Show ${a.caption}`}>
                    <img src={a.image} width="240" height="300" alt={a.alt || a.caption} loading="lazy" style={pos(a)} />
                    {a.video && <span className="aw__pl" aria-hidden="true"><svg><use href="#i-play" /></svg></span>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="aw__partners">
          <div className="aw__ph">
            <svg aria-hidden="true"><use href="#i-shield" /></svg>
            <p><b>Authorised channel partner</b><span>Signed agreements with each developer</span></p>
          </div>
          <ul>
            {devNames.map(d => (
              <li key={d}>
                <a href="#projects" data-dev={d}>
                  <b>{FULL[d] || d}</b>
                  <span>{projectsOf(d).length} projects <svg aria-hidden="true"><use href="#i-arrow" /></svg></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="aw__pn">Buy new launches through us on the developer's official price list and payment plan, with one team for the viewing, the paperwork and the keys.</p>
        </div>
      </div>

      <dialog className="awdlg" id="awDlg" aria-label="Award photo or film">
        <button className="awdlg__x" type="button" aria-label="Close">✕</button>
        <div className="awdlg__in" id="awDlgIn" />
        <p className="awdlg__cap" id="awDlgCap" />
      </dialog>
    </section>
  );
}
