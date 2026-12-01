import { ArrowDown, ArrowRight, CheckCircle2, Clock, CircleDot } from 'lucide-react';

interface HeroProps {
  onConnectJiraClick: () => void;
  onExploreSampleClick: () => void;
}

export function Hero({ onConnectJiraClick, onExploreSampleClick }: HeroProps) {
  return (
    <section id="top" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Left column: Value proposition and primary actions */}
        <div className="lg:col-span-6">
          <p className="text-sm font-medium text-blue-600">
            Weekly engineering bug summaries
          </p>

          <h1
            className="mt-3 font-bold tracking-tight text-slate-900 [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.1 }}
          >
            Your bugs. One clear report.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Connect your Jira workspace and turn scattered bug tickets into organized weekly reports.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onConnectJiraClick}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Connect Jira</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreSampleClick}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Explore sample report</span>
              <ArrowDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Built for product, QA, and engineering teams managing multi-project Jira backlogs.
          </p>
        </div>

        {/* Right column: Clean product preview sheet */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Weekly Digest Format
                </p>
                <h2 className="mt-1 text-base font-semibold text-slate-900">
                  Core Platform · Engineering Brief
                </h2>
              </div>
              <span className="font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                Nov 23 – 29
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs text-slate-500">Total tracked</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                  3
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Critical</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-red-600">
                  1
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Resolved</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-emerald-700">
                  1
                </p>
              </div>
            </div>

            <ul className="mt-5 divide-y divide-slate-200" aria-label="Brief preview highlights">
              <li className="flex items-center justify-between gap-4 py-3 first:pt-0">
                <div className="min-w-0">
                  <span className="font-mono text-xs font-medium text-slate-500">
                    BUG-102
                  </span>
                  <p className="truncate text-sm font-medium text-slate-900">
                    Payment page freezes
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap shrink-0">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  In Progress
                </span>
              </li>

              <li className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <span className="font-mono text-xs font-medium text-slate-500">
                    BUG-101
                  </span>
                  <p className="truncate text-sm font-medium text-slate-900">
                    Login fails with valid credentials
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 whitespace-nowrap shrink-0">
                  <CircleDot className="h-3.5 w-3.5" aria-hidden="true" />
                  Open
                </span>
              </li>

              <li className="flex items-center justify-between gap-4 py-3 last:pb-0">
                <div className="min-w-0">
                  <span className="font-mono text-xs font-medium text-slate-500">
                    BUG-103
                  </span>
                  <p className="truncate text-sm font-medium text-slate-900">
                    Profile image does not load
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Resolved
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
