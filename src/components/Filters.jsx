import { memo } from "react";
import { Filter, RotateCcw } from "lucide-react";
import InlineHelpTip from "./InlineHelpTip";

const Filters = memo(function Filters({ filters, categories, statuses, onChange, onReset, helpText }) {
  return (
    <section className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <Filter size={16} />
          <h2 className="font-semibold">Filters</h2>
          <InlineHelpTip text={helpText} />
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-3">
        <label className="space-y-1">
          <span className="text-xs text-slate-500">From Date</span>
          <input
            type="date"
            value={filters.startDate}
            onChange={(event) => onChange("startDate", event.target.value)}
            className="w-full rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs text-slate-500">To Date</span>
          <input
            type="date"
            value={filters.endDate}
            onChange={(event) => onChange("endDate", event.target.value)}
            className="w-full rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs text-slate-500">Category</span>
          <select
            value={filters.category}
            onChange={(event) => onChange("category", event.target.value)}
            className="w-full rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          >
            <option value="All">All</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs text-slate-500">Min Revenue</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="0"
            value={filters.minRevenue}
            onChange={(event) => onChange("minRevenue", event.target.value)}
            className="w-full rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs text-slate-500">Max Revenue</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="No limit"
            value={filters.maxRevenue}
            onChange={(event) => onChange("maxRevenue", event.target.value)}
            className="w-full rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs text-slate-500">Status</span>
          <select
            value={filters.status}
            onChange={(event) => onChange("status", event.target.value)}
            className="w-full rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          >
            <option value="All">All</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
});

export default Filters;
