/**
 * Line icons for the 12 bonus covers, redrawn from the live fithappns.com/ggl bonus cards.
 * Index 0 = bonus 01. Elements with className "r" render in brand red, "soft" in muted grey.
 */
import type { ReactNode } from "react";

export const bonusIcons: ReactNode[] = [
  <g key="b1"><rect x="8" y="24" width="7" height="19" rx="2" /><rect x="49" y="24" width="7" height="19" rx="2" /><path d="M15 30h34M15 37h34M5 29v9m54-9v9" /><circle className="r" cx="32" cy="14" r="9" /><path className="r" d="M32 9v6l4 2" /></g>,
  <g key="b2"><circle cx="32" cy="33" r="19" /><circle className="soft" cx="32" cy="33" r="13" /><path d="M6 15v11m5-11v11m-5 0q2.5 5 5 0M8.5 30v22M57 15q-8 8 0 17v20V15" /><path className="r" d="M28 37q-6-6 0-12 5 0 7 6m-7 6q9 2 11-8M30 32l5-4" /></g>,
  <g key="b3"><path d="M13 17h31l-6-6m6 6l-6 6M51 47H20l6-6m-6 6l6 6" /><path className="r" d="M8 30h15v17H8zM11 26h9v4M12 35h7M42 27h14l-2 13H44zM46 23h7M46 44h6" /></g>,
  <g key="b4"><circle cx="35" cy="12" r="5" /><path d="M30 23l9 5 10-8M30 23l-5 16h16l8 13M25 39l-7 13M11 22v21h26M11 43v10" /><path className="r" d="M45 9l7 3-2 7M52 12l-9 5" /></g>,
  <g key="b5"><rect x="12" y="23" width="39" height="31" rx="5" /><path d="M25 23v-7h14v7M21 29v19m22-19v19" /><path className="r" d="M30 9l19 3 8-6 3 3-6 8 3 5-3 2-5-5-19-6z" /></g>,
  <g key="b6"><rect x="10" y="14" width="44" height="41" rx="5" /><path d="M10 25h44M22 8v12m20-12v12M19 33h4m7 0h4m7 0h4m-26 8h4" /><path className="r" d="M29 43l5 5 12-12" /></g>,
  <g key="b7"><path d="M9 41h46M14 41a18 18 0 0136 0M28 20h8m-4-5v5M14 49h36" /><path className="r" d="M22 32q3-5 9-5M46 10l3 4 5-1-3 4 1 5-4-3-4 1 2-5z" /></g>,
  <g key="b8"><path d="M38 11a22 22 0 11-27 28A22 22 0 0038 11Z" /><path className="r" d="M43 10h9l-9 10h9M48 29h7l-7 8h7" /><path className="soft" d="M22 46q5 4 12 1" /></g>,
  <g key="b9"><path d="M10 25h44l-5 28H15zM21 25l7-15m15 15l-7-15M22 33v12m10-12v12m10-12v12" /><path className="r" d="M9 17h8m-4-4v8M47 9h7m-3.5-3.5v7" /></g>,
  <g key="b10"><path d="M13 12v42h43M21 45l9-11 9 4 14-19" /><path className="r" d="M43 19h10v10" /><circle className="soft" cx="30" cy="34" r="2" /></g>,
  <g key="b11"><path d="M12 35h40q-3 18-20 18T12 35Z" /><path className="soft" d="M17 41h30" /><path d="M17 35q-3-9 5-10 0-9 8-8 5-9 11-2 9-1 8 10 7 3 2 10" /><path className="r" d="M28 26h9m-4.5-4.5v9" /></g>,
  <g key="b12"><path d="M7 28L32 8l25 20M15 25v30h34V25" /><path className="r" d="M23 34v14m18-14v14M19 38v6m26-6v6M23 41h18" /></g>,
];

/** Extra covers for the Lifestyle Library, drawn in the same 64×64 line style. */
export const extraIcons = {
  travelFood: (
    <g>
      <path d="M8 44h48M13 44a19 15 0 0 1 38 0M30 29h4" />
      <path className="r" d="M18 18l26-7 5 2-25 9-6 5-3-1 2-6zM30 14l-4-5 3-1 7 4" />
    </g>
  ),
  mealPrep: (
    <g>
      <rect x="7" y="32" width="23" height="17" rx="3" />
      <rect x="34" y="32" width="23" height="17" rx="3" />
      <path d="M7 38h23M34 38h23" />
      <rect className="r" x="20" y="12" width="24" height="14" rx="3" />
      <path className="r" d="M20 18h24" />
    </g>
  ),
  festive: (
    <g>
      <rect x="13" y="29" width="38" height="25" rx="3" />
      <path d="M11 23h42v6H11zM32 23v31" />
      <path className="r" d="M32 23q-10-12-14-5t14 5q10-12 14-5t-14 5M50 7v6m-3-3h6M14 9v4m-2-2h4" />
    </g>
  ),
};
