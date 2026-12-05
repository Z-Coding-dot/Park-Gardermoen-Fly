interface BookingActionsProps {
  step: number
  onBack: () => void
  onNext: () => void
}

export function BookingActions({ step, onBack, onNext }: BookingActionsProps) {
  return (
    <div className="mt-7 flex justify-between gap-3">
      <button
        type="button"
        className="min-h-12 rounded-md border border-brand-navy px-5 font-bold text-brand-navy disabled:cursor-not-allowed disabled:opacity-40"
        onClick={onBack}
        disabled={step === 0}
      >
        Tilbake
      </button>
      <button
        type="button"
        className="min-h-12 rounded-md bg-brand-green px-5 font-bold text-white"
        onClick={onNext}
      >
        {step === 4 ? 'Se bestillingsoversikt' : 'Fortsett'}
      </button>
    </div>
  )
}
