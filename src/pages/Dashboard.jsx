import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState
} from "react";
import { DollarSign, PackageCheck, TrendingUp, Users } from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import KpiCard from "../components/KpiCard";
import Filters from "../components/Filters";
import DataTable from "../components/DataTable";
import InlineHelpTip from "../components/InlineHelpTip";
import {
  customers,
  monthlyRevenue,
  notifications,
  recentActivities,
  salesByCategory,
  userDistribution
} from "../data/dashboardData";

const LineChartCard = lazy(() => import("../components/LineChartCard"));
const BarChartCard = lazy(() => import("../components/BarChartCard"));
const PieChartCard = lazy(() => import("../components/PieChartCard"));

const initialFilters = {
  startDate: "",
  endDate: "",
  category: "All",
  minRevenue: "",
  maxRevenue: "",
  status: "All"
};

function getInitialQueryState() {
  const params = new URLSearchParams(window.location.search);

  return {
    activeSection: params.get("section") || "Dashboard",
    searchTerm: params.get("search") || "",
    filters: {
      startDate: params.get("start") || "",
      endDate: params.get("end") || "",
      category: params.get("category") || "All",
      minRevenue: params.get("minRevenue") || "",
      maxRevenue: params.get("maxRevenue") || "",
      status: params.get("status") || "All"
    },
    sortConfig: {
      key: params.get("sortKey") || "date",
      direction: params.get("sortDir") === "asc" ? "asc" : "desc"
    },
    page: Math.max(1, Number(params.get("page") || 1))
  };
}

function ChartSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 h-[360px] animate-pulse">
      <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800 mb-6" />
      <div className="h-[270px] rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

