"use client";

import { Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { ScoreBadge } from "@/components/score-badge";
import { WeightsEditor } from "@/components/weights-editor";
import { calculateMetrics, getSignal } from "@/lib/calculations";
import { useInvestScoreStorage } from "@/lib/storage";
import { cn, formatMoney, formatPercent } from "@/lib/utils";

export function CompareClient() {
  const { objects, weights, setWeights, removeObject, hydrated } = useInvestScoreStorage();
  const rows = objects.map((object) => ({ object, metrics: calculateMetrics(object, weights) }));
  const bestYield = Math.max(...rows.map((row) => row.metrics.cashOnCashYield), Number.NEGATIVE_INFINITY);
  const bestScore = Math.max(...rows.map((row) => row.metrics.balanceScore), Number.NEGATIVE_INFINITY);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Сравнение</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Портфель объектов</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Сравнивайте сохранённые варианты по доходности, риску, ликвидности и итоговому score.
          </p>
        </div>
        <ButtonLink href="/calculator" className="w-full sm:w-fit">
          Добавить объект
        </ButtonLink>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="overflow-hidden">
          {!hydrated ? (
            <div className="p-6 text-muted">Загружаем локальные данные...</div>
          ) : rows.length === 0 ? (
            <div className="p-8">
              <h2 className="text-xl font-bold text-ink">Объектов пока нет</h2>
              <p className="mt-2 text-muted">Сохраните первый объект в калькуляторе, и он появится в таблице.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                <thead className="bg-paper text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3">Объект</th>
                    <th className="px-4 py-3">CoC yield</th>
                    <th className="px-4 py-3">Cash flow</th>
                    <th className="px-4 py-3">Рост + доход</th>
                    <th className="px-4 py-3">Риск</th>
                    <th className="px-4 py-3">Ликвидность</th>
                    <th className="px-4 py-3">Score</th>
                    <th className="px-4 py-3">Вложено</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ object, metrics }) => (
                    <tr key={object.id} className="border-t border-line">
                      <td className="px-4 py-4 font-semibold text-ink">
                        {object.name}
                        <div className="mt-1 text-xs font-normal text-muted">{formatMoney(object.purchasePrice)}</div>
                      </td>
                      <td className={cellTone(getSignal(metrics.cashOnCashYield, 8, 3), metrics.cashOnCashYield === bestYield)}>
                        {formatPercent(metrics.cashOnCashYield)}
                      </td>
                      <td className={cellTone(getSignal(metrics.annualCashFlow, 0, -300000))}>{formatMoney(metrics.annualCashFlow)}</td>
                      <td className={cellTone(getSignal(metrics.totalYieldWithAppreciation, 14, 7))}>
                        {formatPercent(metrics.totalYieldWithAppreciation)}
                      </td>
                      <td className={cellTone(getSignal(metrics.riskScore, 35, 60, true))}>{metrics.riskScore.toFixed(0)}</td>
                      <td className={cellTone(getSignal(object.liquidity, 8, 5))}>{object.liquidity}/10</td>
                      <td className={cn("px-4 py-4", metrics.balanceScore === bestScore && "bg-emerald-50")}>
                        <ScoreBadge value={metrics.balanceScore} />
                      </td>
                      <td className="px-4 py-4 text-ink">{formatMoney(metrics.investedCapital)}</td>
                      <td className="px-4 py-4 text-right">
                        <button
                          className="inline-grid size-9 place-items-center rounded-md text-muted hover:bg-red-50 hover:text-danger"
                          onClick={() => removeObject(object.id)}
                          aria-label={`Удалить ${object.name}`}
                        >
                          <Trash2 size={18} aria-hidden />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card className="h-fit p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink">Веса сравнения</h2>
          <div className="mt-4">
            <WeightsEditor weights={weights} onChange={setWeights} />
          </div>
        </Card>
      </div>
    </main>
  );
}

function cellTone(tone: "green" | "yellow" | "red", isBest = false) {
  return cn(
    "px-4 py-4 font-semibold",
    tone === "green" && "bg-emerald-50 text-emerald-800",
    tone === "yellow" && "bg-amber-50 text-amber-800",
    tone === "red" && "bg-red-50 text-red-800",
    isBest && "outline outline-2 outline-accent outline-offset-[-2px]"
  );
}
