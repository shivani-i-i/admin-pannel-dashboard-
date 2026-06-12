import { createElement, memo, useEffect, useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

const KpiCard = memo(function KpiCard({ title, value, growth, icon, prefix = "", suffix = "" }) {
  const [displayValue, setDisplayValue] = useState(0);
  const positive = growth >= 0;

  useEffect(() => {
    let frame;
    const duration = 900;
    const start = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      setDisplayValue(Math.floor(value * progress));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <article className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm hover:shadow-lg transition-all p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 font-display text-2xl text-slate-900 dark:text-white">
            {prefix}
            {displayValue.toLocaleString("en-IN")}
            {suffix}
          </p>
        </div>
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300">
          {createElement(icon, { size: 18, "aria-hidden": true })}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm">
        <span
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg ${
            positive
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
              : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
          }`}
        >
          {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {positive ? "+" : ""}
          {growth}%
        </span>
        <span className="text-slate-500">vs last month</span>
      </div>
    </article>
  );
});

export default KpiCard;
