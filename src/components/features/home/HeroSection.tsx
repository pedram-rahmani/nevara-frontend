import { AvailabilityCard } from "@/components/features/home/AvailabilityCard";
import { SearchBox } from "@/components/ui/SearchBox";

const quickSearches = ["پزشک عمومی", "دندانپزشک", "آزمایش خون", "مشاوره آنلاین"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-136 bg-[radial-gradient(circle_at_15%_15%,var(--primary-soft),transparent_32%),radial-gradient(circle_at_85%_20%,var(--primary-soft),transparent_28%)] opacity-70"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-content-muted shadow-sm">
            <span className="size-2 rounded-full bg-success" />
            دسترسی آسان به خدمات سلامت
          </div>

          <h1 className="mt-7 max-w-3xl text-4xl font-black leading-tight text-content sm:text-5xl lg:text-6xl">
            خدمات سلامت را
            <span className="text-primary"> سریع‌تر و ساده‌تر </span>
            پیدا کنید
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-content-muted sm:text-lg">
            کلینیک، پزشک، آزمایشگاه یا داروخانه را پیدا کنید، زمان مناسب را
            انتخاب کنید و نوبت خود را در چند دقیقه ثبت کنید.
          </p>

          <SearchBox
            variant="hero"
            className="mt-8"
            suggestions={quickSearches.map((label) => ({
              label,
              href: `/search?q=${encodeURIComponent(label)}`,
            }))}
          />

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

        <AvailabilityCard />
      </div>
    </section>
  );
}
