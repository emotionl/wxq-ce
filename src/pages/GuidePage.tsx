import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  burningFormula,
  burningSummary,
  counterGroups,
  counterMasters,
  counterPrinciples,
  earlyMusts,
  earlySteps,
  itemRows,
  lateGameCards,
  latePriorities,
  midGoals,
  openingChoices,
  standardComposition,
  standardNotes,
  strategyTabs,
  talentTiers,
  ultimateSources,
  type CounterMaster,
  type GuideMode,
  type StrategyTab,
} from "../data/guide";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "../guide.css";

const setMeta = (
  attribute: "name" | "property",
  key: string,
  content: string
) => {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

const useGuideSeo = (mode: GuideMode) => {
  useEffect(() => {
    const isStrategy = mode === "strategy";
    const title = isStrategy
      ? "嫦小娥焚决上分打法｜王者万象棋对局手册"
      : "21 棋手克制速查｜王者万象棋对局手册";
    const description =
      isStrategy
        ? "嫦小娥焚决上分打法：前期保节奏、中期冲 6 本、后期博弈变阵，以及核心装备分配与上分口诀。"
        : "王者万象棋 21 棋手克制速查：按棋手、阵容、英雄或装备搜索常见阵容与对应克制方案。";
    const canonical = new URL(`/${mode}`, window.location.origin).href;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);

    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [mode]);
};

const guideModeCopy: Record<
  GuideMode,
  {
    eyebrow: string;
    title: string;
    lead: string;
    stats: Array<[number, string]>;
  }
> = {
  strategy: {
    eyebrow: "STRATEGY CODEX",
    title: "焚决上分打法",
    lead: "从开局觉醒到 6 本冲上限，把 1–5 / 6–11 / 12+ 回合的上分节奏整理成一套可直接执行的打法。",
    stats: [
      [strategyTabs.length, "个阶段"],
      [openingChoices.length, "种开局"],
      [itemRows.length, "组装备"],
    ],
  },
  counter: {
    eyebrow: "COUNTER CODEX",
    title: "棋手克制速查",
    lead: "按棋手、阵容或英雄搜索 21 位棋手的常见阵容与对应克制方案，快速完成赛前对位判断。",
    stats: [
      [counterMasters.length, "位棋手"],
      [counterGroups.length, "组速查"],
      [counterPrinciples.length, "条原则"],
    ],
  },
};

function GuideTopbar({ mode }: { mode: GuideMode }) {
  const alternateMode = mode === "strategy" ? "counter" : "strategy";

  return (
    <header className="topbar guide-topbar">
      <Link className="brand" to="/strategy" aria-label="返回焚决上分打法">
        <span className="brand-mark" aria-hidden="true">
          <img src="/icon.svg" alt="" />
        </span>
        <span className="brand-copy">
          <strong>万象棋 · 对局手册</strong>
          <small>焚决打法与对位手册</small>
        </span>
      </Link>

      <nav className="topbar-nav" aria-label="主导航">
        <Link
          className={`topbar-nav-link ${mode === "strategy" ? "is-active" : ""}`}
          to="/strategy"
        >
          焚决上分打法
        </Link>
        <Link
          className={`topbar-nav-link ${mode === "counter" ? "is-active" : ""}`}
          to="/counter"
        >
          棋手克制
        </Link>
      </nav>

      <div className="topbar-actions">
        <span className="version-chip">
          <i aria-hidden="true" /> 11 月版本
        </span>
        <Link
          className="ghost-button guide-mode-switch"
          to={alternateMode === "strategy" ? "/strategy" : "/counter"}
        >
          {alternateMode === "strategy" ? "焚决打法" : "棋手克制"}
        </Link>
      </div>
    </header>
  );
}

function StrategyContent({ tab }: { tab: StrategyTab }) {
  if (tab === "overview") {
    return (
      <div className="guide-content-stack">
        <div className="guide-formula">
          {burningFormula.map((step, index) => (
            <article className="guide-formula-step" key={step.label}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <small>{step.label}</small>
              <strong>{step.title}</strong>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>

        <section className="guide-section">
          <div className="guide-section-heading">
            <span>ULTIMATE SOURCES</span>
            <h2>大招从哪里来</h2>
          </div>
          <div className="guide-source-grid">
            {ultimateSources.map((source) => (
              <article className="guide-source-card" key={source.kind}>
                <span className="guide-kicker">{source.kind}</span>
                <strong>{source.threshold}</strong>
                <h3>{source.title}</h3>
                <p>{source.detail}</p>
              </article>
            ))}
          </div>
          <p className="guide-callout">
            越早升到 6 本，大招数量越多，吃鸡概率越高。
          </p>
        </section>
      </div>
    );
  }

  if (tab === "early") {
    return (
      <div className="guide-content-stack">
        <section className="guide-section">
          <div className="guide-section-heading">
            <span>OPENING CHOICE</span>
            <h2>开局觉醒三选一</h2>
          </div>
          <div className="guide-opening-grid">
            {openingChoices.map((choice) => (
              <article className="guide-opening-card" key={choice.hero}>
                <div>
                  <span className="guide-hero-orb" aria-hidden="true">
                    {choice.hero.slice(0, 1)}
                  </span>
                  <h3>{choice.hero}</h3>
                </div>
                <p>{choice.detail}</p>
                <div className="guide-tags">
                  {choice.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="guide-section">
          <div className="guide-section-heading">
            <span>FIVE-ROUND FORMULA</span>
            <h2>前 5 回合公式</h2>
          </div>
          <ol className="guide-numbered-list">
            {earlySteps.map((step) => (
              <li key={step.title}>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="guide-musts">
            <span>三大务必</span>
            {earlyMusts.map((item) => (
              <p key={item}>
                <i aria-hidden="true">✓</i>
                {item}
              </p>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (tab === "mid") {
    return (
      <div className="guide-content-stack">
        <section className="guide-section">
          <div className="guide-section-heading">
            <span>SIX TO ELEVEN</span>
            <h2>中期四大核心目标</h2>
          </div>
          <ol className="guide-numbered-list">
            {midGoals.map((goal) => (
              <li key={goal}>
                <div>
                  <strong>{goal}</strong>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="guide-section">
          <div className="guide-section-heading">
            <span>TALENT PRIORITY</span>
            <h2>天赋选择优先级</h2>
          </div>
          <div className="guide-tier-list">
            {talentTiers.map((tier) => (
              <article className="guide-tier" key={tier.tier}>
                <span>{tier.tier}</span>
                <div>
                  <strong>{tier.title}</strong>
                  <p>{tier.detail}</p>
                </div>
                <div className="guide-tags">
                  {tier.examples.map((example) => (
                    <span key={example}>{example}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (tab === "late") {
    return (
      <div className="guide-content-stack">
        <section className="guide-section">
          <div className="guide-section-heading">
            <span>LATE GAME</span>
            <h2>后期四件事</h2>
          </div>
          <ol className="guide-numbered-list">
            {latePriorities.map((item) => (
              <li key={item}>
                <div>
                  <strong>{item}</strong>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="guide-section">
          <div className="guide-section-heading">
            <span>STANDARD BOARD</span>
            <h2>标准成型配置</h2>
          </div>
          <div className="guide-board">
            {standardComposition.map((slot, index) => (
              <div className="guide-board-slot" key={`${slot}-${index}`}>
                <span>{index + 1}</span>
                <strong>{slot}</strong>
              </div>
            ))}
          </div>
          <div className="guide-tags guide-tags-large">
            {standardNotes.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </div>
        </section>

        <section className="guide-section">
          <div className="guide-section-heading">
            <span>FINAL TABLE</span>
            <h2>决赛圈博弈卡</h2>
          </div>
          <div className="guide-game-cards">
            {lateGameCards.map((card) => (
              <span key={card}>{card}</span>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (tab === "items") {
    return (
      <section className="guide-section guide-section-single">
        <div className="guide-section-heading">
          <span>ITEM TABLE</span>
          <h2>核心装备精准分配</h2>
        </div>
        <div className="guide-item-table">
          {itemRows.map((row) => (
            <div className="guide-item-row" key={row.hero}>
              <strong>{row.hero}</strong>
              <div>
                {row.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="guide-summary">
      <span className="guide-kicker">THREE-LINE SUMMARY</span>
      <h2>上分口诀</h2>
      <div className="guide-summary-lines">
        {burningSummary.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}

function CounterDetail({ master }: { master: CounterMaster | null }) {
  if (!master) {
    return (
      <div className="counter-detail-empty">
        <span>COUNTER LOOKUP</span>
        <h2>选择一个棋手</h2>
        <p>查看他常见阵容与对应克制方案。</p>
      </div>
    );
  }

  return (
    <div className="counter-detail">
      <div className="counter-detail-header">
        <span>第 {master.group} 组</span>
        <h2>遇到 {master.name}</h2>
        <p>{master.summary}</p>
      </div>
      <div className="counter-line-list">
        {master.lines.map((line) => (
          <article className="counter-line" key={line.comp}>
            <span className="guide-kicker">{line.comp}</span>
            <strong>{line.primary}</strong>
            <p>{line.detail}</p>
            <div className="guide-tags">
              {line.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CounterLibrary() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(0);
  const [selectedId, setSelectedId] = useState(counterMasters[0]?.id ?? "");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isMobile = useMediaQuery("(max-width: 900px)");

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return counterMasters.filter((master) => {
      if (group && master.group !== group) return false;
      if (!keyword) return true;
      const haystack = [
        master.name,
        ...master.aliases,
        master.summary,
        ...master.lines.flatMap((line) => [
          line.comp,
          line.primary,
          line.detail,
          ...line.tags,
        ]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(keyword);
    });
  }, [group, query]);

  const activeMaster =
    filtered.find((master) => master.id === selectedId) ??
    filtered[0] ??
    null;

  const openMaster = (id: string) => {
    setSelectedId(id);
    if (isMobile) {
      window.setTimeout(() => dialogRef.current?.showModal(), 20);
    }
  };

  return (
    <div className="guide-content-stack">
      <section className="guide-section guide-section-single">
        <div className="guide-section-heading">
          <span>CORE PRINCIPLES</span>
          <h2>克制核心思路</h2>
        </div>
        <div className="counter-principles">
          {counterPrinciples.map((principle) => (
            <article className="counter-principle" key={principle.title}>
              <span>{principle.title}</span>
              <strong>{principle.answer}</strong>
              <p>{principle.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="guide-section guide-section-single">
        <div className="guide-section-heading counter-heading">
          <div>
            <span>21 CHESSMASTERS</span>
            <h2>对位克制速查</h2>
          </div>
          <strong>{filtered.length} / 21</strong>
        </div>

        <div className="counter-controls">
          <label className="counter-search">
            <span className="sr-only">搜索棋手、阵容或克制英雄</span>
            <i aria-hidden="true">⌕</i>
            <input
              type="search"
              value={query}
              placeholder="搜棋手、阵容、英雄或装备"
              onChange={(event) => setQuery(event.target.value)}
            />
            {query ? (
              <button
                type="button"
                aria-label="清除搜索"
                onClick={() => setQuery("")}
              >
                ×
              </button>
            ) : null}
          </label>
          <div className="counter-groups" aria-label="棋手分组筛选">
            <button
              className={group === 0 ? "is-active" : ""}
              type="button"
              onClick={() => setGroup(0)}
            >
              全部
            </button>
            {counterGroups.map((name, index) => (
              <button
                className={group === index + 1 ? "is-active" : ""}
                key={name}
                type="button"
                title={name}
                onClick={() => setGroup(index + 1)}
              >
                第 {index + 1} 组
              </button>
            ))}
          </div>
        </div>

        {filtered.length ? (
          <div className="counter-workspace">
            <div className="counter-grid">
              {filtered.map((master) => (
                <button
                  className={`counter-card ${master.id === activeMaster?.id ? "is-active" : ""}`}
                  key={master.id}
                  type="button"
                  onClick={() => openMaster(master.id)}
                >
                  <span className="counter-group-index">
                    {String(master.group).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{master.name}</h3>
                    <p>{master.summary}</p>
                  </div>
                  <span className="counter-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
            </div>

            {!isMobile ? (
              <aside className="counter-detail-column">
                <CounterDetail master={activeMaster} />
              </aside>
            ) : null}
          </div>
        ) : (
          <div className="counter-empty">
            没有找到匹配的棋手，试试搜索“海月”“艾琳”或“李信”。
          </div>
        )}
      </section>

      {isMobile ? (
        <dialog className="counter-detail-dialog" ref={dialogRef}>
          <div className="counter-detail-shell">
            <div className="counter-detail-bar">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
              >
                <span aria-hidden="true">←</span>
                返回克制列表
              </button>
              <span>{activeMaster?.name}</span>
              <button
                type="button"
                aria-label="关闭"
                onClick={() => dialogRef.current?.close()}
              >
                ×
              </button>
            </div>
            <CounterDetail master={activeMaster} />
          </div>
        </dialog>
      ) : null}
    </div>
  );
}

export function GuidePage({ mode }: { mode: GuideMode }) {
  const [strategyTab, setStrategyTab] = useState<StrategyTab>("overview");
  const copy = guideModeCopy[mode];
  useGuideSeo(mode);

  return (
    <>
      <GuideTopbar mode={mode} />
      <main className="guide-shell" id="top">
        <section className="guide-hero">
          <div>
            <span className="eyebrow">{copy.eyebrow}</span>
            <h1>{copy.title}</h1>
            <p>{copy.lead}</p>
          </div>
          <div className="guide-hero-stats">
            {copy.stats.map(([value, label]) => (
              <span key={label}>
                <strong>{value}</strong> {label}
              </span>
            ))}
          </div>
        </section>

        <nav className="guide-mode-tabs" aria-label="手册页面">
          <Link
            className={mode === "strategy" ? "is-active" : ""}
            to="/strategy"
            aria-current={mode === "strategy" ? "page" : undefined}
          >
            <span>01</span>
            焚决上分打法
          </Link>
          <Link
            className={mode === "counter" ? "is-active" : ""}
            to="/counter"
            aria-current={mode === "counter" ? "page" : undefined}
          >
            <span>02</span>
            棋手克制
          </Link>
        </nav>

        {mode === "strategy" ? (
          <>
            <div className="guide-phase-tabs" role="tablist" aria-label="焚决阶段">
              {strategyTabs.map((tab) => (
                <button
                  className={strategyTab === tab.id ? "is-active" : ""}
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={strategyTab === tab.id}
                  onClick={() => setStrategyTab(tab.id)}
                >
                  <strong>{tab.label}</strong>
                  <span>{tab.caption}</span>
                </button>
              ))}
            </div>
            <p className="guide-phase-note">
              焚决节奏按 1–5 / 6–11 / 12+ 回合划分，这里展示的是可以直接执行的打法节奏。
            </p>
            <StrategyContent tab={strategyTab} />
          </>
        ) : (
          <CounterLibrary />
        )}

        <footer className="guide-footer">
          <p>
            内容整合自《嫦小娥·焚决上分打法》与《王者万象棋 21 棋手阵容克制全攻略》，原作者：牧遥。
          </p>
          <Link to={mode === "strategy" ? "/counter" : "/strategy"}>
            {mode === "strategy" ? "查看棋手克制" : "查看焚决打法"} →
          </Link>
        </footer>
      </main>
    </>
  );
}
