import { Bell, Menu, MoonStar, Search, SunMedium } from "lucide-react";
import { memo, useEffect, useRef } from "react";

const Navbar = memo(function Navbar({
  activeSection,
  searchTerm,
  onSearch,
  onToggleTheme,
  darkMode,
  onToggleSidebar,
  notifications,
  showNotifications,
  onToggleNotifications,
  onCloseNotifications,
  onMarkAllNotificationsRead
}) {
  const notificationRef = useRef(null);
  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!showNotifications) {
        return;
      }

      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        onCloseNotifications();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [showNotifications, onCloseNotifications]);

  const unreadNotifications = notifications.filter((item) => item.unread);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl">
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
          onClick={onToggleSidebar}
          aria-label="Open sidebar"
        >
          <Menu size={18} />
        </button>

        <div className="hidden sm:block">
          <h1 className="font-display text-lg text-slate-900 dark:text-white">{activeSection}</h1>
          <p className="text-xs text-slate-500">Interactive analytics command center</p>
        </div>

        <label className="relative flex-1 max-w-xl" htmlFor="dashboard-search">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="dashboard-search"
            type="search"
            placeholder="Search customers, order IDs, or category"
            value={searchTerm}
            onChange={(event) => onSearch(event.target.value)}
            className="w-full rounded-xl border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </label>

        <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-500">
          <span className="rounded-md border border-slate-300 dark:border-slate-700 px-1.5 py-0.5">/ Search</span>
          <span className="rounded-md border border-slate-300 dark:border-slate-700 px-1.5 py-0.5">N Notifications</span>
        </div>

        <div ref={notificationRef} className="relative">
          <button
            type="button"
            onClick={onToggleNotifications}
            className="relative p-2.5 rounded-xl border border-slate-300/70 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
            aria-label={showNotifications ? "Close notifications" : "Open notifications"}
            aria-expanded={showNotifications}
            aria-controls="notifications-panel"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full bg-rose-500 text-white text-xs grid place-items-center px-1">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              id="notifications-panel"
              role="dialog"
              aria-label="Notifications"
              className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl p-3"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</p>
                <button
                  type="button"
                  onClick={onMarkAllNotificationsRead}
                  className="text-xs font-medium text-sky-700 dark:text-sky-300 hover:underline"
                >
                  Mark all as read
                </button>
              </div>

              {notifications.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 px-3 py-5 text-center text-xs text-slate-500">
                  No notifications right now.
                </div>
              ) : (
                <ul className="space-y-2">
                  {notifications.map((item) => (
                    <li
                      key={item.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.title}</p>
                        {item.unread ? <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" /> : null}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              )}

              {unreadNotifications.length === 0 && notifications.length > 0 ? (
                <p className="mt-2 text-[11px] text-emerald-600 dark:text-emerald-400">All caught up.</p>
              ) : null}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="p-2.5 rounded-xl border border-slate-300/70 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <SunMedium size={18} /> : <MoonStar size={18} />}
        </button>

        <button
          type="button"
          className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-sm font-semibold"
          aria-label="Open profile"
        >
          KS
        </button>
      </div>
    </header>
  );
});

export default Navbar;
