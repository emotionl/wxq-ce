import {
  getFirstCharacter,
  lineups,
  phaseMeta,
  type PhaseKey,
} from "../data/lineups";

type HeroPickerProps = {
  phase: PhaseKey;
  activeHero: string | undefined;
  onSelectHero: (hero: string | undefined) => void;
};

export function HeroPicker({
  phase,
  activeHero,
  onSelectHero,
}: HeroPickerProps) {
  const meta = phaseMeta[phase];
  const heroCount = (hero: string) =>
    lineups.filter((lineup) => lineup.phase[phase].heroes.includes(hero)).length;

  return (
    <section className="picker-panel" aria-labelledby="heroPickerTitle">
      <div className="section-heading picker-heading">
        <div>
          <span className="eyebrow">YOUR OPENING</span>
          <h3 id="heroPickerTitle">{meta.pickerTitle}</h3>
        </div>
        <p>{meta.pickerHint}</p>
      </div>

      <div
        className="hero-chips"
        id="heroChips"
        role="group"
        aria-label="开局英雄筛选"
      >
        <button
          className={`hero-chip ${activeHero ? "" : "is-active"}`}
          data-hero=""
          type="button"
          aria-pressed={!activeHero}
          onClick={() => onSelectHero(undefined)}
        >
          <span className="hero-orb" aria-hidden="true">
            全
          </span>
          <span className="hero-chip-label">看全部</span>
          <span className="hero-chip-count">{lineups.length}</span>
        </button>

        {meta.heroes.map((hero) => {
          const isActive = activeHero === hero;
          return (
            <button
              className={`hero-chip ${isActive ? "is-active" : ""}`}
              data-hero={hero}
              key={hero}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectHero(hero)}
            >
              <span className="hero-orb" aria-hidden="true">
                {getFirstCharacter(hero)}
              </span>
              <span className="hero-chip-label">{hero}</span>
              <span className="hero-chip-count">{heroCount(hero)}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
