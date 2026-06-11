import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "MVP",
    price: "0 ₽",
    description: "Для первичной оценки и личного сравнения объектов.",
    features: ["Калькулятор объекта", "Локальное хранение", "Сравнение вариантов", "Настраиваемые веса score"],
    cta: "Начать"
  },
  {
    name: "Pro",
    price: "990 ₽",
    description: "Будущий тариф для инвесторов, которые ведут активный пайплайн.",
    features: ["Облачная синхронизация", "Экспорт отчётов", "Шаблоны сценариев", "История изменений"],
    cta: "Скоро"
  },
  {
    name: "Team",
    price: "по запросу",
    description: "Для команд брокеров, фондов и семейных офисов.",
    features: ["Командные пространства", "Роли и доступы", "Единая методология score", "Интеграции"],
    cta: "Обсудить"
  }
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Тарифы</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-5xl">Начните с бесплатного MVP</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          На первом этапе все данные хранятся локально в браузере. Pro-функции можно подключить после проверки спроса.
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <Card key={plan.name} className={index === 0 ? "border-accent p-6" : "p-6"}>
            <h2 className="text-2xl font-bold text-ink">{plan.name}</h2>
            <p className="mt-3 text-muted">{plan.description}</p>
            <p className="mt-6 text-4xl font-bold text-ink">{plan.price}</p>
            <ul className="mt-6 grid gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-ink">
                  <Check className="text-accent" size={18} aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
            <ButtonLink href="/calculator" className="mt-8 w-full" variant={index === 0 ? "primary" : "secondary"}>
              {plan.cta}
            </ButtonLink>
          </Card>
        ))}
      </div>
    </main>
  );
}
