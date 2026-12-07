// Shared components & hooks

const { useState, useEffect, useRef, useCallback } = React;

/**
 * The Video section only exists once mark-reels-site is deployed and
 * PORTFOLIO.reels.siteUrl is filled in. Until then the section and its nav link drop out
 * together, so the page never shows a dead anchor.
 */
function reelsLive() {
  const r = window.PORTFOLIO && window.PORTFOLIO.reels;
  return Boolean(r && r.siteUrl);
}

function projectById(id) {
  return window.PORTFOLIO.projects.find((p) => p.id === id);
}

// Icons from Mark's own pack (icons.svg, a copy of ventures/personal-brand/icons/sprite.svg).
function Icon({ name, size = 20, className = "", label }) {
  return (
    <svg
      className={`ic ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      <use href={`icons.svg#i-${name}`} />
    </svg>
  );
}

// A tool's mark in a square tile: its logo (images/tools, masked so it takes the ink color and
// its brand color on hover), a brand-pack icon for steps that aren't a tool, or letters for
// tools without a free logo.
function ToolMark({ logo, glyph, mono }) {
  if (logo) {
    const hex = window.PORTFOLIO.logos[logo];
    const style = { "--logo": `url("images/tools/${logo}.svg")`, "--brand": hex ? `#${hex}` : "var(--c-text-strong)" };
    return <span className="tool-mark" style={style} aria-hidden="true"><span className="logo" /></span>;
  }
  if (glyph) return <span className="tool-mark" aria-hidden="true"><Icon name={glyph} size={22} /></span>;
  return <span className="tool-mark mono" aria-hidden="true">{mono}</span>;
}

// "Claude Code, Notion and DocuSign"
function joinAnd(list) {
  if (list.length < 2) return list.join("");
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

// Top nav. Gains a hairline once the page scrolls, a reading-progress line along its
// bottom edge, and a marker that slides to the section you are in.
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState(null);
  const barRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  // The section crossing the middle of the screen is the one you are in. The hero means none.
  useEffect(() => {
    const els = ["top", "work", "workflows", "video", "experience", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id === "top" ? null : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const [linksRef, box] = useIndicator(section);
  const P = window.PORTFOLIO;
  const link = (id, label, cls) => (
    <a href={`#${id}`} className={cls} data-active={section === id} aria-current={section === id ? "location" : undefined}>{label}</a>
  );
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap">
        <a href="#top" className="nav-name">{P.shortName}</a>
        <div className="nav-links" ref={linksRef}>
          {link("work", "Work")}
          {link("workflows", "Workflows")}
          {reelsLive() && link("video", "Video", "hide-sm")}
          {link("experience", "Experience", "hide-sm")}
          {P.email && link("contact", "Contact")}
          <ThemeToggle />
          <Indicator box={box} className="nav-ind" />
        </div>
      </div>
      <span className="nav-progress" ref={barRef} aria-hidden="true" />
    </nav>
  );
}

// Silent loops respect the viewer's reduced-motion setting and fall back to the poster.
const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// An image, or a silent looping clip with that image as its poster, in the fixed 16:10 dark well.
// Renders as a button when it opens something.
function Well({ src, video, alt = "", onClick, label, lazy = true }) {
  const img = video && !reduceMotion() ? (
    <video src={video} poster={src} muted loop autoPlay playsInline preload="metadata" aria-label={alt} width="1600" height="1000" />
  ) : (
    <img src={src} alt={alt} width="1600" height="1000" loading={lazy ? "lazy" : undefined} decoding="async" />
  );
  if (!onClick) return <div className="well">{img}</div>;
  return (
    <button type="button" className="well" onClick={onClick} aria-label={label} aria-haspopup="dialog">
      {img}
    </button>
  );
}

// Project dialog: gallery (arrow keys, swipe, thumbnails, captions) plus the case study.
// It rises in, its text follows, the picture slides the way you stepped, and it sinks out
// on close (closing is set by App while the exit plays).
function ProjectModal({ p, onClose, closing }) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(0);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touch = useRef(null);
  const shots = p.gallery;
  const many = shots.length > 1;
  const go = useCallback((d) => {
    setDir(d);
    setIdx((i) => (i + d + shots.length) % shots.length);
  }, [shots.length]);
  const pick = (i) => {
    setDir(i > idx ? 1 : -1);
    setIdx(i);
  };
  const enter = dir > 0 ? "from-right" : dir < 0 ? "from-left" : "";

  // Lock page scroll, focus the dialog, and hand focus back on close.
  useEffect(() => {
    const prev = document.activeElement;
    document.body.classList.add("modal-open");
    closeRef.current && closeRef.current.focus();
    return () => {
      document.body.classList.remove("modal-open");
      prev && prev.focus && prev.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (many && e.key === "ArrowRight") { e.preventDefault(); go(1); return; }
      if (many && e.key === "ArrowLeft") { e.preventDefault(); go(-1); return; }
      if (e.key === "Tab" && dialogRef.current) {
        // Keep keyboard focus inside the dialog while it is open.
        const f = dialogRef.current.querySelectorAll("button, a[href]");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, many, onClose]);

  // Warm the next image so stepping through the gallery doesn't flash.
  useEffect(() => {
    if (!many) return;
    const img = new Image();
    img.src = shots[(idx + 1) % shots.length].src;
  }, [idx, many, shots]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current || !many) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  const shot = shots[idx];
  const titleId = `pm-title-${p.id}`;
  const cs = p.caseStudy;
  return (
    <div className={`pm-overlay ${closing ? "out" : ""}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pm-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
        <button type="button" className="icon-btn pm-close" onClick={onClose} ref={closeRef} aria-label="Close">
          <Icon name="close" />
        </button>

        <div className="pm-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="well">
            {shot.video && !reduceMotion() ? (
              <video key={shot.video} className={enter} src={shot.video} poster={shot.src} muted loop autoPlay playsInline aria-label={shot.caption} width="1600" height="1000" />
            ) : (
              <img key={shot.src} className={enter} src={shot.src} alt={shot.caption} width="1600" height="1000" />
            )}
          </div>
          {many && (
            <>
              <button type="button" className="icon-btn pm-nav prev" onClick={() => go(-1)} aria-label="Previous image">
                <Icon name="chevron-left" />
              </button>
              <button type="button" className="icon-btn pm-nav next" onClick={() => go(1)} aria-label="Next image">
                <Icon name="chevron-right" />
              </button>
            </>
          )}
        </div>
        <div className="pm-bar small">
          <p>{shot.caption}</p>
          {many && <p className="muted" aria-live="polite">{idx + 1} of {shots.length}</p>}
        </div>
        {many && (
          <div className="pm-thumbs">
            {shots.map((s, i) => (
              <button
                type="button"
                key={s.src}
                className={`pm-thumb ${i === idx ? "active" : ""}`}
                onClick={() => pick(i)}
                aria-label={`Image ${i + 1}: ${s.caption}`}
                aria-current={i === idx ? "true" : undefined}
              >
                <Well src={s.src} />
              </button>
            ))}
          </div>
        )}

        <div className={`pm-content ${cs ? "" : "single"}`}>
          <div className="pm-head">
            <h2 id={titleId}>{p.title}</h2>
            {p.subtitle && <p className="sub">{p.subtitle}</p>}
            <p className="desc">{p.desc}</p>
            <p className="built small muted">{p.year}. Built with {joinAnd(p.stack)}.</p>
            {cs && cs.metrics && (
              <div className="pm-metrics">
                {cs.metrics.map((m, i) => (
                  <p key={i} className="small muted">
                    <CountUp value={m.num} />
                    {m.label}
                  </p>
                ))}
              </div>
            )}
          </div>
          {cs && (
            <div className="case">
              <div>
                <h3>The problem</h3>
                <p>{cs.problem}</p>
              </div>
              <div>
                <h3>What I built</h3>
                <ul>{cs.approach.map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
              <div>
                <h3>What changed</h3>
                <ul>{cs.outcome.map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Icon, ToolMark, Nav, Well, ProjectModal, reelsLive, projectById, joinAnd });
