import { getScaffoldMilestones, getWebHealthSnapshot } from "../src/dashboard";

const health = getWebHealthSnapshot();
const milestones = getScaffoldMilestones();

export default function Home() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Owner console</p>
          <h1>Telugu Voice Orders</h1>
        </div>
        <div className="status-pill" data-status={health.status}>
          {health.status}
        </div>
      </header>

      <section className="workspace" aria-label="Workspace status">
        <div className="primary-panel">
          <div>
            <p className="panel-kicker">Active slice</p>
            <h2>Owner-approved menu knowledge</h2>
          </div>
          <div className="signal-board" aria-label="Operational signals">
            {milestones.map((milestone) => (
              <article className="signal-card" data-tone={milestone.tone} key={milestone.label}>
                <span>{milestone.label}</span>
                <strong>{milestone.state}</strong>
              </article>
            ))}
          </div>
        </div>

        <aside className="readiness-panel" aria-label="Readiness">
          <p className="panel-kicker">Service</p>
          <dl>
            <div>
              <dt>Web</dt>
              <dd>{health.status}</dd>
            </div>
            <div>
              <dt>Schema</dt>
              <dd>{health.dependencies.schema}</dd>
            </div>
            <div>
              <dt>Version</dt>
              <dd>{health.version}</dd>
            </div>
          </dl>
        </aside>
      </section>
    </main>
  );
}
