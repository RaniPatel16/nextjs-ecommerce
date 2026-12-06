import { getRevenueStats } from "@/lib/services/stats.service";

export async function RevenueCards() {
  const revenue = await getRevenueStats();

  const cards = [
    { label: "Today's Revenue", value: revenue.today },
    { label: "Yesterday's Revenue", value: revenue.yesterday },
    { label: "This Week's Revenue", value: revenue.thisWeek },
    { label: "Last Week's Revenue", value: revenue.lastWeek },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {card.label}
          </p>
          <p
            className={`mt-2 text-2xl font-bold ${
              card.value < 0 ? "text-red-600" : "text-emerald-700"
            }`}
          >
            ${card.value.toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  );
}
