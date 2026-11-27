import { createContext, useContext, useEffect, useState } from "react";
import { W } from "../data/weeks.js";
import { P } from "../data/projects.js";
const Ctx = createContext(null);
const KEY = "aiml-progress-v2";
export function ProgressProvider({ children }) {
  const [st, setSt] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage unavailable */ } }, [st]);
  const set = (k, v) => setSt((s) => ({ ...s, [k]: v }));
  const reset = () => setSt({});
  return <Ctx.Provider value={{ st, set, reset }}>{children}</Ctx.Provider>;
}
export const useProgress = () => useContext(Ctx);
export const weekPct = (st, i) => W[i][3].filter((_, j) => st[`w${i}t${j}`]).length / W[i][3].length;
export const monthPct = (st, m) => [0, 1, 2, 3].reduce((a, k) => a + weekPct(st, m * 4 + k), 0) / 4;
export function totals(st) {
  let d = 0, n = 0;
  W.forEach((w, i) => w[3].forEach((_, j) => { n++; if (st[`w${i}t${j}`]) d++; }));
  P.forEach((_, i) => { n++; if (st["p" + i]) d++; });
  return [d, n];
}
