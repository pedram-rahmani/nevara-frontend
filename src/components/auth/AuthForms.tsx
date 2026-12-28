"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/FormControls";
import {
  otpSchema,
  patientPhoneSchema,
  staffLoginSchema,
  staffRegisterSchema,
  type OtpValues,
  type PatientPhoneValues,
  type StaffLoginValues,
  type StaffRegisterValues,
} from "@/lib/validation/auth";

type AccountType = "patient" | "careTeam";

interface AuthCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

interface AuthFormProps {
  onPatientSubmit?: (values: PatientPhoneValues) => void | Promise<void>;
  onStaffLoginSubmit?: (values: StaffLoginValues) => void | Promise<void>;
  onStaffRegisterSubmit?: (
    values: StaffRegisterValues,
  ) => void | Promise<void>;
  onVerifyOtp?: (values: { phone: string; otp: string }) => void | Promise<void>;
}

function AuthCard({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthCardProps) {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-4 sm:px-6">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-surface shadow-2xl shadow-content/10 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="hidden flex-col justify-between bg-inverse p-10 text-on-inverse lg:flex">
          <BrandLogo inverse />
          <div>
            <p className="text-sm font-semibold text-primary">
              سلامت، نزدیک‌تر
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight">
              خدمات سلامت را
              <span className="block text-primary">ساده‌تر پیدا کنید</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-on-inverse/70">
              رزرو نوبت، مشاوره، آزمایش و خدمات داروخانه در یک پلتفرم یکپارچه.
            </p>
          </div>
          <p className="text-xs text-on-inverse/55">
            امن، سریع و قابل‌اعتماد
          </p>
        </aside>

        <div className="p-5 sm:p-7">
          <div>
            <p className="text-sm font-semibold text-primary">{eyebrow}</p>
            <h1 className="mt-2 text-2xl font-black text-content sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-content-muted">
              {description}
            </p>
          </div>

          <div className="mt-5">{children}</div>

          <div className="mt-5 border-t border-border pt-4 text-center text-sm text-content-muted">
            {footer}
          </div>
        </div>
      </section>
    </main>
  );
}

function AuthTabs({
  value,
  onChange,
}: {
  value: AccountType;
  onChange: (value: AccountType) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 rounded-2xl bg-surface-muted p-1.5">
      <Button
        type="button"
        variant={value === "patient" ? "primary" : "ghost"}
        size="sm"
        onClick={() => onChange("patient")}
        className="w-full"
      >
        مراجع
      </Button>
      <Button
        type="button"
        variant={value === "careTeam" ? "primary" : "ghost"}
        size="sm"
        onClick={() => onChange("careTeam")}
        className="w-full"
      >
        کادر درمان
      </Button>
    </div>
  );
}

function OtpStep({
  phone,
  onVerifyOtp,
  onBack,
}: {
  phone: string;
  onVerifyOtp?: (values: { phone: string; otp: string }) => void | Promise<void>;
  onBack: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    mode: "onChange",
  });

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await onVerifyOtp?.({ phone, otp: values.otp });
      })}
      className="space-y-4"
      noValidate
    >
      <div className="rounded-2xl bg-primary-soft p-4 text-sm leading-7 text-content">
        کد تایید به شماره
        <strong className="mx-1 text-primary">{phone}</strong>
        ارسال شد.
      </div>

      <Input
        label="کد تایید"
        placeholder="۶ رقم"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        required
        hint="کد ۶ رقمی پیامک شده را وارد کنید."
        error={errors.otp?.message}
        {...register("otp")}
      />

      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="ghost" onClick={onBack}>
          تغییر شماره
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          تایید و ورود
        </Button>
      </div>
    </form>
  );
}

function PatientPhoneForm({
  onSubmit,
  onVerifyOtp,
}: {
  onSubmit?: (values: PatientPhoneValues) => void | Promise<void>;
  onVerifyOtp?: (values: { phone: string; otp: string }) => void | Promise<void>;
}) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<PatientPhoneValues>({
    resolver: zodResolver(patientPhoneSchema),
    mode: "onChange",
  });

  if (step === "otp") {
    return (
      <OtpStep
        phone={phone}
        onVerifyOtp={onVerifyOtp}
        onBack={() => setStep("phone")}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await onSubmit?.(values);
        setPhone(getValues("phone"));
        setStep("otp");
      })}
      className="space-y-4"
      noValidate
    >
      <Input
        label="شماره موبایل"
        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
        inputMode="tel"
        autoComplete="tel"
        required
        hint="شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود."
        error={errors.phone?.message}
        {...register("phone")}
      />

      <Button
        type="submit"
        size="lg"
        isLoading={isSubmitting}
        className="w-full"
      >
        ادامه
      </Button>
    </form>
  );
}

