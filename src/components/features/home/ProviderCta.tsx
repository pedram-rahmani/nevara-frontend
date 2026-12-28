import { ButtonLink } from "@/components/ui/ButtonLink";

export function ProviderCta() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-border bg-inverse">
        <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:px-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary">
              برای مراکز درمانی
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-on-inverse sm:text-4xl">
              خدمات خود را در NEVARA مدیریت کنید
            </h2>
            <p className="mt-4 text-sm leading-7 text-on-inverse/70 sm:text-base">
              شعبه‌ها، پزشکان، خدمات، برنامه کاری و نوبت‌ها را در یک پنل
              یکپارچه مدیریت کنید.
            </p>
          </div>
          <ButtonLink
            href="/register"
            variant="inverse"
            size="lg"
            className="w-full sm:w-auto"
          >
            ثبت مرکز درمانی
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
