import { useProgress } from "../hooks/useProgress.jsx";
export default function Resource({ r }) {
  const { st, set } = useProgress();
  return (
    <div className="r">
      <a href={r[2]} target="_blank" rel="noopener noreferrer" onClick={() => set("o" + r[0], 1)}>{r[1]}</a>
      {st["o" + r[0]] && <span className="tag ok">opened</span>}
      <div><span className="tag">{r[4]}</span><span className="tag">{r[5]}</span><span className="tag">{r[3]}</span></div>
      {r[6] && <div className="m">{r[6]}</div>}
      {r[7] && <div className="m">{r[7]}</div>}
    </div>
  );
}
