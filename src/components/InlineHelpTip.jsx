import { CircleHelp } from "lucide-react";
import { memo } from "react";

const InlineHelpTip = memo(function InlineHelpTip({ text }) {
  return (
    <span className="relative inline-flex group align-middle">
      <button
        type="button"
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        aria-label="Section help"
      >
        <CircleHelp size={14} />
      </button>
      <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 w-56 -translate-x-1/2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        {text}
      </span>
    </span>
  );
});

export default InlineHelpTip;
