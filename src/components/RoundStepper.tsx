type RoundStepperProps = {
  round: number;
  min?: number;
  max?: number;
  onChange: (round: number) => void;
};

export function RoundStepper({
  round,
  min = 1,
  max = 15,
  onChange,
}: RoundStepperProps) {
  return (
    <div className="round-stepper" role="group" aria-label="当前对局回合">
      <button
        type="button"
        aria-label="上一回合"
        disabled={round <= min}
        onClick={() => onChange(round - 1)}
      >
        −
      </button>
      <span>
        <small>第</small>
        <strong>{round}</strong>
        <small>回合</small>
      </span>
      <button
        type="button"
        aria-label="下一回合"
        disabled={round >= max}
        onClick={() => onChange(round + 1)}
      >
        +
      </button>
    </div>
  );
}
