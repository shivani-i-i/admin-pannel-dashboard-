import { memo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#0891b2", "#2563eb", "#0f766e", "#f59e0b"];

const PieChartCard = memo(function PieChartCard({ data }) {
  const dominantSource = [...data].sort((a, b) => b.value - a.value)[0];

  return (
    <section className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-5 h-[360px]">
      <div className="mb-4 flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">Traffic Source Distribution</h2>
        <span className="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
          Leading: {dominantSource?.name}
        </span>
      </div>
      <div className="mb-2 flex flex-wrap gap-2">
        {data.map((item, index) => (
          <span
            key={item.name}
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-900 px-2 py-1 text-[11px] text-slate-600 dark:text-slate-300"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
            {item.name}
          </span>
        ))}
      </div>
      <ResponsiveContainer width="100%" height="92%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            dataKey="value"
            paddingAngle={3}
            label={({ name, value }) => `${name}: ${value}%`}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value}%`, "Users"]} />
        </PieChart>
      </ResponsiveContainer>
    </section>
  );
});

export default PieChartCard;
