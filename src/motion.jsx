// Motion helpers. One language across the page: type rises from a baseline, work
// screenshots wipe up into their frames, rules draw left to right, numbers count up,
// and indicators slide to whatever you picked. Each plays once, on first sight.
// Reduced motion turns all of it off (here and in the CSS).

const { useState: useMS, useEffect: useME, useLayoutEffect: useMLE, useRef: useMR } = React;

function motionOK() {
  return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

// One shared IntersectionObserver for everything that animates on first sight.
const firstSight = (() => {
  const callbacks = new Map();
  let io = null;
  const observer = () =>
    io ||
    (io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const cb = callbacks.get(e.target);
          callbacks.delete(e.target);
          io.unobserve(e.target);
          if (cb) cb();
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    ));
  return (el, cb) => {
    if (!el) return () => {};
    if (!motionOK() || !("IntersectionObserver" in window)) {
      cb();
      return () => {};
    }
    callbacks.set(el, cb);
    observer().observe(el);
    return () => {
      callbacks.delete(el);
      if (io) io.unobserve(el);
    };
  };
})();

// [ref, seen]: seen turns true the first time the element scrolls into view.
function useSeen() {
  const ref = useMR(null);
  const [seen, setSeen] = useMS(false);
  useME(() => firstSight(ref.current, () => setSeen(true)), []);
  return [ref, seen];
}

// Hero headline: each word rises out of its own line box, in reading order.
function RiseWords({ text, from = 0, step = 30 }) {
  return text.split(" ").map((w, i) => (
    <React.Fragment key={i}>
      <span className="word"><span style={{ animationDelay: `${from + i * step}ms` }}>{w}</span></span>{" "}
    </React.Fragment>
  ));
}

// Section titles rise the same way, once, when the section arrives.
function SectionTitle({ children, className = "title section-title" }) {
  const [ref, seen] = useSeen();
  return (
    <h2 ref={ref} className={`${className} rise ${seen ? "in" : ""}`}>
      <span className="rise-mask"><span>{children}</span></span>
    </h2>
  );
}

// "~50%", "1.5h", "25+", "2 weeks": counts the number, keeps what is around it.
// Screen readers get the final value only.
function CountUp({ value }) {
  const m = /^(\D*?)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const dp = m ? (m[2].split(".")[1] || "").length : 0;
  const [ref, seen] = useSeen();
  const [shown, setShown] = useMS(m && motionOK() ? 0 : null);
  useME(() => {
    if (!m || !seen || !motionOK()) return;
    const end = parseFloat(m[2]);
    const dur = 900;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      if (k < 1) {
        setShown(end * eased);
        raf = requestAnimationFrame(tick);
      } else {
        setShown(null);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen]);
  const text = shown === null || !m ? value : `${m[1]}${shown.toFixed(dp)}${m[3]}`;
  return (
    <span ref={ref} className="num">
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

// A bar that slides to the element marked data-active="true" inside the container.
// Keeps its last spot while nothing is active, so it fades rather than jumps.
function useIndicator(key) {
  const ref = useMR(null);
  const [box, setBox] = useMS(null);
  useMLE(() => {
    const measure = () => {
      const c = ref.current;
      const el = c && c.querySelector('[data-active="true"]');
      setBox((prev) => {
        if (!el) return prev ? { ...prev, off: true } : null;
        return {
          x: el.offsetLeft,
          y: el.offsetTop + el.offsetHeight,
          w: el.offsetWidth,
          off: false,
          snap: !prev || prev.off,
        };
      });
    };
    measure();
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [key]);
  return [ref, box];
}

function Indicator({ box, className = "" }) {
  if (!box) return null;
  return (
    <span
      aria-hidden="true"
      className={`indicator ${className} ${box.off ? "off" : ""} ${box.snap ? "snap" : ""}`}
      style={{ transform: `translate(${box.x}px, ${box.y}px)`, width: box.w }}
    />
  );
}

Object.assign(window, { motionOK, useSeen, RiseWords, SectionTitle, CountUp, useIndicator, Indicator });
