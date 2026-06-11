import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  tone = "neutral"
}: {
  label: string;
  value: string;
  tone?: "neutral" | "green" | "yellow" | "red";
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-white p-4",
        tone === "neutral" && "border-line",
        tone === "green" && "border-emerald-200 bg-emerald-50",
        tone === "yellow" && "border-amber-200 bg-amber-50",
        tone === "red" && "border-red-200 bg-red-50"
      )}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-2 text-xl font-bold text-ink">{value}</p>
    </div>
  );
}
