import Link from "next/link";

export function ProviderCta() {
  return (
    <section className="bg-white px-4 py-16 dark:bg-slate-950 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-cyan-950 px-6 py-10 text-white sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-cyan-300">
            برای مراکز درمانی
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            خدمات خود را در NEVARA مدیریت کنید
          </h2>
          <p className="mt-4 text-sm leading-7 text-cyan-100/80 sm:text-base">
            شعبه‌ها، پزشکان، خدمات، برنامه کاری و نوبت‌ها در یک پنل یکپارچه
          </p>
        </div>
        <Link
          href="/register"
          className="mt-8 inline-flex rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-cyan-950 transition-colors hover:bg-cyan-100 lg:mt-0"
        >
          ثبت مرکز درمانی
        </Link>
      </div>
    </section>
  );
}
