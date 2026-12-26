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

## Button components

برای actionهای واقعی از `Button` و برای navigation از `ButtonLink` استفاده شود.

```tsx
<Button variant="primary">ثبت‌نام</Button>
<Button variant="danger">حذف</Button>
<Button variant="success">تایید</Button>
<Button variant="pending">در انتظار</Button>
<Button variant="outline">لغو</Button>
<Button variant="ghost">بستن</Button>
<ButtonLink href="/register" variant="primary">
  ایجاد حساب
</ButtonLink>
```

Variantهای آماده:

```text
primary
secondary
outline
ghost
inverse
danger
success
warning
info
pending
```

برای stateهای loading از `isLoading` استفاده شود:

```tsx
<Button isLoading>در حال ارسال...</Button>
```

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
bg-pending
text-on-pending
text-success
text-danger
text-warning
text-info
```

حالت روشن و تاریک از متغیرهای CSS تغییر می‌کنند؛ در componentها نیازی به `dark:` نیست.

