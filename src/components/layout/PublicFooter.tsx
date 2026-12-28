import { ButtonLink } from "@/components/ui/ButtonLink";

const footerGroups = [
  {
    title: "خدمات",
    links: [
      ["جستجوی پزشک", "/search"],
      ["کلینیک‌ها", "/search?type=clinic"],
      ["آزمایشگاه‌ها", "/search?type=lab"],
      ["داروخانه‌ها", "/search?type=pharmacy"],
    ],
  },
  {
    title: "NEVARA",
    links: [
      ["درباره ما", "/about"],
      ["تماس با ما", "/contact"],
      ["پرسش‌های متداول", "/faq"],
      ["حریم خصوصی", "/privacy"],
    ],
  },
];

export function PublicFooter() {
  return (
    <footer className="bg-inverse px-4 py-12 text-on-inverse sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-on-inverse/15 pb-10 md:grid-cols-2 lg:grid-cols-[1.35fr_.65fr_.65fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-base font-black text-on-primary">
                N
              </span>
              <span className="text-xl font-black">NEVARA</span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-on-inverse/65">
              پلتفرم جامع خدمات سلامت برای پیدا کردن مراکز درمانی، رزرو نوبت و
              مدیریت خدمات سلامت.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/register" variant="inverse" size="sm">
                ایجاد حساب
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="outline"
                size="sm"
                className="border-on-inverse/20 text-on-inverse hover:bg-on-inverse/10"
              >
                تماس با پشتیبانی
              </ButtonLink>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-bold text-on-inverse">{group.title}</h2>
              <div className="mt-5 flex flex-col gap-3">
                {group.links.map(([label, href]) => (
                  <ButtonLink
                    key={label}
                    href={href}
                    variant="ghost"
                    size="sm"
                    className="justify-start px-0 text-on-inverse/65 hover:bg-transparent hover:text-on-inverse"
                  >
                    {label}
                  </ButtonLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-on-inverse/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© NEVARA — پلتفرم جامع خدمات سلامت</p>
          <p>تمامی حقوق محفوظ است</p>
        </div>
      </div>
    </footer>
  );
}
