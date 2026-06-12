import { memo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const LineChartCard = memo(function LineChartCard({ data }) {
  const first = data[0]?.revenue ?? 0;
  const last = data[data.length - 1]?.revenue ?? 0;
  const trend = first === 0 ? 0 : Math.round(((last - first) / first) * 100);
  const trendPositive = trend >= 0;

  return (
    <section className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-5 h-[360px]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Monthly Revenue Trend</h2>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
            <span>Revenue (INR)</span>
          </div>
        </div>
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
            trendPositive
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
              : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
          }`}
        >
          {trendPositive ? "+" : ""}
          {trend}% YoY proxy
        </span>
      </div>
      <ResponsiveContainer width="100%" height="92%">
        <LineChart data={data} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="4 4" stroke="#cbd5e1" opacity={0.35} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
          <Tooltip formatter={(value) => [`Rs ${Number(value).toLocaleString("en-IN")}`, "Revenue"]} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#0284c7"
            strokeWidth={3}
            dot={{ r: 3, fill: "#0284c7" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
});

export default LineChartCard;