function StaffLoginForm({
  onSubmit,
}: {
  onSubmit?: (values: StaffLoginValues) => void | Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StaffLoginValues>({
    resolver: zodResolver(staffLoginSchema),
    mode: "onChange",
  });

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await onSubmit?.(values);
      })}
      className="space-y-4"
      noValidate
    >
      <Input
        label="شماره موبایل"
        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
        inputMode="tel"
        autoComplete="tel"
        required
        hint="شماره موبایل حساب کاری شما."
        error={errors.phone?.message}
        {...register("phone")}
      />

      <Input
        label="رمز عبور"
        type="password"
        placeholder="حداقل ۸ کاراکتر"
        autoComplete="current-password"
        required
        hint="رمز عبور حساب کاری شما."
        error={errors.password?.message}
        {...register("password")}
      />

      <Button
        type="submit"
        size="lg"
        isLoading={isSubmitting}
        className="w-full"
      >
        ورود به حساب کاری
      </Button>
    </form>
  );
}

function StaffRegisterForm({
  onSubmit,
}: {
  onSubmit?: (values: StaffRegisterValues) => void | Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StaffRegisterValues>({
    resolver: zodResolver(staffRegisterSchema),
    mode: "onChange",
  });

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await onSubmit?.(values);
      })}
      className="space-y-4"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="نام و نام خانوادگی"
          placeholder="نام کامل"
          autoComplete="name"
          required
          hint="نام کامل شما برای نمایش در پنل استفاده می‌شود."
          error={errors.fullName?.message}
          {...register("fullName")}
        />

        <Input
          label="شماره موبایل"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          inputMode="tel"
          autoComplete="tel"
          required
          hint="شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود."
          error={errors.phone?.message}
          {...register("phone")}
        />

        <Input
          label="کد نظام پزشکی"
          placeholder="مثلاً ۱۲۳۴۵"
          inputMode="numeric"
          autoComplete="off"
          required
          hint="کد نظام پزشکی خود را وارد کنید."
          error={errors.medicalCouncilCode?.message}
          {...register("medicalCouncilCode")}
        />

        <Input
          label="رمز عبور"
          type="password"
          placeholder="حداقل ۸ کاراکتر"
          autoComplete="new-password"
          required
          hint="حرف بزرگ، حرف کوچک و عدد داشته باشد."
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          label="تکرار رمز عبور"
          type="password"
          placeholder="رمز عبور را دوباره وارد کنید"
          autoComplete="new-password"
          required
          hint="باید دقیقاً با رمز عبور یکسان باشد."
          error={errors.passwordConfirmation?.message}
          {...register("passwordConfirmation")}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        isLoading={isSubmitting}
        className="w-full"
      >
        ساخت حساب کاری
      </Button>
    </form>
  );
}

export function LoginForm({
  onPatientSubmit,
  onStaffLoginSubmit,
  onVerifyOtp,
}: AuthFormProps) {
  const [accountType, setAccountType] = useState<AccountType>("patient");

  return (
    <AuthCard
      eyebrow="دوباره خوش آمدید"
      title="ورود به NEVARA"
      description="نوع حساب خود را انتخاب کنید و وارد شوید."
      footer={
        <>
          حساب کاربری ندارید؟{" "}
          <Link href="/register" className="font-bold text-primary">
            ثبت‌نام کنید
          </Link>
        </>
      }
    >
      <div className="space-y-4">
        <AuthTabs value={accountType} onChange={setAccountType} />
        {accountType === "patient" ? (
          <PatientPhoneForm
            onSubmit={onPatientSubmit}
            onVerifyOtp={onVerifyOtp}
          />
        ) : (
          <StaffLoginForm onSubmit={onStaffLoginSubmit} />
        )}
      </div>
    </AuthCard>
  );
}

export function RegisterForm({
  onPatientSubmit,
  onStaffRegisterSubmit,
  onVerifyOtp,
}: AuthFormProps) {
  const [accountType, setAccountType] = useState<AccountType>("patient");

  return (
    <AuthCard
      eyebrow="شروع استفاده"
      title="ساخت حساب NEVARA"
      description="نوع حساب خود را انتخاب کنید و اطلاعات لازم را تکمیل کنید."
      footer={
        <>
          قبلاً حساب دارید؟{" "}
          <Link href="/login" className="font-bold text-primary">
            وارد شوید
          </Link>
        </>
      }
    >
      <div className="space-y-4">
        <AuthTabs value={accountType} onChange={setAccountType} />
        {accountType === "patient" ? (
          <PatientPhoneForm
            onSubmit={onPatientSubmit}
            onVerifyOtp={onVerifyOtp}
          />
        ) : (
          <StaffRegisterForm onSubmit={onStaffRegisterSubmit} />
        )}
      </div>
    </AuthCard>
  );
}
