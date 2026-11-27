import { Link } from "react-router-dom";
import Bar from "../components/Bar.jsx";
import { W } from "../data/weeks.js";
import { monthPct, totals, useProgress, weekPct } from "../hooks/useProgress.jsx";
const MONTHS = ["Foundations", "Machine Learning", "Deep Learning, NLP and LLMs"];
export default function Home() {
  const { st, set, reset } = useProgress();
  const [d, n] = totals(st);
  let cur = W.findIndex((_, i) => weekPct(st, i) < 1); if (cur < 0) cur = 11;
  const doReset = () => { if (window.confirm("Erase all progress and notes?") && window.confirm("Really reset? This cannot be undone.")) reset(); };
  return (
    <>
      <h1>AI // ML — 3-Month Roadmap</h1>
      <p className="m">My personal path from beginner to a serious AI/ML foundation: 12 weeks, one clear order.</p>
      <div className="c">
        <b>{d}/{n} done</b><Bar p={d / n} />
        <div className="m">Now: Week {cur + 1} — {W[cur][0]} (Month {Math.floor(cur / 4) + 1})</div>
        {MONTHS.map((t, m) => <div key={m} className="mrow"><span>Month {m + 1} · {t}</span><Bar p={monthPct(st, m)} /></div>)}
        <Link className="btn" to={`/roadmap?w=${cur}`}>Start Learning</Link>
      </div>
      <h2>Who is this for?</h2>
      <p>A beginner computer-science student who wants to become an AI/ML engineer. Three months build a foundation and a direction; they do not make anyone an expert. Anything beyond that lives on the Advanced page as a long-term map.</p>
      <h2>How do I use this?</h2>
      <p>Follow the weeks in order. Each has a short topic list, a few chosen resources and one task. Daily rhythm: learn a concept, read or watch one resource, code it, solve one exercise, write down what you understood, review yesterday. Aim for a realistic 2–3 hours, not twenty things a day.</p>
      <h2>A guide to making projects</h2>
      <p>Projects are where understanding is tested. Explain your choices in the README, evaluate honestly, and write down where your model fails. Four core projects are placed in the roadmap; advanced ideas are future goals.</p>
      <h2>Should I use AI?</h2>
      <p>Use it to understand the what and why and to read documentation faster. Write the implementation yourself.</p>
      <h2>Where this comes from</h2>
      <p>Structure inspired by <a href="https://onesem.namishh.com/ai" target="_blank" rel="noopener noreferrer">Namish's AI // ML roadmap</a>; the advanced map comes from <a href="https://datavorous.com/writing/ml/" target="_blank" rel="noopener noreferrer">Sagnik's ML article</a>. See <Link to="/sources">Sources</Link> for exactly what was and was not read.</p>
      <h2>Notes and doubts</h2>
      <textarea rows="4" value={st.notes || ""} onChange={(e) => set("notes", e.target.value)} placeholder="Write doubts here" aria-label="Notes" />
      <p><button className="btn g" onClick={doReset}>Reset all progress</button></p>
    </>
  );
}
