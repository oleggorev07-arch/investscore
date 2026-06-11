import { ArrowRight, CheckCircle2, LineChart, ShieldCheck, WalletCards } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: LineChart,
    title: "Доходность без иллюзий",
    text: "Учитывайте простой, расходы, налог, ипотеку и стартовые вложения в одной модели."
  },
  {
    icon: ShieldCheck,
    title: "Риск виден сразу",
    text: "Ликвидность, локация, риск арендатора и капитальных расходов превращаются в понятный risk-score."
  },
  {
    icon: WalletCards,
    title: "Сравнение вариантов",
    text: "Сохраняйте объекты локально в браузере и сравнивайте их по ключевым метрикам."
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid min-h-[calc(100vh-180px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">InvestScore MVP</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-ink sm:text-6xl">
              Быстрая оценка инвестиционной недвижимости
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              InvestScore помогает увидеть реальный cash flow, доходность на вложенный капитал, риск и итоговый баланс объекта до покупки.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/calculator">
                Оценить объект
                <ArrowRight size={18} aria-hidden />
              </ButtonLink>
              <ButtonLink href="/compare" variant="secondary">
                Сравнить объекты
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="grid gap-4">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="text-sm text-muted">Итоговый score</p>
                  <p className="mt-1 text-3xl font-bold text-ink">78/100</p>
                </div>
                <span className="rounded-md bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">сильный</span>
              </div>
              {["Cash-on-cash yield: 9.4%", "Годовой cash flow: 412 000 ₽", "Risk-score: 34", "Окупаемость: 8.9 лет"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md bg-paper p-3">
                  <CheckCircle2 className="text-accent" size={18} aria-hidden />
                  <span className="text-sm font-medium text-ink">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-ink">Что получает инвестор</h2>
          <p className="mt-3 text-muted">Спокойный финансовый интерфейс для первичной проверки объекта и отбора лучших вариантов.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="p-6">
              <benefit.icon className="text-accent" size={28} aria-hidden />
              <h3 className="mt-5 text-xl font-bold text-ink">{benefit.title}</h3>
              <p className="mt-3 leading-7 text-muted">{benefit.text}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
