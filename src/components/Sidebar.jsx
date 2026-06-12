import { BarChart3, LayoutDashboard, FileText, ShoppingCart, Users, Settings, X } from "lucide-react";
import { createElement, memo } from "react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Analytics", icon: BarChart3 },
  { label: "Reports", icon: FileText },
  { label: "Sales", icon: ShoppingCart },
  { label: "Customers", icon: Users },
  { label: "Settings", icon: Settings }
];

const Sidebar = memo(function Sidebar({ isOpen, onClose, activeSection, onSelectSection }) {
  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col border-r border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl">
        <div className="px-6 py-6 border-b border-slate-200/70 dark:border-slate-800">
          <h2 className="font-display text-xl tracking-tight text-slate-900 dark:text-white">PulseBoard</h2>
          <p className="text-sm text-slate-500 mt-1">Executive Command Center</p>
        </div>
        <nav className="p-4 space-y-2" aria-label="Sidebar navigation">
          {menuItems.map(({ label, icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => onSelectSection(label)}
              aria-current={activeSection === label ? "page" : undefined}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                activeSection === label
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-600/20"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              {createElement(icon, { size: 18 })}
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div
        className={`fixed inset-0 z-40 bg-slate-950/50 transition-opacity lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-white dark:bg-slate-950 border-r border-slate-200/70 dark:border-slate-800 p-4 transform transition-transform lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile sidebar"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl tracking-tight text-slate-900 dark:text-white">PulseBoard</h2>
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="space-y-2" aria-label="Mobile navigation">
          {menuItems.map(({ label, icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                onSelectSection(label);
                onClose();
              }}
              aria-current={activeSection === label ? "page" : undefined}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                activeSection === label
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-600/20"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              {createElement(icon, { size: 18 })}
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
});

export default Sidebar;
