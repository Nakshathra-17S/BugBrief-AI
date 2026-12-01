export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-slate-900">BugBrief AI</p>
          <p className="mt-1 text-xs text-slate-500">
            Frontend prototype for automated Jira weekly bug reporting.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-slate-600">
          <a
            href="#how-it-works"
            className="transition-colors hover:text-slate-900 whitespace-nowrap"
          >
            How it works
          </a>
          <a
            href="#sample-report"
            className="transition-colors hover:text-slate-900 whitespace-nowrap"
          >
            Sample report
          </a>
        </div>
      </div>
    </footer>
  );
}
