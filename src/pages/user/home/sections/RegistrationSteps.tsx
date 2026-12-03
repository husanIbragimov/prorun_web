import { useT } from '@/shared/i18n/useT'

export function RegistrationSteps() {
  const { steps } = useT().home

  return (
    <section className="page-container" aria-label={steps.label}>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-card border bg-card px-7 py-5">
        <span className="text-[15px] font-bold">{steps.title}</span>
        <ol className="contents">
          {steps.items.map((step, index) => (
            <li key={step} className="flex items-center gap-3 text-[15px] text-body">
              <span className="flex size-8 items-center justify-center rounded-full bg-secondary font-bold text-secondary-foreground">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
