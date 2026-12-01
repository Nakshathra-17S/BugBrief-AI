import { FileSpreadsheet, Link2, SlidersHorizontal } from 'lucide-react';

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: typeof Link2;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Connect your Jira workspace',
    description:
      'Link your organization’s Jira site so BugBrief AI can read bug tickets from your selected engineering projects.',
    icon: Link2,
  },
  {
    number: '02',
    title: 'Choose the bugs you want to track',
    description:
      'Scope your brief by project, priority level, or workflow status so each report stays focused on what matters.',
    icon: SlidersHorizontal,
  },
  {
    number: '03',
    title: 'Receive your automated report',
    description:
      'Get a clean weekly summary highlighting critical issues, active fixes, and resolved bugs for your team.',
    icon: FileSpreadsheet,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            From scattered tickets to a weekly brief in three steps
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed so every team in your company can review bug status without digging through Jira filters.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold tabular-nums text-blue-600">
                      {step.number}
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
