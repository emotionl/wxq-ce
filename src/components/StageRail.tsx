import { phaseMeta, phaseOrder, type PhaseKey } from "../data/lineups";

type StageRailProps = {
  activePhase: PhaseKey;
  onSelectPhase: (phase: PhaseKey) => void;
};

export function StageRail({ activePhase, onSelectPhase }: StageRailProps) {
  return (
    <aside className="rail">
      <div className="rail-heading">
        <span className="eyebrow">ROUTE MAP</span>
        <h1>
          先定阶段，
          <br />
          再选路线。
        </h1>
        <p>
          嫦小娥不是固定阵容。同一张开局牌，到了中期可能走向完全不同的主 C。
        </p>
      </div>

      <nav className="stage-nav" aria-label="对局阶段">
        {phaseOrder.map((phase) => {
          const meta = phaseMeta[phase];
          const isActive = phase === activePhase;
          return (
            <button
              className={`stage-button ${isActive ? "is-active" : ""}`}
              data-stage={phase}
              key={phase}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectPhase(phase)}
            >
              <span className="stage-index">{meta.index}</span>
              <span className="stage-copy">
                <strong>{phase === "early" ? "前期" : phase === "mid" ? "中期" : "后期"}</strong>
                <small>{meta.rounds} · {meta.pathTitle}</small>
              </span>
              <span className="stage-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          );
        })}
      </nav>

      <div className="rail-note">
        <div className="note-mark" aria-hidden="true">
          月
        </div>
        <div>
          <span>核心节奏</span>
          <p>小菟每回合直接丢；场上有 4 人再交送福；6 级后通常先大后小。</p>
        </div>
      </div>

      <p className="rail-disclaimer">
        非官方攻略工具。阵容强度会随版本与段位变化。
      </p>
    </aside>
  );
}
