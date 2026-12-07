// All major sections

const { useEffect: uE, useRef: uR, useState: uS } = React;

// ---------------- HERO ----------------
// The pitch in two tones, what that means right now, one action, and the real tool.
function Hero({ onOpen }) {
  const P = window.PORTFOLIO;
  const H = P.hero;
  return (
    <header id="top" className="hero">
      <div className="wrap">
        <p className="hero-kicker settle">{H.kicker}</p>
        <h1>
          <span className="line"><RiseWords text={H.first} from={80} step={70} /></span>
          <span className="line second"><RiseWords text={H.second} from={80 + H.first.split(" ").length * 70 + 120} step={70} /></span>
        </h1>
        <p className="hero-now settle d1">{H.now}</p>
        <div className="hero-actions settle d1">
          {P.email ? (
            <a className="btn" href={`mailto:${P.email}`}>
              <Icon name="mail" size={20} /> Email me
            </a>
          ) : (
            <a className="btn" href="#work">See the work</a>
          )}
        </div>

        <figure className="hero-shot tilt">
          <button
            type="button"
            className="shot-btn"
            onClick={() => onOpen(H.shot.project)}
            aria-haspopup="dialog"
            aria-label="Open the transaction coordination case study"
          >
            {(() => {
              const narrow = H.shot.phone && window.matchMedia && window.matchMedia("(max-width: 720px)").matches;
              const m = narrow ? H.shot.phone : H.shot;
              const ratio = { aspectRatio: `${m.w} / ${m.h}` };
              return m.video && !reduceMotion() ? (
                <video src={m.video} poster={m.src} width={m.w} height={m.h} style={ratio} muted loop autoPlay playsInline aria-label={H.shot.alt} />
              ) : (
                <img src={m.src} alt={H.shot.alt} width={m.w} height={m.h} style={ratio} />
              );
            })()}
          </button>
          <figcaption className="settle d3">
            <p className="small muted">{H.shot.caption}</p>
            <button type="button" className="text-link" onClick={() => onOpen(H.shot.project)}>
              Open the case study
            </button>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}

// ---------------- WORK ----------------
function linkLabel(p) {
  if (p.caseStudy) return "Open the case study";
  return p.gallery.length > 1 ? `See ${p.gallery.length} screenshots` : "See it larger";
}

// The screenshot wipes up into its frame the first time the row is seen, the text follows.
function WorkRow({ p, onOpen }) {
  const cover = p.gallery[p.cover || 0];
  const open = () => onOpen(p.id);
  const [ref, seen] = useSeen();
  return (
    <article ref={ref} className={`row wipe ${p.wide ? "wide" : ""} ${seen ? "in" : ""}`}>
      <div className="row-media">
        <Well src={cover.src} video={cover.video} alt={cover.caption} onClick={open} label={`${p.title}: ${linkLabel(p).toLowerCase()}`} />
        {cover.note && <p className="media-note">{cover.note}</p>}
      </div>
      <div className="row-text">
        <div>
          <h4>{p.title}</h4>
          <p className="row-meta small muted">{p.year}. Built with {joinAnd(p.stack)}.</p>
          <p className="row-desc">{p.desc}</p>
          {!p.wide && <RowEnd p={p} open={open} />}
        </div>
        {p.wide && <div><RowEnd p={p} open={open} /></div>}
      </div>
    </article>
  );
}

function RowEnd({ p, open }) {
  return (
    <>
      {p.result && (
        <p className="row-result">
          <CountUp value={p.result.num} /> {p.result.label}
        </p>
      )}
      <button type="button" className="text-link" onClick={open}>{linkLabel(p)}</button>
    </>
  );
}

// A client group. Its top rule draws left to right when the group arrives.
function Group({ className = "", children }) {
  const [ref, seen] = useSeen();
  return <div ref={ref} className={`group ruled ${className} ${seen ? "in" : ""}`}>{children}</div>;
}

// Work is grouped by client. A field filter sits on top (Mark's lanes): "All work" shows
// everything, each field shows only the projects tagged with it, and groups left empty
// are hidden. Smaller pieces sit in a one-line "Also" list under the groups.
function WorkSection({ onOpen }) {
  const P = window.PORTFOLIO;
  const [lane, setLane] = uS("all");
  const lanes = (P.lanes || []).filter((l) => !l.hidden);
  const active = lanes.find((l) => l.id === lane);
  const fits = (id) => lane === "all" || (projectById(id).lanes || []).includes(lane);
  const allIds = [...P.groups.flatMap((g) => g.projects), ...(P.also || [])];
  const count = (l) => allIds.filter((id) => (projectById(id).lanes || []).includes(l)).length;
  const also = (P.also || []).filter(fits);
  const [laneRef, laneBox] = useIndicator(lane);
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionTitle>Work</SectionTitle>
        {lanes.length > 0 && (
          <div className="lane-filter" role="group" aria-label="Filter work by field" ref={laneRef}>
            <button type="button" className={lane === "all" ? "on" : ""} data-active={lane === "all"} aria-pressed={lane === "all"} onClick={() => setLane("all")}>
              All work <span>{allIds.length}</span>
            </button>
            {lanes.map((l) => (
              <button type="button" key={l.id} className={lane === l.id ? "on" : ""} data-active={lane === l.id} aria-pressed={lane === l.id} onClick={() => setLane(l.id)}>
                {l.label} <span>{count(l.id)}</span>
              </button>
            ))}
            <Indicator box={laneBox} className="lane-ind" />
          </div>
        )}
        {/* Keyed on the field, so a new pick replays the rows: the filter visibly did something. */}
        <div key={lane}>
        {P.groups.map((g) => {
          const ids = g.projects.filter(fits);
          if (!ids.length) return null;
          return (
            <Group key={g.name}>
              <div className="group-head">
                <h3>{g.name}</h3>
                <p className="small muted">{g.context}</p>
              </div>
              <div className="group-rows">
                {ids.map((id) => (
                  <WorkRow key={id} p={projectById(id)} onOpen={onOpen} />
                ))}
              </div>
            </Group>
          );
        })}
        </div>
        {active && active.more && (
          <p className="lane-more"><a className="text-link" href={active.more.href}>{active.more.text}</a></p>
        )}
        {also.length > 0 && (
          <Group className="also">
            <div className="group-head">
              <h3>Also</h3>
            </div>
            <ul className="also-list">
              {also.map((id) => {
                const p = projectById(id);
                return (
                  <li key={id}>
                    <button type="button" className="also-title" onClick={() => onOpen(id)}>{p.title}</button>
                    <p className="small muted">{p.line}</p>
                  </li>
                );
              })}
            </ul>
          </Group>
        )}
      </div>
    </section>
  );
}

