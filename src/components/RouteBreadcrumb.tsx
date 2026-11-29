import type { Lineup, PhaseKey } from "../data/lineups";

type RouteBreadcrumbProps = {
  lineup: Lineup | null;
  phase: PhaseKey;
  onSelectPhase: (phase: PhaseKey) => void;
};

export function RouteBreadcrumb({
  lineup,
  phase,
  onSelectPhase,
}: RouteBreadcrumbProps) {
  if (!lineup) return null;

  const steps: Array<{
    phase: PhaseKey;
    label: string;
    caption: string;
  }> = [
    {
      phase: "early",
      label: `${lineup.phase.early.heroes[0]}开局`,
      caption: "起手",
    },
    {
      phase: "mid",
      label: `${lineup.phase.mid.heroes[0]}主 C`,
      caption: "定核",
    },
    {
      phase: "late",
      label: lineup.name,
      caption: "终局",
    },
  ];

  return (
    <nav className="route-breadcrumb" aria-label="当前路线">
      <span className="route-breadcrumb-label">当前路线</span>
      <div className="route-breadcrumb-track">
        {steps.map((step, index) => (
          <span className="route-breadcrumb-group" key={step.phase}>
            <button
              className={`route-breadcrumb-step ${phase === step.phase ? "is-current" : ""}`}
              type="button"
              aria-current={phase === step.phase ? "step" : undefined}
              onClick={() => onSelectPhase(step.phase)}
            >
              <small>{step.caption}</small>
              <strong>{step.label}</strong>
            </button>
            {index < steps.length - 1 ? (
              <span className="route-breadcrumb-arrow" aria-hidden="true">
                →
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </nav>
  );
}
