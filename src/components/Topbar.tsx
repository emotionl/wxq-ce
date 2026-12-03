import { Link } from "@tanstack/react-router";

type TopbarProps = {
  onOpenRules: () => void;
};

export function Topbar({ onOpenRules }: TopbarProps) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="返回顶部">
        <span className="brand-mark" aria-hidden="true">
          <img src="/icon.svg" alt="" />
        </span>
        <span className="brand-copy">
          <strong>万象棋 · 月兔罗盘</strong>
          <small>嫦小娥分阶段阵容指南</small>
        </span>
      </a>

      <div className="topbar-actions">
        <span className="version-chip">
          <i aria-hidden="true" /> 11 月版本
        </span>
        <Link className="ghost-button guide-link" to="/guide">
          <span className="guide-link-long">焚决手册</span>
          <span className="guide-link-short">手册</span>
        </Link>
        <button
          className="ghost-button"
          id="openRules"
          type="button"
          onClick={onOpenRules}
        >
          <span className="rules-label-long">先看三条铁律</span>
          <span className="rules-label-short">铁律</span>
        </button>
      </div>
    </header>
  );
}