// ---------------- WORKFLOWS ----------------
// Each workflow is drawn as its SOP: the steps left to right, each with the tool that does it.
// Picking one replays the flow: the steps arrive in order, the line draws between them and each
// tool lights in its brand color as the work reaches it.
function WorkflowsSection() {
  const W = window.PORTFOLIO.workflows;
  const [pick, setPick] = uS(W.items[0].id);
  const [tabsRef, tabsBox] = useIndicator(pick);
  const [ref, seen] = useSeen();
  const w = W.items.find((x) => x.id === pick);
  return (
    <section id="workflows" className="section">
      <div className="wrap">
        <SectionTitle>Workflows</SectionTitle>
        <p className="section-lede">{W.lede}</p>

        <div className="sop-anatomy">
          <p className="small muted">Every SOP I write answers six questions</p>
          <ul>
            {W.sopParts.map((s) => (
              <li key={s.label}><ToolMark glyph={s.glyph} />{s.label}</li>
            ))}
          </ul>
          {W.proof && (
            <p className="sop-proof"><CountUp value={W.proof.num} /> {W.proof.label}</p>
          )}
        </div>

        <div className="lane-filter wf-tabs" role="tablist" aria-label="Workflows" ref={tabsRef}>
          {W.items.map((x) => (
            <button
              type="button"
              role="tab"
              key={x.id}
              className={pick === x.id ? "on" : ""}
              data-active={pick === x.id}
              aria-selected={pick === x.id}
              aria-controls="wf-panel"
              onClick={() => setPick(x.id)}
            >
              {x.title}
            </button>
          ))}
          <Indicator box={tabsBox} className="lane-ind" />
        </div>

        <div id="wf-panel" role="tabpanel" ref={ref} className={`wf ${seen ? "in" : ""}`}>
          {/* Keyed on the workflow, so a new pick replays the flow. */}
          <div key={w.id} className="wf-flow">
            <div className="wf-head">
              <h3>{w.title}</h3>
              <p className="small muted">{w.for}. {w.often}.</p>
            </div>
            <ol className="wf-steps" style={{ "--n": w.steps.length }}>
              {w.steps.map((s, i) => (
                <li className="wf-step" key={i} style={{ "--i": i }}>
                  <span className="wf-node"><ToolMark {...s} /></span>
                  {i < w.steps.length - 1 && <span className="wf-link" aria-hidden="true" />}
                  <div className="wf-copy">
                    <p className="wf-tool">{s.tool}</p>
                    <p className="small">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="wf-foot" style={{ "--i": w.steps.length }}>
              <div>
                <p className="wf-label">Checks</p>
                <ul>{w.checks.map((c, i) => <li key={i} className="small">{c}</li>)}</ul>
              </div>
              <div>
                <p className="wf-label">Result</p>
                <p className="small">{w.result}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------- VIDEO ----------------
// Video files are served from mark-reels-site, so nothing binary lands in this repo.
// One IntersectionObserver keeps at most a single clip decoding at a time, and
// prefers-reduced-motion turns autoplay off entirely (posters only).
function ReelCard({ href, className, children }) {
  if (!href) return <div className={className}>{children}</div>;
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

function VideoSection({ onOpen }) {
  const R = window.PORTFOLIO.reels;
  const live = reelsLive();
  const wrapRef = uR(null);

  uE(() => {
    if (!live) return;
    const root = wrapRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const videos = Array.from(root.querySelectorAll("video"));
    if (!videos.length) return;

    let active = null;
    const ratios = new Map();

    const setActive = (next) => {
      if (next === active) return;
      if (active) {
        active.pause();
        active.currentTime = 0;
        active.load(); // show the poster again instead of the blank first frame
      }
      active = next;
      if (active) active.play().catch(() => {});
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target, e.intersectionRatio));
        let best = null;
        let bestRatio = 0.5;
        ratios.forEach((ratio, video) => {
          if (ratio > bestRatio) {
            best = video;
            bestRatio = ratio;
          }
        });
        setActive(best);
      },
      { threshold: [0, 0.25, 0.5, 0.8, 1] }
    );

    videos.forEach((v) => io.observe(v));

    const onHide = () => document.hidden && setActive(null);
    document.addEventListener("visibilitychange", onHide);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      setActive(null);
    };
  }, [live]);

  // Nothing to link to yet: render nothing rather than a wall of broken frames.
  if (!live) return null;

  return (
    <section id="video" className="section">
      <div className="wrap">
        <SectionTitle>Video, built in code</SectionTitle>
        <p className="section-lede">{R.lede}</p>
        <div className="reel-links">
          <button type="button" className="text-link" onClick={() => onOpen(R.project)}>How I build them</button>
          {!window.PROOF_MODE && (
            <a className="text-link" href={R.siteUrl} target="_blank" rel="noreferrer">
              All reels on the reels site<Icon name="open-in-new" size={16} />
            </a>
          )}
        </div>
        <div className="reels" ref={wrapRef}>
          {R.items.map((r) => (
            // Proof-olio mode: the reels still play here, but don't link out (the reels site
            // carries contact details).
            <ReelCard
              key={r.slug}
              className={`reel ${r.format === "16:9" ? "wide" : ""}`}
              href={window.PROOF_MODE ? undefined : `${R.siteUrl}/reel/${r.slug}/`}
            >
              <div className="reel-frame">
                <video
                  src={`${R.siteUrl}/v/${r.slug}.v1.mp4`}
                  poster={`${R.siteUrl}/v/${r.slug}.v1.jpg`}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={`${r.title}, ${r.brand}, ${r.duration}`}
                />
              </div>
              <h3>{r.title}</h3>
              <p className="small muted">{r.brand}, {r.duration}</p>
            </ReelCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- EXPERIENCE + TOOLS ----------------
// Each role's rule draws in under it, then its three columns follow, left to right.
function XpRow({ x }) {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`xp-row ${seen ? "in" : ""}`}>
      <p className="small muted">{x.when}</p>
      <div>
        <h3>{x.role}</h3>
        <p className="small muted">{x.at}</p>
      </div>
      <div>
        <p className="body">{x.body}</p>
        {x.bullets.length > 0 && (
          <ul>{x.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
        )}
      </div>
    </div>
  );
}

function ExperienceSection() {
  const P = window.PORTFOLIO;
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionTitle>Experience</SectionTitle>
        <div className="xp">
          {P.experience.map((x, i) => <XpRow key={i} x={x} />)}
        </div>

        <h3 className="tools-title">Tools, by how often I use them</h3>
        <dl className="tools">
          {P.tools.map((t) => (
            <div className="tools-row" key={t.when}>
              <dt>{t.when}</dt>
              <dd>
                <ul className="tool-grid">
                  {t.items.map((it) => (
                    <li className="tool" key={it.name}><ToolMark {...it} /><span>{it.name}</span></li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        {P.skills && <p className="tools-skills small muted">{P.skills}</p>}
      </div>
    </section>
  );
}

// ---------------- CONTACT ----------------
function ContactSection() {
  const P = window.PORTFOLIO;
  // No contact details on the page (for now, and always in Proof-olio): only the closing line.
  if (!P.email) {
    return (
      <section id="contact" className="section contact">
        <div className="wrap">
          <footer className="footer">
            <span>© 2026 {P.name}</span>
            {P.location && <span>{P.location}</span>}
          </footer>
        </div>
      </section>
    );
  }
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <SectionTitle className="title">Got a process that's driving you a little bit crazy? Send it over.</SectionTitle>
        <a className="contact-email" href={`mailto:${P.email}`}>{P.email}</a>
        <div className="contact-list">
          <a href={`mailto:${P.email}?subject=Intro%20call`}><Icon name="calendar" />Ask for a 20-minute intro call</a>
          <a href={`tel:${P.phone.replace(/\s/g, "")}`}><Icon name="phone" />{P.phone}</a>
          <a href={P.linkedin} target="_blank" rel="noreferrer"><Icon name="open-in-new" />LinkedIn</a>
        </div>
        <footer className="footer">
          <span>© 2026 {P.name}</span>
          <span>{P.location}, {P.timeZone}</span>
        </footer>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, WorkSection, WorkflowsSection, VideoSection, ExperienceSection, ContactSection });
