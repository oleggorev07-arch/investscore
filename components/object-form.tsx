"use client";

import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import type { InvestmentObject } from "@/lib/types";

type NumericObjectKey = {
  [Key in keyof InvestmentObject]: InvestmentObject[Key] extends number ? Key : never;
}[keyof InvestmentObject];

const fields: Array<{
  key: NumericObjectKey;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
}> = [
  { key: "purchasePrice", label: "Цена покупки", min: 0, step: 100000 },
  { key: "downPayment", label: "Первоначальный взнос", min: 0, step: 50000 },
  { key: "mortgageAmount", label: "Сумма ипотеки", min: 0, step: 50000 },
  { key: "mortgageRate", label: "Ставка ипотеки, %", min: 0, step: 0.1 },
  { key: "mortgageTermYears", label: "Срок ипотеки, лет", min: 0, step: 1 },
  { key: "monthlyMortgagePayment", label: "Ежемесячный платёж", min: 0, step: 1000 },
  { key: "expectedMonthlyRent", label: "Ожидаемая аренда в месяц", min: 0, step: 1000 },
  { key: "vacancyMonthsPerYear", label: "Простой, месяцев в год", min: 0, max: 12, step: 0.5 },
  { key: "monthlyOperatingExpenses", label: "Коммунальные и эксплуатационные расходы", min: 0, step: 1000 },
  { key: "taxPercent", label: "Налог, %", min: 0, step: 0.1 },
  { key: "startupCosts", label: "Ремонт / мебель / стартовые расходы", min: 0, step: 50000 },
  { key: "expectedAnnualAppreciation", label: "Рост цены объекта в год, %", min: -20, step: 0.5 },
  { key: "liquidity", label: "Ликвидность объекта", min: 1, max: 10, step: 1, hint: "1 - низкая, 10 - высокая" },
  { key: "locationQuality", label: "Качество локации", min: 1, max: 10, step: 1 },
  { key: "tenantRisk", label: "Риск арендатора", min: 1, max: 10, step: 1, hint: "1 - низкий риск, 10 - высокий" },
  { key: "capexRisk", label: "Риск капитальных расходов", min: 1, max: 10, step: 1 }
];

export function ObjectForm({
  value,
  onChange,
  onSave
}: {
  value: InvestmentObject;
  onChange: (value: InvestmentObject) => void;
  onSave: () => void;
}) {
  function updateNumber(key: NumericObjectKey, nextValue: string) {
    onChange({ ...value, [key]: Number(nextValue) });
  }

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <Field label="Название объекта">
        <Input value={value.name} onChange={(event) => onChange({ ...value, name: event.target.value })} />
      </Field>

      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <Field key={field.key} label={field.label} hint={field.hint}>
            <Input
              type="number"
              min={field.min}
              max={field.max}
              step={field.step}
              value={String(value[field.key])}
              onChange={(event) => updateNumber(field.key, event.target.value)}
            />
          </Field>
        ))}
      </div>

      <Button className="w-full sm:w-fit" type="submit">
        <Save size={18} aria-hidden />
        Сохранить объект
      </Button>
    </form>
  );
}
