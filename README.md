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

برای actionهای واقعی از `Button` و برای navigation از `ButtonLink` استفاده شود. هر دو در `Button.tsx` هستند.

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

## Form controls

`Input`, `Select` و `Textarea` در `FormControls.tsx` قرار دارند و با React Hook Form سازگارند.

```tsx
<Input
  label="شماره موبایل"
  {...register("phone")}
  error={errors.phone?.message}
/>

<Select
  label="نوع خدمت"
  options={[
    { value: "clinic", label: "کلینیک" },
    { value: "lab", label: "آزمایشگاه" },
  ]}
  {...register("service")}
/>

<Textarea
  label="توضیحات"
  {...register("description")}
/>
```

برای validation، از Zod و React Hook Form استفاده شود. `error` فقط پیام خطا را دریافت می‌کند.

## Authentication forms

صفحه‌های ورود و ثبت‌نام از `AuthForms.tsx` استفاده می‌کنند.

Schemaهای validation در `src/lib/validation/auth.ts` قرار دارند و Regexهای مشترک در `AUTH_PATTERNS` تعریف شده‌اند.

فرم‌های موجود:

- مراجع: ورود و ثبت‌نام هر دو فقط با شماره موبایل و کد تایید
- کادر درمان: ورود با شماره موبایل و رمز عبور
- کادر درمان: ثبت‌نام با نام، شماره موبایل، کد نظام پزشکی، رمز عبور و تکرار رمز عبور

Validation در حالت `onChange` اجرا می‌شود و پیام‌ها در حین تایپ نمایش داده می‌شوند.

برای راهنمای هر input، prop `hint` را بدهید. راهنما هنگام focus به‌صورت dropdown با transition نرم نمایش داده می‌شود.

برای داروخانه و آزمایشگاه، ثبت‌نام باید یک flow جداگانه برای ارائه‌دهنده داشته باشد؛ نه فقط حساب کاربری کادر درمان.
این flow باید اطلاعات سازمان، نوع ارائه‌دهنده، مجوز، مدیر مسئول، شعبه و مدارک را شامل شود.

برای اتصال به API، callbackهای مناسب را به `LoginForm` یا `RegisterForm` بدهید:

```tsx
<LoginForm onPatientSubmit={async (values) => {
  await login(values);
}} onStaffLoginSubmit={async (values) => {
  await staffLogin(values);
}} onVerifyOtp={async ({ phone, otp }) => {
  await verifyOtp(phone, otp);
}} />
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

