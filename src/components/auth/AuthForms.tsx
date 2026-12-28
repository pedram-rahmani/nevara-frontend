"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/FormControls";
import {
  loginSchema,
  registerSchema,
  type LoginValues,
  type RegisterValues,
} from "@/lib/validation/auth";

interface AuthFormProps<T> {
  onSubmit?: (values: T) => void | Promise<void>;
}

interface AuthCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

function AuthCard({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthCardProps) {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 shadow-2xl shadow-content/10 sm:p-8">
        <div>
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-black text-content">{title}</h1>
          <p className="mt-3 text-sm leading-7 text-content-muted">
            {description}
          </p>
        </div>

        <div className="mt-8">{children}</div>

        <div className="mt-7 border-t border-border pt-6 text-center text-sm text-content-muted">
          {footer}
        </div>
      </section>
    </main>
  );
}

export function LoginForm({ onSubmit }: AuthFormProps<LoginValues>) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  return (
    <AuthCard
      eyebrow="دوباره خوش آمدید"
      title="ورود به NEVARA"
      description="شماره موبایل و رمز عبور خود را وارد کنید."
      footer={
        <>
          حساب کاربری ندارید؟{" "}
          <Link href="/register" className="font-bold text-primary">
            ثبت‌نام کنید
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(async (values) => {
          await onSubmit?.(values);
        })}
        className="space-y-5"
        noValidate
      >
        <Input
          label="شماره موبایل"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          inputMode="tel"
          autoComplete="tel"
          required
          error={errors.phone?.message}
          {...register("phone")}
        />

        <Input
          label="رمز عبور"
          type="password"
          placeholder="حداقل ۸ کاراکتر"
          autoComplete="current-password"
          required
          error={errors.password?.message}
          {...register("password")}
        />

        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-content-muted">
            <input
              type="checkbox"
              className="size-4 rounded border-border accent-primary"
            />
            مرا به خاطر بسپار
          </label>
          <Link href="/forgot-password" className="font-semibold text-primary">
            فراموشی رمز عبور؟
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          isLoading={isSubmitting}
          className="w-full"
        >
          ورود به حساب
        </Button>
      </form>
    </AuthCard>
  );
}

export function RegisterForm({ onSubmit }: AuthFormProps<RegisterValues>) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  return (
    <AuthCard
      eyebrow="شروع استفاده"
      title="ساخت حساب NEVARA"
      description="برای رزرو نوبت و مدیریت خدمات سلامت، حساب خود را بسازید."
      footer={
        <>
          قبلاً حساب دارید؟{" "}
          <Link href="/login" className="font-bold text-primary">
            وارد شوید
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(async (values) => {
          await onSubmit?.(values);
        })}
        className="space-y-5"
        noValidate
      >
        <Input
          label="نام و نام خانوادگی"
          placeholder="نام کامل"
          autoComplete="name"
          required
          error={errors.fullName?.message}
          {...register("fullName")}
        />

        <Input
          label="شماره موبایل"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          inputMode="tel"
          autoComplete="tel"
          required
          error={errors.phone?.message}
          {...register("phone")}
        />

        <Input
          label="رمز عبور"
          type="password"
          placeholder="حداقل ۸ کاراکتر"
          autoComplete="new-password"
          required
          error={errors.password?.message}
          helperText="شامل حرف بزرگ، حرف کوچک و عدد"
          {...register("password")}
        />

        <Input
          label="تکرار رمز عبور"
          type="password"
          placeholder="رمز عبور را دوباره وارد کنید"
          autoComplete="new-password"
          required
          error={errors.passwordConfirmation?.message}
          {...register("passwordConfirmation")}
        />

        <Button
          type="submit"
          size="lg"
          isLoading={isSubmitting}
          className="w-full"
        >
          ساخت حساب کاربری
        </Button>
      </form>
    </AuthCard>
  );
}
