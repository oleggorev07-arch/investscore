import { cn } from "@/lib/utils";

export function ScoreBadge({ value }: { value: number }) {
  const tone = value >= 72 ? "green" : value >= 52 ? "yellow" : "red";

  return (
    <span
      className={cn(
        "inline-flex min-w-16 items-center justify-center rounded-md px-3 py-1 text-sm font-bold",
        tone === "green" && "bg-emerald-100 text-emerald-800",
        tone === "yellow" && "bg-amber-100 text-amber-800",
        tone === "red" && "bg-red-100 text-red-800"
      )}
    >
      {value.toFixed(0)}
    </span>
  );
}
