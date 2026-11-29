import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearch } from "@tanstack/react-router";
import { HeroPicker } from "../components/HeroPicker";
import { LineupCard } from "../components/LineupCard";
import { LineupDetail } from "../components/LineupDetail";
import { RouteBreadcrumb } from "../components/RouteBreadcrumb";
import { RulesDialog } from "../components/RulesDialog";
import { StageHeader } from "../components/StageHeader";
import { StageRail } from "../components/StageRail";
import { Topbar } from "../components/Topbar";
import {
  getCompatibleLineups,
  getDefaultLineupId,
  getLineup,
  getPhaseForRound,
  isPhaseKey,
  PHASE_ROUNDS,
  phaseMeta,
  type Lineup,
  type PhaseKey,
} from "../data/lineups";
import { usePhaseSeo } from "../hooks/usePhaseSeo";
import { resolvePhaseState } from "../router";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

const routeText = (lineup: Lineup, phase: PhaseKey) => {
  const meta = phaseMeta[phase];
  const content = lineup.phase[phase];

  return [
    `${lineup.name}｜${meta.rounds}｜${lineup.size}｜难度${lineup.difficulty}`,
    content.headline,
    ...content.steps.map((step, index) => `${index + 1}. ${step}`),
    `下一手：${content.next}`,
    `装备：${lineup.equipment
      .map(([item, owner]) => `${item}→${owner}`)
      .join("；")}`,
    `注意：${lineup.avoid}`,
  ].join("\n");
};

const getRouteHeroForPhase = (lineup: Lineup, phase: PhaseKey) =>
  lineup.phase[phase].heroes.find((hero) =>
    phaseMeta[phase].heroes.includes(hero)
  ) ?? phaseMeta[phase].heroes[0];

