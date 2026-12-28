const steps = [
  {
    number: "۰۱",
    title: "جستجو کنید",
    description: "مرکز، پزشک یا خدمت موردنظر را با فیلترهای ساده پیدا کنید.",
    icon: "M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm6-2 4 4",
  },
  {
    number: "۰۲",
    title: "زمان را انتخاب کنید",
    description: "زمان آزاد مناسب را از برنامه کاری ارائه‌دهنده انتخاب کنید.",
    icon: "M7 3v3M17 3v3M4 9h16M5 5h14v16H5V5Zm4 8h2m3 0h2m-7 4h2m3 0h2",
  },
  {
    number: "۰۳",
    title: "نوبت را مدیریت کنید",
    description: "نوبت را ثبت کنید و تغییرات و یادآوری‌ها را در حساب خود ببینید.",
    icon: "M8 4h8l3 3v13H5V4h3Zm2 0v5h6V4M9 14h6m-6 3h4",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-surface-muted px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">ساده و شفاف</p>
          <h2 className="mt-3 text-3xl font-black text-content sm:text-4xl">
            رزرو نوبت، در سه مرحله
          </h2>
          <p className="mt-4 text-base leading-8 text-content-muted">
            از جستجو تا مدیریت نوبت، یک مسیر روشن و قابل‌فهم پیش روی شماست.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.number} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-on-primary shadow-lg shadow-primary/20">
                  {step.number}
                </span>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-border md:block"
                  />
                )}
              </div>

              <article className="mt-5 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="size-6"
                  >
                    <path d={step.icon} />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-bold text-content">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-content-muted">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
