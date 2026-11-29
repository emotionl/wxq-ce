import { useEffect, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import {
  getFirstCharacter,
  phaseMeta,
  phaseOrder,
  type Lineup,
  type PhaseKey,
} from "../data/lineups";

type LineupDetailProps = {
  lineup: Lineup | null;
  phase: PhaseKey;
  panelRef: RefObject<HTMLDivElement | null>;
  onCopy: () => void;
  onShowEarly: () => void;
};

export function LineupDetail({
  lineup,
  phase,
  panelRef,
  onCopy,
  onShowEarly,
}: LineupDetailProps) {
  const [showPivot, setShowPivot] = useState(false);

  useEffect(() => {
    setShowPivot(false);
  }, [lineup?.id, phase]);

  if (!lineup) {
    return (
      <div
        className="detail-panel"
        id="detailPanel"
        ref={panelRef}
        style={{ "--route-accent": "#dcb97e" } as CSSProperties}
      >
        <div className="detail-header">
          <div className="detail-badges">
            <span className="detail-badge accent">等待选择</span>
          </div>
          <h2 className="detail-title" id="detailTitle">
            先选一条匹配路线
          </h2>
          <p className="detail-subtitle">
            点击左侧阵容卡，查看该阶段的具体打法。
          </p>
        </div>
        <div className="detail-body">
          <div className="empty-state">当前筛选下没有可直接展开的阵容。</div>
        </div>
      </div>
    );
  }

  const meta = phaseMeta[phase];
  const content = lineup.phase[phase];
  const activeIndex = phaseOrder.indexOf(phase);
  const openingHero = lineup.phase.early.heroes[0];
  const style = { "--route-accent": lineup.accent } as CSSProperties;

  return (
    <div className="detail-panel" id="detailPanel" ref={panelRef} style={style}>
      <div className="detail-header">
        <div className="detail-badges">
          <span className="detail-badge accent">
            {meta.index} · {meta.rounds}
          </span>
          <span className="detail-badge">{lineup.tier}</span>
          <span className="detail-badge">{lineup.size}</span>
          <span className="detail-badge">难度 {lineup.difficulty}</span>
        </div>
        <h2 className="detail-title" id="detailTitle">
          {lineup.name}
        </h2>
        <p className="detail-subtitle">{lineup.subtitle}</p>
      </div>

      <div className="detail-body">
        {phase !== "early" ? (
          <div className="route-origin">
            <div className="route-origin-main">
              <span>攻略前置</span>
              <button type="button" onClick={onShowEarly}>
                {openingHero}开局
              </button>
              <span className="route-origin-arrow" aria-hidden="true">
                →
              </span>
              <strong>{lineup.name}</strong>
            </div>
            <div className="route-origin-footer">
              <p>未按此前置开局时，按中途变阵处理，资源衔接会不同。</p>
              <button
                className="route-origin-check"
                type="button"
                aria-expanded={showPivot}
                onClick={() => setShowPivot((current) => !current)}
              >
                {showPivot ? "收起变阵说明" : `我前期不是${openingHero}`}
              </button>
            </div>
            {showPivot ? (
              <div className="route-pivot-note">
                <strong>按中途变阵重新计算</strong>
                <p>
                  你不会继承{openingHero}
                  标准开局的等级与装备节奏。请从当前回合已有的主 C
                  与关键装重新判断，不要为了补前置卖掉已经成型的主 C。
                </p>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="phase-path" aria-label="整局阶段">
          {phaseOrder.map((key, index) => {
            const nodeMeta = phaseMeta[key];
            const classes = [
              "phase-node",
              index < activeIndex ? "is-done" : "",
              index === activeIndex ? "is-active" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div className={classes} key={key}>
                <strong>
                  {nodeMeta.index} · {nodeMeta.pathTitle}
                </strong>
                <span>{nodeMeta.rounds.replace(" 回合", "")}</span>
              </div>
            );
          })}
        </div>

        <section className="detail-section">
          <div className="section-label">
            <span>THIS STAGE</span>
            <small>{meta.rounds}</small>
          </div>
          <p className="stage-summary">{content.headline}</p>
          <ol className="step-list">
            {content.steps.map((step, index) => (
              <li className="step-item" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>{step}</div>
              </li>
            ))}
          </ol>
          <div className="next-move">
            <b>下一手</b>
            <span>{content.next}</span>
          </div>
        </section>

        <section className="detail-section">
          <div className="section-label">
            <span>ROLE MAP</span>
            <small>谁吃等级，谁是工具位</small>
          </div>
          <div className="role-grid">
            {lineup.roles.map(([hero, role, note]) => (
              <div className="role-row" key={`${hero}-${role}`}>
                <span className="role-avatar" aria-hidden="true">
                  {getFirstCharacter(hero)}
                </span>
                <div className="role-copy">
                  <strong>
                    {hero} · {role}
                  </strong>
                  <span>{note}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <div className="section-label">
            <span>ITEM PRIORITY</span>
            <small>先做哪件，给谁</small>
          </div>
          <div className="equipment-list">
            {lineup.equipment.map(([item, owner, note]) => (
              <div className="equipment-row" key={`${item}-${owner}`}>
                <strong>{item}</strong>
                <b>{owner}</b>
                <span>{note}</span>
              </div>
            ))}
          </div>
          <p className="avoid-note">
            <b>别踩这个坑：</b>
            {lineup.avoid}
          </p>
        </section>

        <div className="detail-actions">
          <button
            className="primary-button copy-route"
            id="copyRoute"
            type="button"
            onClick={onCopy}
          >
            复制这条阶段路线
          </button>
        </div>
      </div>
    </div>
  );
}