export function PhasePage() {
  const params = useParams({ from: "/phase/$phase" });
  const search = useSearch({ from: "/phase/$phase" });
  const navigate = useNavigate({ from: "/phase/$phase" });
  const detailRef = useRef<HTMLDivElement>(null);
  const mobileDetailRef = useRef<HTMLDivElement>(null);
  const mobileSheetRef = useRef<HTMLDialogElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const [toast, setToast] = useState({ message: "", visible: false });
  const isMobile = useMediaQuery("(max-width: 840px)");

  const phase: PhaseKey = isPhaseKey(params.phase) ? params.phase : "early";
  const resolved = resolvePhaseState(phase, search);
  const round = resolved.round;
  const matches = getCompatibleLineups(phase, resolved.hero);
  const candidate = getLineup(resolved.lineupId);
  const activeLineup =
    candidate &&
    candidate.phase[phase].heroes.some(
      (hero) => !resolved.hero || hero === resolved.hero
    )
      ? candidate
      : null;

  usePhaseSeo(phase, activeLineup);

  const showToast = (message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ message, visible: true });
    toastTimer.current = window.setTimeout(() => {
      setToast((current) => ({ ...current, visible: false }));
    }, 1900);
  };

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    []
  );

  const goToState = (
    nextPhase: PhaseKey,
    hero: string | undefined,
    routeId?: string,
    roundOverride?: number
  ) => {
    const route = routeId ?? getDefaultLineupId(nextPhase, hero);
    const range = PHASE_ROUNDS[nextPhase];
    const requestedRound = roundOverride ?? round;
    const nextRound =
      requestedRound >= range.min && requestedRound <= range.max
        ? requestedRound
        : range.default;

    void navigate({
      to: "/phase/$phase",
      params: { phase: nextPhase },
      search: {
        hero: hero ?? "all",
        route,
        round: nextRound,
      },
    });
  };

  const selectLineup = (id: string) => {
    void navigate({
      to: "/phase/$phase",
      params: { phase },
      search: {
        hero: resolved.heroToken,
        route: id,
        round,
      },
    });

    if (isMobile) {
      window.setTimeout(() => {
        mobileSheetRef.current?.showModal();
      }, 40);
    }
  };

  const changeRound = (nextRound: number) => {
    const clampedRound = Math.min(15, Math.max(1, nextRound));
    const nextPhase = getPhaseForRound(clampedRound);

    if (activeLineup) {
      goToState(
        nextPhase,
        getRouteHeroForPhase(activeLineup, nextPhase),
        activeLineup.id,
        clampedRound
      );
      return;
    }

    goToState(
      nextPhase,
      phaseMeta[nextPhase].heroes[0],
      undefined,
      clampedRound
    );
  };

  const copyCurrentRoute = async () => {
    if (!activeLineup) return;
    const text = routeText(activeLineup, phase);

    try {
      await navigator.clipboard.writeText(text);
      showToast("阶段路线已复制");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand("copy");
        showToast("阶段路线已复制");
      } catch {
        showToast("复制失败，请手动选择文本");
      }

      textarea.remove();
    }
  };

  return (
    <>
      <Topbar onOpenRules={() => dialogRef.current?.showModal()} />

      <main className="app-shell" id="top">
        <StageRail
          activePhase={phase}
          onSelectPhase={(nextPhase) => {
            const nextHero = activeLineup
              ? getRouteHeroForPhase(activeLineup, nextPhase)
              : phaseMeta[nextPhase].heroes[0];
            goToState(nextPhase, nextHero, activeLineup?.id);
          }}
        />

        <section className="workspace">
          <StageHeader
            phase={phase}
            round={round}
            onRoundChange={changeRound}
          />
          <RouteBreadcrumb
            lineup={activeLineup}
            phase={phase}
            onSelectPhase={(nextPhase) => {
              if (!activeLineup) {
                goToState(nextPhase, phaseMeta[nextPhase].heroes[0]);
                return;
              }
              goToState(
                nextPhase,
                getRouteHeroForPhase(activeLineup, nextPhase),
                activeLineup.id
              );
            }}
          />
          <HeroPicker
            phase={phase}
            activeHero={resolved.hero}
            onSelectHero={(hero) => goToState(phase, hero)}
          />

          <div className="route-grid">
            <section className="lineup-column" aria-labelledby="lineupTitle">
              <div className="section-heading lineup-heading">
                <div>
                  <span className="eyebrow">MATCHED ROUTES</span>
                  <h3 id="lineupTitle">匹配路线</h3>
                </div>
                <span
                  className="result-count"
                  id="resultCount"
                  aria-live="polite"
                >
                  {resolved.hero
                    ? `${resolved.hero}可走 ${matches.length} 条`
                    : `共 ${matches.length} 条路线`}
                </span>
              </div>

              <div className="lineup-list" id="lineupList" role="list">
                {matches.length ? (
                  matches.map((lineup, index) => (
                    <LineupCard
                      index={index}
                      isActive={lineup.id === activeLineup?.id}
                      key={lineup.id}
                      lineup={lineup}
                      phase={phase}
                      onSelect={selectLineup}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    这张牌在当前阶段没有直接对应的成型路线。
                    <br />
                    可以点“看全部”，或切到中期查看它作为过渡牌的去向。
                  </div>
                )}
              </div>
            </section>

            {!isMobile ? (
              <section className="detail-column" aria-labelledby="detailTitle">
                <LineupDetail
                  lineup={activeLineup}
                  phase={phase}
                  panelRef={detailRef}
                  onCopy={() => void copyCurrentRoute()}
                  onShowEarly={() => {
                    if (!activeLineup) return;
                    goToState(
                      "early",
                      getRouteHeroForPhase(activeLineup, "early"),
                      activeLineup.id
                    );
                  }}
                />
              </section>
            ) : null}
          </div>

          <footer className="app-footer">
            <p>
              节奏与装备参考 11 月社区攻略及官方阵容图整理；同名英雄以游戏内实际卡池为准。
            </p>
            <span>WANXIANGQI · CHANGXIAOE COMPASS</span>
          </footer>
        </section>
      </main>

      <RulesDialog
        dialogRef={dialogRef}
        onClose={() => dialogRef.current?.close()}
        onStartChoosing={() => dialogRef.current?.close()}
      />

      {isMobile ? (
        <dialog
          className="mobile-detail-sheet"
          ref={mobileSheetRef}
          aria-labelledby="detailTitle"
        >
          <div className="mobile-detail-shell">
            <div className="mobile-detail-bar">
              <button
                className="mobile-sheet-back"
                type="button"
                onClick={() => mobileSheetRef.current?.close()}
              >
                <span aria-hidden="true">←</span>
                返回路线
              </button>
              <span className="mobile-sheet-stage">
                {phaseMeta[phase].index} · {phaseMeta[phase].pathTitle}
              </span>
              <button
                className="mobile-sheet-close"
                type="button"
                aria-label="关闭阵容详情"
                onClick={() => mobileSheetRef.current?.close()}
              >
                ×
              </button>
            </div>
            <div className="mobile-detail-content">
              <LineupDetail
                lineup={activeLineup}
                phase={phase}
                panelRef={mobileDetailRef}
                onCopy={() => void copyCurrentRoute()}
                onShowEarly={() => {
                  if (!activeLineup) return;
                  goToState(
                    "early",
                    getRouteHeroForPhase(activeLineup, "early"),
                    activeLineup.id
                  );
                }}
              />
            </div>
          </div>
        </dialog>
      ) : null}

      <div
        className={`toast ${toast.visible ? "is-visible" : ""}`}
        id="toast"
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>
    </>
  );
}
