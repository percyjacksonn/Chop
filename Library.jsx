import { useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";
import Resource from "../components/Resource.jsx";
import { R, S, C } from "../data/resources.js";
export default function Library() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") || "";
  const [cat, setCat] = useState(""), [src, setSrc] = useState(""), [lvl, setLvl] = useState("");
  const cats = useMemo(() => [...new Set(R.map((r) => r[3]))].sort(), []);
  const rs = R.filter((r) => (!q || (r[1] + r[7] + r[3]).toLowerCase().includes(q.toLowerCase())) && (!cat || r[3] === cat) && (!src || r[4] === src) && (!lvl || r[5] === lvl));
  return (
    <>
      <h1>Library</h1>
      <input type="search" value={q} onChange={(e) => setSp(e.target.value ? { q: e.target.value } : {})} placeholder="Filter resources" aria-label="Filter resources" />
      <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{cats.map((c) => <option key={c}>{c}</option>)}</select>
      <select value={src} onChange={(e) => setSrc(e.target.value)} aria-label="Origin"><option value="">All origins</option><option>{S}</option><option>{C}</option></select>
      <select value={lvl} onChange={(e) => setLvl(e.target.value)} aria-label="Level"><option value="">All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
      <p className="m">{rs.length} of {R.length} resources</p>
      <div className="c">{rs.length ? rs.map((r) => <Resource key={r[0]} r={r} />) : "No matches"}</div>
    </>
  );
}
