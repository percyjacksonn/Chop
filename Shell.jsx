import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
export const LINKS = [["/", "Home"], ["/roadmap", "Roadmap"], ["/projects", "Projects"], ["/advanced", "Advanced"], ["/library", "Library"], ["/sources", "Sources"]];
export default function Shell({ children }) {
  const [menu, setMenu] = useState(false), [help, setHelp] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef(null), armed = useRef(0);
  const nav = useNavigate(), loc = useLocation();
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { setHelp(false); ref.current?.blur(); return; }
      const t = e.target.tagName;
      if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.metaKey || e.ctrlKey) return;
      if (e.key === " ") { armed.current = Date.now(); return; }
      if (Date.now() - armed.current > 1500) return;
      armed.current = 0;
      if (e.key === "f") { e.preventDefault(); ref.current?.focus(); }
      else if (e.key === "h") setHelp((v) => !v);
      else if (/^[1-6]$/.test(e.key)) nav(LINKS[+e.key - 1][0]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nav]);
  return (
    <>
      <header className="top">
        <button className="burger" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
        <nav className={menu ? "open" : ""}>
          {LINKS.map(([to, l]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "on" : "")}>{l}</NavLink>)}
        </nav>
      </header>
      <main key={loc.pathname} className="page">{children}</main>
      <footer className="dock">
        <form onSubmit={(e) => { e.preventDefault(); nav("/library?q=" + encodeURIComponent(q)); ref.current?.blur(); }}>
          <input ref={ref} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." aria-label="Search resources" />
          <kbd>SP F</kbd>
        </form>
        <button className="hint" onClick={() => setHelp(true)}>space + h for keyboard shortcuts</button>
      </footer>
      {help && (
        <div className="ov" onClick={() => setHelp(false)}>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            <h3>Keyboard shortcuts</h3>
            <p className="m">Press space, then the key.</p>
            <p><kbd>f</kbd> search · <kbd>h</kbd> this help · <kbd>1</kbd>–<kbd>6</kbd> pages · <kbd>esc</kbd> close</p>
            <button className="btn" onClick={() => setHelp(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
