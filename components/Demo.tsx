"use client";

import { useState } from "react";

const ROW = { padding: "11px 0", borderTop: "1px solid #ccc" };

export default function Demo() {
  const [turn, setTurn] = useState(35);
  const [years, setYears] = useState(4);
  const [order, setOrder] = useState(12);
  const [udyam, setUdyam] = useState(true);

  const rules: [string, boolean][] = [
    ["Turnover of ₹20 lakh or more", turn >= 20],
    ["3 years in business", years >= 3],
    ["One similar order of ₹15 lakh or more", order >= 15],
  ];
  const miss = rules.filter((r) => !r[1]).length;

  return (
    <div className="demo">
      <div className="stackv">
        <label className="field" htmlFor="turn">
          Average yearly turnover <output>₹{turn} lakh</output>
          <input id="turn" type="range" min="5" max="200" step="5" value={turn} onChange={(e) => setTurn(+e.target.value)} />
        </label>
        <label className="field" htmlFor="yrs">
          Years in business <output>{years}</output>
          <input id="yrs" type="range" min="0" max="15" value={years} onChange={(e) => setYears(+e.target.value)} />
        </label>
        <label className="field" htmlFor="ord">
          Largest similar order <output>₹{order} lakh</output>
          <input id="ord" type="range" min="0" max="60" value={order} onChange={(e) => setOrder(+e.target.value)} />
        </label>
        <label className="chk" htmlFor="udy">
          <input id="udy" type="checkbox" checked={udyam} onChange={(e) => setUdyam(e.target.checked)} />
          <span>Registered on Udyam as a micro or small enterprise</span>
        </label>
      </div>
      <div className="stackv">
        <div>
          <h3>Sample tender: 400 LED street lights</h3>
          <p className="small">Estimated value ₹38 lakh. Earnest money ₹76,000.</p>
        </div>
        <ul className="stackv" style={{ gap: 0 }}>
          {rules.map(([t, ok]) => (
            <li key={t} className="row" style={ROW}>
              <span>{t}</span>
              <span className={"tag " + (ok ? "ok" : "bad")}>{ok ? "Met" : "Not met"}</span>
            </li>
          ))}
          <li className="row" style={ROW}>
            <span>Earnest money</span>
            <span className={"tag " + (udyam ? "ok" : "mid")}>{udyam ? "May be exempt" : "Pay ₹76,000"}</span>
          </li>
        </ul>
        <p className="big" style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)" }} aria-live="polite">
          {miss === 0 ? "Go: you meet the main conditions" : miss === 1 ? "Close: one condition to solve" : "Skip this one"}
        </p>
        <p>
          {miss === 0
            ? "Next, Bidlyra would list the papers to attach."
            : miss === 1
              ? "Some tenders relax this for small firms or allow a joint bid. Bidlyra points you to the clause that says so."
              : "Your time is better spent on a tender that fits."}
        </p>
      </div>
    </div>
  );
}
