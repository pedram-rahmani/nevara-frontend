const steps = [
  {
    number: "۱",
    title: "جستجو کنید",
    description: "مرکز، پزشک یا خدمت موردنظر را پیدا کنید.",
  },
  {
    number: "۲",
    title: "زمان را انتخاب کنید",
    description: "زمان آزاد مناسب خود را از برنامه کاری انتخاب کنید.",
  },
  {
    number: "۳",
    title: "نوبت خود را مدیریت کنید",
    description: "نوبت را ثبت کنید و همه وضعیت‌ها را در حساب خود ببینید.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-surface-muted px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-black text-content sm:text-4xl">
          رزرو نوبت، در سه مرحله
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-3xl bg-surface p-6 shadow-sm sm:p-8"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-inverse text-lg font-black text-on-inverse">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-bold text-content">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-content-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
