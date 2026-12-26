import { ButtonLink } from "@/components/ui/ButtonLink";

export function ProviderCta() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-inverse px-6 py-10 text-on-inverse sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">
            برای مراکز درمانی
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            خدمات خود را در NEVARA مدیریت کنید
          </h2>
          <p className="mt-4 text-sm leading-7 text-on-inverse/75 sm:text-base">
            شعبه‌ها، پزشکان، خدمات، برنامه کاری و نوبت‌ها در یک پنل یکپارچه
          </p>
        </div>
        <ButtonLink
          href="/register"
          variant="inverse"
          size="lg"
          className="mt-8 lg:mt-0"
        >
          ثبت مرکز درمانی
        </ButtonLink>
      </div>
    </section>
  );
}