const Dashboard = memo(function Dashboard() {
  const initialQueryState = useMemo(() => getInitialQueryState(), []);

  const [activeSection, setActiveSection] = useState(initialQueryState.activeSection);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("dashboard-theme") === "dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationItems, setNotificationItems] = useState(notifications);
  const [searchTerm, setSearchTerm] = useState(initialQueryState.searchTerm);
  const [filters, setFilters] = useState(initialQueryState.filters);
  const [sortConfig, setSortConfig] = useState(initialQueryState.sortConfig);
  const [currentPage, setCurrentPage] = useState(initialQueryState.page);
  const [pageSize, setPageSize] = useState(5);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const deferredSearchTerm = useDeferredValue(searchTerm);

  useEffect(() => {
    try {
      if (!Array.isArray(customers)) {
        throw new Error("Customer dataset is invalid.");
      }
      const timer = setTimeout(() => setIsLoading(false), 900);
      return () => clearTimeout(timer);
    } catch (err) {
      setError(err.message || "Failed to load dashboard data.");
      setIsLoading(false);
      return undefined;
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", darkMode);
    localStorage.setItem("dashboard-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === "Escape") {
        setShowNotifications(false);
        setSidebarOpen(false);
      }

      const targetTag = event.target?.tagName;
      const isTypingField = targetTag === "INPUT" || targetTag === "TEXTAREA" || targetTag === "SELECT";

      if (!isTypingField && event.key === "/") {
        event.preventDefault();
        document.getElementById("dashboard-search")?.focus();
      }

      if (!isTypingField && event.key.toLowerCase() === "n") {
        event.preventDefault();
        setShowNotifications((prev) => !prev);
      }
    };

    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters, pageSize]);

  const categories = useMemo(() => [...new Set(customers.map((item) => item.category))], []);
  const statuses = useMemo(() => [...new Set(customers.map((item) => item.status))], []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSort = useCallback((key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc"
    }));
  }, []);

  const handleExportCsv = useCallback((rows) => {
    const header = ["name", "orderId", "revenue", "status", "date", "category"];
    const csvRows = rows.map((row) =>
      [row.name, row.orderId, row.revenue, row.status, row.date, row.category]
        .map((item) => `"${String(item).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [header.join(","), ...csvRows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "dashboard-orders.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }, []);

  const filteredRows = useMemo(() => {
    const search = deferredSearchTerm.trim().toLowerCase();

    return customers.filter((row) => {
      const matchSearch =
        !search ||
        row.name.toLowerCase().includes(search) ||
        row.orderId.toLowerCase().includes(search) ||
        row.category.toLowerCase().includes(search);

      const matchCategory = filters.category === "All" || row.category === filters.category;
      const matchStatus = filters.status === "All" || row.status === filters.status;
      const matchRevenue = !filters.minRevenue || row.revenue >= Number(filters.minRevenue);
      const matchMaxRevenue = !filters.maxRevenue || row.revenue <= Number(filters.maxRevenue);
      const matchStartDate = !filters.startDate || row.date >= filters.startDate;
      const matchEndDate = !filters.endDate || row.date <= filters.endDate;

      return (
        matchSearch &&
        matchCategory &&
        matchStatus &&
        matchRevenue &&
        matchMaxRevenue &&
        matchStartDate &&
        matchEndDate
      );
    });
  }, [deferredSearchTerm, filters]);

  const sortedRows = useMemo(() => {
    const rows = [...filteredRows];

    rows.sort((a, b) => {
      const { key, direction } = sortConfig;
      const multiplier = direction === "asc" ? 1 : -1;
      const aValue = a[key];
      const bValue = b[key];

      if (typeof aValue === "number" && typeof bValue === "number") {
        return (aValue - bValue) * multiplier;
      }

      return String(aValue).localeCompare(String(bValue)) * multiplier;
    });

    return rows;
  }, [filteredRows, sortConfig]);

  const kpis = useMemo(() => {
    const totalRevenue = filteredRows.reduce((sum, row) => sum + row.revenue, 0);
    const totalUsers = new Set(filteredRows.map((row) => row.name)).size;
    const orders = filteredRows.length;
    const previousRevenue = 125000;
    const growth = previousRevenue === 0 ? 0 : Math.round(((totalRevenue - previousRevenue) / previousRevenue) * 100);

    return [
      { title: "Total Revenue", value: totalRevenue, growth, icon: DollarSign, prefix: "Rs " },
      { title: "Total Users", value: totalUsers, growth: totalUsers >= 10 ? 8 : -3, icon: Users },
      { title: "Orders", value: orders, growth: orders >= 8 ? 5 : -2, icon: PackageCheck },
      { title: "Growth", value: Math.abs(growth), growth, icon: TrendingUp, suffix: "%" }
    ];
  }, [filteredRows]);

  const totalPages = useMemo(() => Math.ceil(sortedRows.length / pageSize), [sortedRows.length, pageSize]);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, currentPage, pageSize]);

  const appliedFilterSummary = useMemo(() => {
    const summary = [];

    if (searchTerm.trim()) summary.push(`Search: ${searchTerm.trim()}`);
    if (filters.startDate) summary.push(`From: ${filters.startDate}`);
    if (filters.endDate) summary.push(`To: ${filters.endDate}`);
    if (filters.category !== "All") summary.push(`Category: ${filters.category}`);
    if (filters.status !== "All") summary.push(`Status: ${filters.status}`);
    if (filters.minRevenue) summary.push(`Min Rs ${Number(filters.minRevenue).toLocaleString("en-IN")}`);
    if (filters.maxRevenue) summary.push(`Max Rs ${Number(filters.maxRevenue).toLocaleString("en-IN")}`);

    return summary;
  }, [searchTerm, filters]);

  const handlePageChange = useCallback(
    (nextPage) => {
      if (nextPage < 1 || nextPage > totalPages) {
        return;
      }
      setCurrentPage(nextPage);
    },
    [totalPages]
  );

  useEffect(() => {
    const params = new URLSearchParams();

    if (activeSection !== "Dashboard") params.set("section", activeSection);
    if (searchTerm) params.set("search", searchTerm);
    if (filters.startDate) params.set("start", filters.startDate);
    if (filters.endDate) params.set("end", filters.endDate);
    if (filters.category !== "All") params.set("category", filters.category);
    if (filters.minRevenue) params.set("minRevenue", filters.minRevenue);
    if (filters.maxRevenue) params.set("maxRevenue", filters.maxRevenue);
    if (filters.status !== "All") params.set("status", filters.status);
    if (sortConfig.key !== "date") params.set("sortKey", sortConfig.key);
    if (sortConfig.direction !== "desc") params.set("sortDir", sortConfig.direction);
    if (currentPage > 1) params.set("page", String(currentPage));

    const nextQuery = params.toString();
    const nextUrl = nextQuery ? `?${nextQuery}` : window.location.pathname;
    window.history.replaceState({}, "", nextUrl);
  }, [activeSection, searchTerm, filters, sortConfig, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  if (error) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-100 dark:bg-slate-950 px-4">
        <div className="max-w-md rounded-2xl border border-rose-300 bg-rose-50 text-rose-800 p-6">
          <h1 className="font-display text-xl mb-2">Unable to load dashboard</h1>
          <p className="text-sm">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-app text-slate-900 dark:text-slate-100">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <div className="lg:pl-72">
        <Navbar
          activeSection={activeSection}
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          darkMode={darkMode}
          onToggleSidebar={() => setSidebarOpen(true)}
          notifications={notificationItems}
          showNotifications={showNotifications}
          onToggleNotifications={() => setShowNotifications((prev) => !prev)}
          onCloseNotifications={() => setShowNotifications(false)}
          onMarkAllNotificationsRead={() =>
            setNotificationItems((prev) => prev.map((item) => ({ ...item, unread: false })))
          }
        />

        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          <section className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                KPI Summary
                <InlineHelpTip text="Snapshot of critical business metrics based on active search and filters." />
              </h2>
              <p className="text-xs text-slate-500 mt-1">Live values update as you refine the dashboard state.</p>
            </div>
          </section>

          {isLoading ? (
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-pulse">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-36 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950"
                />
              ))}
            </section>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" aria-label="KPI summary">
              {kpis.map((kpi) => (
                <KpiCard key={kpi.title} {...kpi} />
              ))}
            </section>
          )}

          <Filters
            filters={filters}
            categories={categories}
            statuses={statuses}
            onChange={handleFilterChange}
            helpText="Narrow the dataset by date, category, status, and revenue range."
            onReset={() => {
              setFilters(initialFilters);
              setSearchTerm("");
            }}
          />

          <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Applied</span>
              {appliedFilterSummary.length > 0 ? (
                appliedFilterSummary.map((item) => (
                  <span
                    key={item}
                    className="inline-flex rounded-full bg-slate-100 dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500">No active filters</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500" htmlFor="page-size-select">
                Rows per page
              </label>
              <select
                id="page-size-select"
                value={pageSize}
                onChange={(event) => setPageSize(Number(event.target.value))}
                className="rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 text-xs"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>
            </div>
          </section>

          <section className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              Analytics Charts
              <InlineHelpTip text="Visual trends for revenue, category performance, and traffic source mix." />
            </h2>
          </section>

          <section className="grid grid-cols-1 xl:grid-cols-12 gap-4" aria-label="Analytics charts">
            <div className="xl:col-span-6">
              <Suspense fallback={<ChartSkeleton />}>
                <LineChartCard data={monthlyRevenue} />
              </Suspense>
            </div>
            <div className="xl:col-span-3">
              <Suspense fallback={<ChartSkeleton />}>
                <BarChartCard data={salesByCategory} />
              </Suspense>
            </div>
            <div className="xl:col-span-3">
              <Suspense fallback={<ChartSkeleton />}>
                <PieChartCard data={userDistribution} />
              </Suspense>
            </div>
          </section>

          <section className="grid grid-cols-1 2xl:grid-cols-12 gap-4">
            <div className="2xl:col-span-9">
              <DataTable
                rows={paginatedRows}
                sortConfig={sortConfig}
                onSort={handleSort}
                onExport={() => handleExportCsv(sortedRows)}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalRows={sortedRows.length}
                helpText="Sortable and paginated order records with CSV export for reporting."
                pageSize={pageSize}
              />
            </div>

            <aside className="2xl:col-span-3 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm p-5">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                Recent Activity
                <InlineHelpTip text="Latest operational updates to support quick executive review." />
              </h2>
              <ul className="mt-4 space-y-3">
                {recentActivities.map((item) => (
                  <li key={item.id} className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-3">
                    <p className="text-sm text-slate-800 dark:text-slate-100">{item.text}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.time}</p>
                  </li>
                ))}
              </ul>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
});

export default Dashboard;
