import { OTHER } from "../data/sources.js";
import { S, C } from "../data/resources.js";
export default function Sources() {
  return (
    <>
      <h1>Sources</h1>
      <p className="m">Origin tags: <b>{S}</b> = linked in his article. <b>{C}</b> = my additions, not from either source. Link status was not checked beyond the pages actually read.</p>
      {OTHER.map((o) => <div className="c" key={o[1]}><a href={o[1]} target="_blank" rel="noopener noreferrer">{o[0]}</a><div className="m">{o[2]}</div></div>)}
      <div className="c"><b>Reddit:</b> Sagnik's Reddit identity could not be verified. Add the profile here later.</div>
      <div className="c"><b>Optional background (not core ML):</b> Sagnik's ray tracer and garbage collector posts.</div>
    </>
  );
}
