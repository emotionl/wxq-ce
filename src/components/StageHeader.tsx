import type { PhaseKey } from "../data/lineups";
import { phaseMeta } from "../data/lineups";
import { RoundStepper } from "./RoundStepper";

type StageHeaderProps = {
  phase: PhaseKey;
  round: number;
  onRoundChange: (round: number) => void;
};

export function StageHeader({
  phase,
  round,
  onRoundChange,
}: StageHeaderProps) {
  const meta = phaseMeta[phase];

  return (
    <section className="stage-hero" aria-labelledby="stageTitle">
      <div className="stage-hero-copy">
        <div className="eyebrow-row">
          <span className="eyebrow" id="stageKicker">
            {meta.kicker}
          </span>
          <RoundStepper round={round} onChange={onRoundChange} />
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
