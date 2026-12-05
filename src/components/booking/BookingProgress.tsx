interface BookingProgressProps {
  steps: readonly string[]
  currentStep: number
}

export function BookingProgress({ steps, currentStep }: BookingProgressProps) {
  return (
    <aside className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="Bestillingsfremdrift">
      {steps.map((title, index) => (
        <div
          key={title}
          className={`flex min-w-max items-center gap-3 border-b-2 px-3 py-3 lg:min-w-0 lg:border-b-0 lg:border-l-2 ${
            index === currentStep
              ? 'border-brand-green text-brand-green'
              : 'border-brand-border text-brand-muted'
          }`}
        >
          <span className="grid size-7 place-items-center rounded-full border border-current text-xs font-bold">{index + 1}</span>
          <span className="text-sm font-semibold">{title}</span>
        </div>
      ))}
    </aside>
  )
}
