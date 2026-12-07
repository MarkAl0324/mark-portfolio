// Light and dark switch. Replaces the old three-theme Tweaks panel.
// No saved choice means the system setting decides (tokens.css handles that).
// A click saves the opposite of whatever is showing now.

function currentTheme() {
  const forced = document.documentElement.getAttribute("data-theme");
  if (forced === "light" || forced === "dark") return forced;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ThemeToggle() {
  const [theme, setTheme] = React.useState(currentTheme);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setTheme(currentTheme());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // The new theme spreads out in a circle from the switch (View Transitions, where the
  // browser has them). Elsewhere, and with reduced motion, it simply swaps.
  const flip = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (err) {}
      ReactDOM.flushSync(() => setTheme(next));
    };
    if (!document.startViewTransition || !motionOK()) { apply(); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const t = document.startViewTransition(apply);
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(.3,.7,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  };

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-btn" onClick={flip} aria-label={label} title={label}>
      <Icon key={theme} name={theme === "dark" ? "sun" : "moon"} size={18} />
    </button>
  );
}

window.ThemeToggle = ThemeToggle;
