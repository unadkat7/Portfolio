import type { Project } from "@/lib/content";
export function ProjectVisual({ kind }: { kind: Project["slug"] }) {
  return (
    <div
      className={`project-visual visual-${kind}`}
      role="img"
      aria-label={`${kind === "voyagent" ? "VoyAgent multi-agent planning" : kind === "codestage" ? "CodeStage background evaluation" : "CampusOne shared backend"} architecture illustration`}
    >
      <span className="preview-hint">EXPLORE PROJECT ↗</span>
      <div className="architecture-sheet">
        <div className="sheet-top">
          <span className="sheet-brand">
            {kind === "voyagent"
              ? "✳ VOYAGENT"
              : kind === "codestage"
                ? "⌘ CODESTAGE"
                : "▦ CAMPUSONE"}
          </span>
          <span>
            ARCHITECTURE / 0
            {kind === "voyagent" ? 1 : kind === "codestage" ? 2 : 3}
          </span>
        </div>
        {kind === "voyagent" ? (
          <>
            <h3>
              One journey.
              <br />
              <em>A team of agents.</em>
            </h3>
            <div className="diagram-node central">Travel request + context</div>
            <div className="diagram-stem" />
            <div className="diagram-row">
              <span>
                ↗<b>Flights</b>
              </span>
              <span>
                ▤<b>Hotels</b>
              </span>
              <span>
                ⌁<b>Itinerary</b>
              </span>
            </div>
            <div className="diagram-stem" />
            <div className="diagram-node final">
              ✓ Budget review & final plan
            </div>
          </>
        ) : kind === "codestage" ? (
          <>
            <h3>
              Your code.
              <br />
              <em>Its next challenge.</em>
            </h3>
            <div className="mini-editor">
              <div>
                <i />
                <i />
                <i />
                <span>submission.js</span>
              </div>
              <code>
                <span>await</span> queue.add(
                <br />
                &nbsp; <b>&quot;evaluate&quot;</b>, &#123; submissionId &#125;
                <br />
                );
              </code>
            </div>
            <div className="execution-flow">
              <span>API</span>
              <b>→</b>
              <span>Redis queue</span>
              <b>→</b>
              <span>Judge0</span>
            </div>
            <div className="mini-verdict">✓ Verdict · runtime · memory</div>
          </>
        ) : (
          <>
            <h3>
              Campus life.
              <br />
              <em>Connected.</em>
            </h3>
            <div className="campus-diagram">
              {["ERP", "Classrooms", "CodeStage", "Placements"].map((s, i) => (
                <div key={s}>
                  <span>{["▦", "▤", "⌘", "↗"][i]}</span>
                  {s}
                </div>
              ))}
            </div>
            <div className="diagram-stem" />
            <div className="diagram-node final">
              Express API · shared authentication
            </div>
            <div className="database-node">MongoDB</div>
          </>
        )}
        <div className="sheet-bottom">
          <span>
            {kind === "voyagent"
              ? "LANGGRAPH · FASTAPI"
              : kind === "codestage"
                ? "BULLMQ · JUDGE0"
                : "NODE.JS · MONGODB"}
          </span>
          <span>BUILD NOTES ↗</span>
        </div>
      </div>
      <span className="preview-caption">Architecture illustration</span>
    </div>
  );
}
