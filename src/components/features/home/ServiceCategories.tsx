import { ButtonLink } from "@/components/ui/ButtonLink";

const categories = [
  {
    title: "کلینیک و مطب",
    description: "پزشک مناسب را پیدا کنید و نوبت حضوری رزرو کنید.",
    href: "/search?type=clinic",
    icon: "M12 5v14M5 12h14",
  },
  {
    title: "مشاوره آنلاین",
    description: "از پزشک موردنظر در زمان مناسب مشاوره دریافت کنید.",
    href: "/search?type=online",
    icon: "M8 10h8M8 14h5M5 4h14v12H9l-4 4V4Z",
  },
  {
    title: "آزمایشگاه",
    description: "آزمایش را انتخاب کنید، نمونه گیری و نتیجه را پیگیری کنید.",
    href: "/search?type=lab",
    icon: "M9 3h6M10 3v6l-4 8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-8V3M8 15h8",
  },
  {
    title: "داروخانه",
    description: "دارو را جستجو کنید و تحویل یا ارسال را انتخاب کنید.",
    href: "/search?type=pharmacy",
    icon: "M7 3h10v4H7V3Zm-2 4h14v14H5V7Zm4 7h6m-3-3v6",
  },
];

export function ServiceCategories() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary">خدمات NEVARA</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-content sm:text-4xl">
              هر نوع خدمت سلامت، در یک مسیر
            </h2>
          </div>
          <ButtonLink href="/search" variant="outline" size="sm">
            مشاهده همه خدمات
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article
              key={category.title}
              className="group rounded-3xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-content/5"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-6"
                >
                  <path d={category.icon} />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-bold text-content">
                {category.title}
              </h3>
              <p className="mt-2 min-h-14 text-sm leading-7 text-content-muted">
                {category.description}
              </p>
              <ButtonLink
                href={category.href}
                variant="ghost"
                size="sm"
                className="mt-4 px-0 text-primary hover:bg-transparent"
              >
                شروع کنید
                <span aria-hidden="true" className="text-lg">←</span>
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
