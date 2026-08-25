export function ProcessDiagram() {
  const steps = ["Problem", "Research", "Analysis", "Insight", "Solution", "Impact"];

  return (
    <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {steps.map((step, index) => (
        <div key={step} className="relative rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <span className="text-xs font-semibold text-[var(--accent)]">0{index + 1}</span>
          <p className="mt-2 text-sm font-semibold text-neutral-950 dark:text-neutral-50">{step}</p>
        </div>
      ))}
    </div>
  );
}
