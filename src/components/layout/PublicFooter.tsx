import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xl font-black text-slate-950">NEVARA</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500">
            پلتفرم جامع خدمات سلامت برای دسترسی ساده‌تر به مراکز درمانی
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <Link href="/about" className="text-slate-600 hover:text-cyan-700">
            درباره ما
          </Link>
          <Link href="/contact" className="text-slate-600 hover:text-cyan-700">
            تماس با ما
          </Link>
          <Link href="/faq" className="text-slate-600 hover:text-cyan-700">
            پرسش‌های متداول
          </Link>
          <Link href="/privacy" className="text-slate-600 hover:text-cyan-700">
            حریم خصوصی
          </Link>
        </div>

        <p className="text-sm text-slate-500 md:text-left">© NEVARA</p>
      </div>
    </footer>
  );
}
