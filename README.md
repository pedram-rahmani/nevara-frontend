# NEVARA Frontend

Frontend پلتفرم خدمات سلامت NEVARA، ساخته‌شده با Next.js و TypeScript.

## اجرا

```bash
npm install
npm run dev
```

آدرس پیش‌فرض: `http://localhost:3000`

## دستورات

```bash
npm run lint
npm run build
```

## ساختار صفحات

صفحات در `src/app` و با Route Groups جدا شده‌اند:

```text
(public)       صفحات عمومی و رزرو
(auth)         ورود، ثبت‌نام و دعوت
(patient)      پنل بیمار
(organization) پنل سازمان و کارکنان
(practitioner) پنل پزشک
(platform)     پنل مدیر پلتفرم
```

هر صفحه فعلاً یک scaffold است و بعداً با UI، API و state واقعی تکمیل می‌شود.

## Hooks مشترک

- `useColorScheme` برای مدیریت حالت روشن و تاریک
- `useClickOutside` برای بستن popup و dropdown
- `useMediaQuery` برای واکنش به breakpointهای مرورگر
- `useDebouncedValue` برای جستجو و فیلترهای تأخیری

## Design Tokens

رنگ‌ها از کلاس‌های خام Tailwind استفاده نمی‌کنند. برای رنگ‌های جدید از tokenهای معنایی استفاده شود:

```text
bg-surface
bg-surface-muted
bg-surface-elevated
text-content
text-content-muted
border-border
bg-primary
hover:bg-primary-hover
text-on-primary
bg-primary-soft
text-success
text-danger
text-warning
text-info
```

برای رنگ‌های برند، scale `brand-50` تا `brand-950` در دسترس است. حالت روشن و تاریک از متغیرهای CSS تغییر می‌کنند؛ در componentها نیازی به `dark:` نیست.

