import { REGISTRATION_CONTENT } from '../data/content';
import { CheckIcon } from './Icons';

export function RegistrationSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const HeadingTag = headingAs;
  const StepHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section
      id="pendaftaran"
      className="scroll-mt-[72px] bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <HeadingTag
            tabIndex={headingAs === 'h1' ? -1 : undefined}
            className="text-2xl font-bold tracking-tight text-primary focus:outline-none sm:text-3xl"
          >
            {REGISTRATION_CONTENT.heading}
          </HeadingTag>
          <p className="text-base leading-relaxed text-text-muted">
            {REGISTRATION_CONTENT.intro}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-5">
          {REGISTRATION_CONTENT.steps.map((step, index) => {
            const isLast = index === REGISTRATION_CONTENT.steps.length - 1;
            return (
              <li
                key={step.number}
                className="relative flex flex-row items-start gap-4 md:flex-col md:gap-0"
              >
                {/* Connecting line on mobile (vertical) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-12 -bottom-6 w-px bg-primary/20 md:hidden"
                  />
                )}

                {/* Connecting line on desktop (horizontal) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:left-12 md:right-[-1.25rem] md:top-5 md:block md:h-px md:bg-primary/20"
                  />
                )}

                <span
                  className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-on-primary shadow-soft"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {step.number}
                </span>

                <div className="min-w-0 flex-1 pb-2 md:mt-5 md:pb-0">
                  <StepHeadingTag className="text-base font-bold text-primary sm:text-lg">
                    {step.title}
                  </StepHeadingTag>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 rounded-[12px] border border-primary/10 bg-surface p-6 shadow-soft sm:p-8">
          <StepHeadingTag className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
            {REGISTRATION_CONTENT.checklist.heading}
          </StepHeadingTag>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {REGISTRATION_CONTENT.checklist.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-[12px] border border-primary/10 bg-background px-4 py-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium text-text sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2 border-t border-primary/10 pt-5">
            <p className="text-sm font-medium leading-relaxed text-primary">
              {REGISTRATION_CONTENT.checklist.note}
            </p>
            <p className="text-sm leading-relaxed text-text-muted">
              {REGISTRATION_CONTENT.checklist.adminInfo}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
