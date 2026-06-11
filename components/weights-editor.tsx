"use client";

import type { ScoreWeights } from "@/lib/types";

const labels: Record<keyof ScoreWeights, string> = {
  yield: "Доходность",
  cashFlow: "Cash flow",
  liquidity: "Ликвидность",
  risk: "Риск",
  appreciation: "Потенциал роста цены"
};

export function WeightsEditor({
  weights,
  onChange
}: {
  weights: ScoreWeights;
  onChange: (weights: ScoreWeights) => void;
}) {
  return (
    <div className="grid gap-4">
      {(Object.keys(labels) as Array<keyof ScoreWeights>).map((key) => (
        <label key={key} className="grid gap-2">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-ink">{labels[key]}</span>
            <span className="text-sm font-bold text-accent">{weights[key]}%</span>
          </div>
          <input
            className="accent-accent"
            type="range"
            min={0}
            max={60}
            step={1}
            value={weights[key]}
            onChange={(event) => onChange({ ...weights, [key]: Number(event.target.value) })}
          />
        </label>
      ))}
      <p className="text-sm text-muted">
        Веса нормализуются автоматически, поэтому сумма может отличаться от 100%.
      </p>
    </div>
  );
}
