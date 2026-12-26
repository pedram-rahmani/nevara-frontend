import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xl font-black text-content">
            NEVARA
          </p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-content-muted">
            پلتفرم جامع خدمات سلامت برای دسترسی ساده‌تر به مراکز درمانی
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <Link href="/about" className="text-content-muted hover:text-primary">
            درباره ما
          </Link>
          <Link href="/contact" className="text-content-muted hover:text-primary">
            تماس با ما
          </Link>
          <Link href="/faq" className="text-content-muted hover:text-primary">
            پرسش‌های متداول
          </Link>
          <Link href="/privacy" className="text-content-muted hover:text-primary">
            حریم خصوصی
          </Link>
        </div>

        <p className="text-sm text-content-muted md:text-left">
          © NEVARA
        </p>
      </div>
    </footer>
  );
}
