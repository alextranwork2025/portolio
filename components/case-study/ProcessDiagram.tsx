export function ProcessDiagram({ steps = ["Problem", "Research", "Analysis", "Insight", "Solution", "Impact"], variant = "grid" }: { steps?: string[]; variant?: "grid" | "flow" }) {
  if (variant === "flow") return <ol className="flex flex-col gap-1">
    {steps.map((step, index) => <li key={`${index}-${step}`} className="flex flex-col items-center gap-1">
      <div className="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)]">{index+1}</span>
        <p className="text-sm font-medium leading-6 text-neutral-950 dark:text-neutral-50">{step}</p>
      </div>
      {index !== steps.length-1 && <span aria-hidden="true" className="text-neutral-600 dark:text-neutral-400">↓</span>}
    </li>)}
  </ol>;
  return <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
    {steps.map((step, index) => <div key={step} className="relative rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <span className="text-xs font-semibold text-[var(--accent)]">0{index + 1}</span>
      <p className="mt-2 text-sm font-semibold text-neutral-950 dark:text-neutral-50">{step}</p>
    </div>)}
  </div>;
}
