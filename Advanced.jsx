import Resource from "../components/Resource.jsx";
import { AG } from "../data/advanced.js";
import { ID } from "../data/resources.js";
export default function Advanced() {
  return (
    <>
      <h1>Beyond the First 3 Months</h1>
      <p className="m">A long-term map of modern AI systems from Sagnik's article. Not a three-month checklist.</p>
      <div className="tl">
        {AG.map((a) => (
          <details key={a[0]}>
            <summary><h3>{a[0]}</h3><span className="tag">{a[5]}</span></summary>
            <div className="body">
              <p><b>Concepts:</b> {a[1]}</p>
              <p><b>Why:</b> {a[2]}</p>
              <p><b>Prerequisites:</b> {a[3]}</p>
              {a[4].split(", ").map((x) => <Resource key={x} r={ID[x]} />)}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
