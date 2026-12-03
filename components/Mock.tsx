import type { Project } from "@/data/profile";

// Small CSS-drawn previews of each project (no screenshots needed).
function Bar() {
  return (
    <div className="mock-bar">
      <span />
      <span />
      <span />
    </div>
  );
}

export default function Mock({ kind }: { kind: Project["mock"] }) {
  if (kind === "crm") {
    const cols: [string, number][] = [["New", 3], ["Contacted", 2], ["Proposal", 2], ["Won", 1]];
    return (
      <div className="mock mock-crm" aria-hidden="true">
        <Bar />
        <div className="kanban">
          {cols.map(([name, n]) => (
            <div className="kcol" key={name}>
              <b>{name}</b>
              {Array.from({ length: n }, (_, i) => <i key={i} />)}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "hr") {
    return (
      <div className="mock mock-hr" aria-hidden="true">
        <Bar />
        <div className="hr-grid">
          <div className="hr-side"><i /><i /><i /><i /></div>
          <div className="hr-main">
            <div className="hr-stats"><em /><em /><em /></div>
            {["ok", "wait", "ok", "no", "wait"].map((s, i) => (
              <div className="hr-row" key={i}>
                <span className="av" />
                <span className="ln" />
                <span className={`pill ${s}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (kind === "reports") {
    return (
      <div className="mock mock-reports" aria-hidden="true">
        <Bar />
        <div className="rep-hero" />
        <div className="rep-grid">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i}><i /><i className="s" /></div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mock mock-listing" aria-hidden="true">
      <Bar />
      <div className="lst">
        {Array.from({ length: 4 }, (_, i) => (
          <div className="lst-row" key={i}>
            <span className="thumb" />
            <span className="txt"><i /><i className="s" /></span>
            <span className="lbtn" />
          </div>
        ))}
      </div>
    </div>
  );
}
