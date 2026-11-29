import type { PhaseKey } from "../data/lineups";
import { phaseMeta } from "../data/lineups";

type StageHeaderProps = {
  phase: PhaseKey;
};

export function StageHeader({ phase }: StageHeaderProps) {
  const meta = phaseMeta[phase];

  return (
    <section className="stage-hero" aria-labelledby="stageTitle">
      <div className="stage-hero-copy">
        <div className="eyebrow-row">
          <span className="eyebrow" id="stageKicker">
            {meta.kicker}
          </span>
          <span className="round-pill" id="stageRounds">
            {meta.rounds}
          </span>
        </div>
        <h2 id="stageTitle">{meta.title}</h2>
        <p id="stageLead">{meta.lead}</p>
      </div>
      <div className="stage-metrics" id="stageMetrics">
        {meta.metrics.map(([value, label]) => (
          <div className="metric" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
