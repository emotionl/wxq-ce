import type { CSSProperties } from "react";
import {
  getFirstCharacter,
  type Lineup,
  type PhaseKey,
} from "../data/lineups";

type LineupCardProps = {
  index: number;
  lineup: Lineup;
  phase: PhaseKey;
  isActive: boolean;
  onSelect: (id: string) => void;
};

export function LineupCard({
  index,
  lineup,
  phase,
  isActive,
  onSelect,
}: LineupCardProps) {
  const party = lineup.roles.slice(0, 4);
  const extra = Math.max(0, lineup.roles.length - 4);
  const openingHero = lineup.phase.early.heroes[0];
  const style = { "--route-accent": lineup.accent } as CSSProperties;

  return (
    <div className="lineup-item" role="listitem">
      <button
        className={`lineup-card ${isActive ? "is-active" : ""}`}
        data-lineup={lineup.id}
        type="button"
        aria-pressed={isActive}
        style={style}
        onClick={() => onSelect(lineup.id)}
      >
        <div className="lineup-card-top">
          <span className="route-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="route-title-group">
            <h4>
              {lineup.name}{" "}
              <span>
                {lineup.subtitle}
                {phase !== "early" ? ` · 前置 ${openingHero}` : ""}
              </span>
            </h4>
          </div>
          <span className="mini-tier">{lineup.tier}</span>
        </div>
        <p>{lineup.phase[phase].headline}</p>
        <div className="lineup-card-bottom">
          <div className="mini-party" aria-label="阵容核心">
            {party.map(([hero]) => (
              <span className="mini-avatar" aria-hidden="true" key={hero}>
                {getFirstCharacter(hero)}
              </span>
            ))}
            {extra ? <span className="mini-party-more">+{extra}</span> : null}
          </div>
          <div className="card-meta">
            <span>
              <b>{lineup.size}</b>
            </span>
            <span>难度 {lineup.difficulty}</span>
            <span className="mobile-card-action">展开</span>
            <span className="card-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
