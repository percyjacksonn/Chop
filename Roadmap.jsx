import { useSearchParams } from "react-router-dom";
import Bar from "../components/Bar.jsx";
import Resource from "../components/Resource.jsx";
import { W } from "../data/weeks.js";
import { ID } from "../data/resources.js";
import { monthPct, useProgress, weekPct } from "../hooks/useProgress.jsx";
const MONTHS = ["Foundations", "Machine Learning", "Deep Learning, NLP and LLMs"];
export default function Roadmap() {
  const { st, set } = useProgress();
  const [sp] = useSearchParams();
  const open = sp.get("w") === null ? -1 : +sp.get("w");
  return (
    <>
      <h1>Roadmap</h1>
      {MONTHS.map((t, m) => (
        <div key={m}>
          <h2>Month {m + 1} — {t}</h2>
          <Bar p={monthPct(st, m)} />
          <div className="tl">
            {[0, 1, 2, 3].map((k) => {
              const i = m * 4 + k, w = W[i], p = weekPct(st, i);
              return (
                <details key={i} id={`w${i}`} open={open === i} className={p === 1 ? "done" : ""}>
                  <summary><h3>Week {i + 1} — {w[0]}</h3><span className="m">{w[1]}</span><Bar p={p} /></summary>
                  <div className="body">
                    <p className="m">Why it matters: {w[2]}</p>
                    {w[3].map((t2, j) => (
                      <label key={j}><input type="checkbox" checked={!!st[`w${i}t${j}`]} onChange={(e) => set(`w${i}t${j}`, e.target.checked)} />{t2}</label>
                    ))}
                    <h4>Resources</h4>
                    {w[4].map((x) => <Resource key={x} r={ID[x]} />)}
                    <p><b>Task:</b> {w[5]}</p>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
}
