import { ButtonLink } from "@/components/ui/ButtonLink";

const services = [
  {
    title: "مطب و کلینیک",
    description: "رزرو حضوری",
    icon: "M12 5v14M5 12h14",
  },
  {
    title: "مشاوره آنلاین",
    description: "جلسه از راه دور",
    icon: "M8 10h8M8 14h5M5 4h14v12H9l-4 4V4Z",
  },
  {
    title: "آزمایشگاه",
    description: "سفارش و نتیجه",
    icon: "M9 3h6M10 3v6l-4 8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-8V3M8 15h8",
  },
  {
    title: "داروخانه",
    description: "سفارش و تحویل",
    icon: "M7 3h10v4H7V3Zm-2 4h14v14H5V7Zm4 7h6m-3-3v6",
  },
];

export function AvailabilityCard() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-[2.5rem] bg-primary-soft/60 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface shadow-2xl shadow-content/10">
        <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-7">
          <div>
            <p className="text-xs font-semibold text-content-muted">
              خدمات امروز
            </p>
            <h2 className="mt-1 text-lg font-bold text-content">
              نوبت‌های در دسترس
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">
            <span className="size-1.5 rounded-full bg-success" />
            فعال
          </span>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <div className="rounded-2xl bg-primary-soft p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-primary">
                  نزدیک‌ترین نوبت
                </p>
                <p className="mt-2 text-xl font-black text-content">
                  امروز، ساعت ۱۶:۳۰
                </p>
                <p className="mt-2 text-xs leading-6 text-content-muted">
                  مشاوره عمومی با پزشک منتخب
                </p>
              </div>
              <ButtonLink href="/search" variant="primary" size="sm">
                مشاهده
              </ButtonLink>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex items-center gap-3 rounded-2xl border border-border p-3"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-primary">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="size-5"
                  >
                    <path d={service.icon} />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-content">
                    {service.title}
                  </p>
                  <p className="mt-1 text-xs text-content-muted">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ButtonLink
            href="/search"
            variant="ghost"
            size="sm"
            className="mt-5 w-full border border-border text-content hover:bg-surface-hover"
          >
            مشاهده همه خدمات
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
