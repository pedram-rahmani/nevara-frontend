import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

const quickSearches = ["پزشک عمومی", "دندانپزشک", "آزمایش خون", "مشاوره آنلاین"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_15%_15%,var(--primary-soft),transparent_32%),radial-gradient(circle_at_85%_20%,var(--primary-soft),transparent_28%)] opacity-70"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-content-muted shadow-sm">
            <span className="size-2 rounded-full bg-success" />
            دسترسی آسان به خدمات سلامت
          </div>

          <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.25] text-content sm:text-5xl lg:text-6xl">
            خدمات سلامت را
            <span className="text-primary"> سریع‌تر و ساده‌تر </span>
            پیدا کنید
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-content-muted sm:text-lg">
            کلینیک، پزشک، آزمایشگاه یا داروخانه را پیدا کنید، زمان مناسب را
            انتخاب کنید و نوبت خود را در چند دقیقه ثبت کنید.
          </p>

          <form
            action="/search"
            className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-surface p-3 shadow-xl shadow-content/5 sm:flex-row"
          >
            <label className="flex min-w-0 flex-1 items-center gap-3 px-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-5 shrink-0 text-content-muted"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <span className="sr-only">جستجوی خدمات سلامت</span>
              <input
                name="q"
                type="search"
                placeholder="دکتر، کلینیک، آزمایش یا داروخانه..."
                className="w-full bg-transparent py-2 text-sm text-content outline-none placeholder:text-content-muted"
              />
            </label>
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              جستجو
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {quickSearches.map((item) => (
              <ButtonLink
                key={item}
                href={`/search?q=${encodeURIComponent(item)}`}
                variant="ghost"
                size="sm"
                className="border border-border bg-surface text-content-muted hover:text-primary"
              >
                {item}
              </ButtonLink>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
            <div>
              <strong className="block text-xl font-black text-content">+۱۲۰</strong>
              <span className="text-content-muted">مرکز درمانی</span>
            </div>
            <div>
              <strong className="block text-xl font-black text-content">+۸۵۰</strong>
              <span className="text-content-muted">پزشک و متخصص</span>
            </div>
            <div>
              <strong className="block text-xl font-black text-content">۲۴/۷</strong>
              <span className="text-content-muted">دسترسی به نوبت‌ها</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-primary-soft/60 blur-2xl" />
          <div className="relative rounded-[2rem] border border-border bg-surface p-5 shadow-2xl shadow-content/10 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-content-muted">
                  خدمات امروز
                </p>
                <p className="mt-1 text-lg font-bold text-content">
                  نوبت‌های در دسترس
                </p>
              </div>
              <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">
                فعال
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["مطب و کلینیک", "رزرو حضوری"],
                ["مشاوره آنلاین", "جلسه از راه دور"],
                ["آزمایشگاه", "سفارش و نتیجه"],
                ["داروخانه", "سفارش و تحویل"],
              ].map(([title, description], index) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border bg-surface-muted p-4"
                >
                  <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-black text-on-primary">
                    {index + 1}
                  </span>
                  <p className="mt-4 font-bold text-content">{title}</p>
                  <p className="mt-1 text-xs leading-6 text-content-muted">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-inverse p-5 text-on-inverse">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-on-inverse/70">نوبت نزدیک شما</p>
                  <p className="mt-1 font-bold">امروز، ساعت ۱۶:۳۰</p>
                </div>
                <ButtonLink href="/search" variant="inverse" size="sm">
                  مشاهده
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
