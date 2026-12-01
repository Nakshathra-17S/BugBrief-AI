import { useState } from 'react';
import {
  AlertOctagon,
  ArrowUpCircle,
  CheckCircle2,
  CircleDot,
  Clock,
  Info,
  MinusCircle,
} from 'lucide-react';
import {
  BugPriority,
  BugStatus,
  DATA_SOURCE,
  SAMPLE_BUGS,
  STATUS_FILTERS,
  StatusFilter,
} from '../data/sampleBugs';

function PriorityIndicator({ priority }: { priority: BugPriority }) {
  if (priority === 'Critical') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 whitespace-nowrap">
        <AlertOctagon className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />
        Critical priority
      </span>
    );
  }

  if (priority === 'High') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 whitespace-nowrap">
        <ArrowUpCircle className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
        High priority
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 whitespace-nowrap">
      <MinusCircle className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
      Medium priority
    </span>
  );
}

function StatusIndicator({ status }: { status: BugStatus }) {
  if (status === 'Open') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 whitespace-nowrap">
        <CircleDot className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
        Open
      </span>
    );
  }

  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 whitespace-nowrap">
        <Clock className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
        In Progress
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 whitespace-nowrap">
      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
      Resolved
    </span>
  );
}

export function SampleReport() {
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('All');

  // Compute summary metrics from the local sample data
  const totalBugsCount = SAMPLE_BUGS.length;
  const criticalCount = SAMPLE_BUGS.filter((bug) => bug.priority === 'Critical').length;
  const resolvedCount = SAMPLE_BUGS.filter((bug) => bug.status === 'Resolved').length;

  // Filter tickets based on the active filter tab
  const filteredBugs =
    selectedStatus === 'All'
      ? SAMPLE_BUGS
      : SAMPLE_BUGS.filter((bug) => bug.status === selectedStatus);

  return (
    <section id="sample-report" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header and unboxed metadata */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Sample weekly bug report
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span>{DATA_SOURCE} Workspace</span>
              <span aria-hidden="true">·</span>
              <span>Weekly Digest</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-700">
                {totalBugsCount} bugs, {criticalCount} critical, {resolvedCount} resolved
              </span>
            </div>
          </div>

          {/* Interactive status filter tabs */}
          <div
            role="group"
            aria-label="Filter sample tickets by status"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-slate-200 bg-slate-50 p-1 lg:self-auto"
          >
            {STATUS_FILTERS.map((status) => {
              const isActive = selectedStatus === status;
              const count =
                status === 'All'
                  ? SAMPLE_BUGS.length
                  : SAMPLE_BUGS.filter((bug) => bug.status === status).length;

              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{status}</span>
                  <span
                    className={`ml-1.5 font-mono text-xs tabular-nums ${
                      isActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary metrics strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-4">
            <p className="text-xs font-medium text-slate-500">Bugs in report</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
              {totalBugsCount} bugs
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs font-medium text-slate-500">Critical priority</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-red-700">
              {criticalCount} critical
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs font-medium text-slate-500">Completed this week</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-emerald-700">
              {resolvedCount} resolved
            </p>
          </div>
        </div>

        {/* Sample bug tickets table / list */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {/* Desktop table view */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th scope="col" className="px-6 py-3.5">
                    Ticket
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Issue summary
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Priority
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredBugs.map((bug) => (
                  <tr
                    key={bug.id}
                    className="transition-colors duration-150 hover:bg-slate-50/70"
                  >
                    <td className="px-6 py-5 align-top font-mono text-sm font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                      {bug.id}
                    </td>
                    <td className="px-6 py-5 align-top">
                      <p className="text-sm font-semibold text-slate-900">
                        {bug.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{bug.summary}</p>
                      <p className="mt-1.5 text-xs text-slate-500">
                        {bug.component} <span aria-hidden="true">·</span> Reported {bug.reportedDate}
                      </p>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <PriorityIndicator priority={bug.priority} />
                    </td>
                    <td className="px-6 py-5 align-top">
                      <StatusIndicator status={bug.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile card list view */}
          <div className="divide-y divide-slate-200 md:hidden">
            {filteredBugs.map((bug) => (
              <div key={bug.id} className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                    {bug.id}
                  </span>
                  <StatusIndicator status={bug.status} />
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {bug.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{bug.summary}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <PriorityIndicator priority={bug.priority} />
                  <span className="text-xs text-slate-500">
                    {bug.component} · {bug.reportedDate}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredBugs.length === 0 && (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-900">
                No sample tickets match the &ldquo;{selectedStatus}&rdquo; filter.
              </p>
              <button
                type="button"
                onClick={() => setSelectedStatus('All')}
                className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Show all sample tickets
              </button>
            </div>
          )}
        </div>

        {/* Required demonstration disclaimer */}
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <Info className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
          <p>
            These are sample tickets for demonstration. No real Jira data is connected yet.
          </p>
        </div>
      </div>
    </section>
  );
}
