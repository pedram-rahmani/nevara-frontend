const categories = [
  {
    title: "کلینیک و مطب",
    description: "پیدا کردن پزشک و رزرو نوبت حضوری",
    icon: "✚",
  },
  {
    title: "مشاوره آنلاین",
    description: "مشورت با پزشک در زمان مناسب",
    icon: "◉",
  },
  {
    title: "آزمایشگاه",
    description: "سفارش آزمایش و دریافت نتیجه",
    icon: "⌁",
  },
  {
    title: "داروخانه",
    description: "سفارش دارو و دریافت یا تحویل",
    icon: "＋",
  },
];

export function ServiceCategories() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">خدمات NEVARA</p>
          <h2 className="mt-3 text-3xl font-black text-content sm:text-4xl">
            هر نوع خدمت سلامت، در یک مسیر
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article
              key={category.title}
              className="rounded-3xl border border-border bg-surface-elevated p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-xl"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-xl text-primary">
                {category.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold text-content">
                {category.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-content-muted">
                {category.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
