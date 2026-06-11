"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { ObjectForm } from "@/components/object-form";
import { MetricCard } from "@/components/metric-card";
import { ScoreBadge } from "@/components/score-badge";
import { WeightsEditor } from "@/components/weights-editor";
import { calculateMetrics, defaultObject, getSignal } from "@/lib/calculations";
import { useInvestScoreStorage } from "@/lib/storage";
import { formatMoney, formatPercent } from "@/lib/utils";
import type { InvestmentObject } from "@/lib/types";

export function CalculatorClient() {
  const { weights, setWeights, upsertObject, hydrated } = useInvestScoreStorage();
  const [object, setObject] = useState<InvestmentObject>({
    ...defaultObject,
    id: "",
    createdAt: ""
  });
  const metrics = useMemo(() => calculateMetrics(object, weights), [object, weights]);
  const [saved, setSaved] = useState(false);

  function saveObject() {
    upsertObject(object);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:px-8">
      <section className="grid gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Калькулятор объекта</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Оцените доходность, риски и итоговый баланс</h1>
        </div>
        <Card className="p-5 sm:p-6">
          <ObjectForm value={object} onChange={setObject} onSave={saveObject} />
          {saved ? <p className="mt-4 text-sm font-medium text-accent">Объект сохранён для сравнения.</p> : null}
          {!hydrated ? <p className="mt-4 text-sm text-muted">Загружаем локальные данные...</p> : null}
        </Card>
      </section>

      <aside className="grid h-fit gap-6 lg:sticky lg:top-24">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted">Итоговый score</p>
              <h2 className="mt-1 text-2xl font-bold text-ink">Баланс доход / риск</h2>
            </div>
            <ScoreBadge value={metrics.balanceScore} />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <MetricCard label="CoC yield" value={formatPercent(metrics.cashOnCashYield)} tone={getSignal(metrics.cashOnCashYield, 8, 3)} />
            <MetricCard label="Cash flow / год" value={formatMoney(metrics.annualCashFlow)} tone={getSignal(metrics.annualCashFlow, 0, -300000)} />
            <MetricCard label="Рост + доход" value={formatPercent(metrics.totalYieldWithAppreciation)} tone={getSignal(metrics.totalYieldWithAppreciation, 14, 7)} />
            <MetricCard label="Риск-скор" value={metrics.riskScore.toFixed(0)} tone={getSignal(metrics.riskScore, 35, 60, true)} />
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink">Метрики</h2>
          <dl className="mt-4 grid gap-3 text-sm">
            <Row label="Годовая валовая аренда" value={formatMoney(metrics.grossAnnualRent)} />
            <Row label="Потери от простоя" value={formatMoney(metrics.vacancyLoss)} />
            <Row label="Чистый арендный доход" value={formatMoney(metrics.netRentalIncome)} />
            <Row label="Годовые ипотечные платежи" value={formatMoney(metrics.annualMortgagePayments)} />
            <Row label="Общий вложенный капитал" value={formatMoney(metrics.investedCapital)} />
            <Row label="Срок окупаемости" value={metrics.paybackYears ? `${metrics.paybackYears.toFixed(1)} лет` : "не окупается"} />
          </dl>
        </Card>

        <Card className="p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink">Веса score</h2>
          <div className="mt-4">
            <WeightsEditor weights={weights} onChange={setWeights} />
          </div>
        </Card>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-semibold text-ink">{value}</dd>
    </div>
  );
}
