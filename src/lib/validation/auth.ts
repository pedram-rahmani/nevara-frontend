import { z } from "zod";

export const AUTH_PATTERNS = {
  phone: /^09\d{9}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  fullName: /^[\p{L}\p{M}\s\u200c]+$/u,
} as const;

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

const phoneSchema = z
  .string()
  .trim()
  .transform(normalizeDigits)
  .pipe(
    z
      .string()
      .regex(
        AUTH_PATTERNS.phone,
        "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود",
      ),
  );

const passwordSchema = z
  .string()
  .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
  .regex(
    AUTH_PATTERNS.password,
    "رمز عبور باید حداقل یک حرف بزرگ، یک حرف کوچک و یک عدد داشته باشد",
  );

export const loginSchema = z.object({
  phone: phoneSchema,
  password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد")
      .max(60, "نام و نام خانوادگی نمی‌تواند بیش از ۶۰ کاراکتر باشد")
      .regex(
        AUTH_PATTERNS.fullName,
        "نام و نام خانوادگی فقط می‌تواند حروف و فاصله داشته باشد",
      ),
    phone: phoneSchema,
    password: passwordSchema,
    passwordConfirmation: z.string(),
  })
  .refine(
    ({ password, passwordConfirmation }) =>
      password === passwordConfirmation,
    {
      path: ["passwordConfirmation"],
      message: "تکرار رمز عبور با رمز عبور یکسان نیست",
    },
  );

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
