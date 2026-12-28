const steps = [
  {
    number: "۰۱",
    title: "جستجو کنید",
    description: "مرکز، پزشک یا خدمت موردنظر را با فیلترهای ساده پیدا کنید.",
  },
  {
    number: "۰۲",
    title: "زمان را انتخاب کنید",
    description: "زمان آزاد مناسب را از برنامه کاری ارائه‌دهنده انتخاب کنید.",
  },
  {
    number: "۰۳",
    title: "نوبت را مدیریت کنید",
    description: "نوبت را ثبت کنید و تغییرات و یادآوری‌ها را در حساب خود ببینید.",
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
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8"
            >
              <span className="text-5xl font-black text-primary-soft">
                {step.number}
              </span>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-content">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-content-muted">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-6 top-10 hidden h-px w-24 bg-border md:block"
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
