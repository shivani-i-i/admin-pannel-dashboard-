import { memo } from "react";
import { ArrowDown, ArrowUp, Download } from "lucide-react";
import InlineHelpTip from "./InlineHelpTip";

const statusColors = {
  Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  Cancelled: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  Refunded: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
};

const columns = [
  { label: "#", key: "index" },
  { label: "Customer", key: "name" },
  { label: "Order ID", key: "orderId" },
  { label: "Revenue", key: "revenue" },
  { label: "Status", key: "status" },
  { label: "Date", key: "date" }
];

const DataTable = memo(function DataTable({
  rows,
  sortConfig,
  onSort,
  onExport,
  currentPage,
  totalPages,
  onPageChange,
  totalRows,
  helpText,
  pageSize
}) {
  return (
    <section className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Customer Orders</h2>
          <InlineHelpTip text={helpText} />
        </div>
        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition"
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="py-3 pr-4 text-xs uppercase tracking-wide text-slate-500 font-semibold"
                  aria-sort={
                    sortConfig.key === column.key
                      ? sortConfig.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  {column.key === "index" ? (
                    column.label
                  ) : (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1"
                      onClick={() => onSort(column.key)}
                    >
                      {column.label}
                      {sortConfig.key === column.key ? (
                        sortConfig.direction === "asc" ? (
                          <ArrowUp size={14} />
                        ) : (
                          <ArrowDown size={14} />
                        )
                      ) : null}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, index) => (
                <tr key={row.orderId} className="border-b border-slate-100 dark:border-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-900/50">
                  <td className="py-3 pr-4 text-xs text-slate-500">{(currentPage - 1) * pageSize + index + 1}</td>
                  <td className="py-3 pr-4 text-sm font-medium text-slate-900 dark:text-slate-100">{row.name}</td>
                  <td className="py-3 pr-4 text-sm text-slate-600 dark:text-slate-300">{row.orderId}</td>
                  <td className="py-3 pr-4 text-sm text-slate-700 dark:text-slate-200">Rs {row.revenue.toLocaleString("en-IN")}</td>
                  <td className="py-3 pr-4 text-sm">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[row.status]}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-sm text-slate-600 dark:text-slate-300">{row.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-slate-500">
                  No results found. Try adjusting your filters or search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-500">Showing page {totalPages === 0 ? 0 : currentPage} of {totalPages} ({totalRows} records)</p>
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
});

export default DataTable;
