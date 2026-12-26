import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-inverse px-4 py-20 text-on-inverse sm:px-6 sm:py-28 lg:px-8 lg:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,.18),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(99,102,241,.18),transparent_35%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-primary sm:text-base">
            سلامت، نزدیک‌تر از همیشه
          </p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
            همه خدمات سلامت،
            <span className="block text-primary">در یکجا</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-on-inverse/75 sm:text-lg">
            کلینیک‌ها، پزشکان، آزمایشگاه‌ها و داروخانه‌ها را پیدا کنید و نوبت
            خود را به‌سادگی رزرو کنید.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-on-primary transition-transform hover:-translate-y-0.5 hover:bg-primary-hover"
            >
              شروع جستجو
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-2xl border border-on-inverse/20 px-6 py-3.5 text-sm font-bold text-on-inverse transition-colors hover:bg-on-inverse/10"
            >
              ایجاد حساب کاربری
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
