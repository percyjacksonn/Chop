import { P, AP } from "../data/projects.js";
import { useProgress } from "../hooks/useProgress.jsx";
const L = ["Skills", "What I'm building", "Why", "Libraries", "Datasets", "Steps", "Expected output", "How to test", "README should explain", "Possible improvements"];
export default function Projects() {
  const { st, set } = useProgress();
  return (
    <>
      <h1>Projects</h1>
      <h2>Core projects</h2>
      <div className="tl">
        {P.map((p, i) => (
          <details key={i} className={st["p" + i] ? "done" : ""}>
            <summary><h3>{p[0]}</h3><span className="tag">{p[1]}</span><span className="tag">{p[2]}</span></summary>
            <div className="body">
              <label><input type="checkbox" checked={!!st["p" + i]} onChange={(e) => set("p" + i, e.target.checked)} />Completed</label>
              {L.map((l, j) => <p key={l}><b>{l}:</b> {p[3 + j]}</p>)}
            </div>
          </details>
        ))}
      </div>
      <h2>Advanced project ideas (future goals)</h2>
      <p className="m">From Sagnik's themes. Not beginner assignments.</p>
      <ul>{AP.map((a) => <li key={a}>{a}</li>)}</ul>
    </>
  );
}
