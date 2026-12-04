import type { CSSProperties } from "react";
import { leadFlow } from "@/data/profile";

const where = { site: "Report website", dm: "DM CRM", email: "Email tool", sales: "Sales CRM" } as const;

// The journey of one website lead, from form to closed deal.
export default function LeadFlow({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="flow">
      <div className="flow-head">
        <p className="eyebrow">How the CRMs work together</p>
        <H>How a lead travels</H>
        <p>From a form on a report website to a closed deal, through the DM CRM, the email tool and the Sales CRM. I built every step of it.</p>
        <ul className="flow-key" aria-label="Where each step happens">
          {(Object.keys(where) as (keyof typeof where)[]).map((k) => (
            <li key={k} className={`at-${k}`}>{where[k]}</li>
          ))}
        </ul>
      </div>
      <ol className="flow-steps">
        {leadFlow.map((s, i) => (
          <li key={s.step} className={`flow-step at-${s.where}`} style={{ "--i": i } as CSSProperties}>
            <span className="flow-num" aria-hidden="true">{i + 1}</span>
            <span className="flow-where">{where[s.where]}</span>
            <strong>{s.step}</strong>
            <span className="flow-detail">{s.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
