import { useEffect } from "react";
import { phaseMeta, type Lineup, type PhaseKey } from "../data/lineups";

const phaseLabels: Record<PhaseKey, string> = {
  early: "前期",
  mid: "中期",
  late: "后期",
};

const absoluteUrl = (path: string) =>
  new URL(path, window.location.origin).href;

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

const setCanonical = (href: string) => {
  let element =
    document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
};

export function usePhaseSeo(phase: PhaseKey, lineup: Lineup | null) {
  useEffect(() => {
    const meta = phaseMeta[phase];
    const phaseLabel = phaseLabels[phase];
    const routeLabel = lineup
      ? `${lineup.phase.early.heroes[0]}开局，${lineup.phase.mid.heroes[0]}主C，${lineup.name}终局。`
      : "";
    const title = lineup
      ? `${phaseLabel} · ${lineup.name}｜嫦小娥阵容罗盘`
      : `${phaseLabel}嫦小娥阵容｜王者万象棋路线攻略`;
    const description = `王者万象棋嫦小娥${phaseLabel}攻略：${meta.lead}${routeLabel}`;
    const canonical = absoluteUrl(`/phase/${phase}`);
    const image = absoluteUrl("/og-image.png");

    document.title = title;
    document.documentElement.lang = "zh-CN";
    setMeta("name", "description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", image);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:locale", "zh_CN");
    setCanonical(canonical);
  }, [phase, lineup]);
}
