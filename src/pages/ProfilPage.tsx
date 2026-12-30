import { CheckIcon } from '../components/Icons';
import { ABOUT_CONTENT, PAGE_META, PROFIL_PAGE } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProfilPage() {
  usePageMeta(PAGE_META.profil);

  return (
    <>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <h1
              tabIndex={-1}
              className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
            >
              {PROFIL_PAGE.title}
            </h1>
            <p className="text-base leading-relaxed text-text-muted sm:text-lg">
              {PROFIL_PAGE.intro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
                {PROFIL_PAGE.historyHeading}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-text sm:text-lg">
                {PROFIL_PAGE.history}
              </p>
            </div>

            <div className="rounded-[12px] border border-primary/10 bg-surface p-6 shadow-soft lg:col-span-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                {ABOUT_CONTENT.visionLabel}
              </h2>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-primary sm:text-lg">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {PROFIL_PAGE.missionHeading}
            </h2>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {PROFIL_PAGE.mission.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3.5 rounded-[12px] border border-primary/10 bg-background p-6 shadow-soft"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-text sm:text-base">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {PROFIL_PAGE.valuesHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PROFIL_PAGE.values.map((value) => (
              <div
                key={value.title}
                className="rounded-[12px] border border-surface bg-surface/50 p-6 shadow-soft"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block h-1 w-8 rounded-full bg-accent"
                />
                <h3 className="text-lg font-bold tracking-tight text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
