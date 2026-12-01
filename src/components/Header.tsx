import { FileText } from 'lucide-react';

interface HeaderProps {
  onConnectJiraClick: () => void;
}

export function Header({ onConnectJiraClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Brand mark with quiet unboxed Prototype label */}
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>BugBrief AI</span>
          </a>
          <span
            aria-label="Prototype stage"
            className="border-l border-slate-200 pl-3 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0"
          >
            Prototype
          </span>
        </div>

        {/* Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
        >
          <a
            href="#how-it-works"
            className="transition-colors duration-150 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
          >
            How it works
          </a>
          <a
            href="#sample-report"
            className="transition-colors duration-150 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
          >
            Sample report
          </a>
        </nav>

        {/* Primary header action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onConnectJiraClick}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Connect Jira
          </button>
        </div>
      </div>
    </header>
  );
}
