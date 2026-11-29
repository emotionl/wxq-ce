import type { RefObject } from "react";

type RulesDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
  onStartChoosing: () => void;
};

export function RulesDialog({
  dialogRef,
  onClose,
  onStartChoosing,
}: RulesDialogProps) {
  return (
    <dialog
      className="rules-dialog"
      id="rulesDialog"
      ref={dialogRef}
      aria-labelledby="rulesTitle"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const clickedOutside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (clickedOutside) onClose();
      }}
    >
      <div className="rules-top">
        <span className="eyebrow">THE THREE RULES</span>
        <button
          className="icon-button"
          id="closeRules"
          type="button"
          aria-label="关闭"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <h2 id="rulesTitle">嫦小娥的三条铁律</h2>
      <ol className="rules-list">
        <li>
          <span>01</span>
          <div>
            <strong>小菟从第一回合就丢</strong>
            <p>每用一次，下一次加得更多。留着不用，等于永久少一截等级。</p>
          </div>
        </li>
        <li>
          <span>02</span>
          <div>
            <strong>送福等四个人再交</strong>
            <p>它随机强化 4 人。4 人阵全员吃满，人越多越容易稀释。</p>
          </div>
        </li>
        <li>
          <span>03</span>
          <div>
            <strong>主 C 比羁绊更值钱</strong>
            <p>先确定谁吃等级、谁拿关键装，再决定补什么阵营与功能牌。</p>
          </div>
        </li>
      </ol>
      <button
        className="primary-button dialog-action"
        id="startChoosing"
        type="button"
        onClick={onStartChoosing}
      >
        开始选路线
      </button>
    </dialog>
  );
}
