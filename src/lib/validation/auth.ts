import { z } from "zod";

export const AUTH_PATTERNS = {
  phone: /^09\d{9}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  fullName: /^[\p{L}\p{M}\s\u200c]+$/u,
  medicalCouncilCode: /^\d{5,8}$/,
  username: /^[A-Za-z][A-Za-z0-9_.]{2,29}$/,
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

export const patientPhoneSchema = z.object({
  phone: phoneSchema,
});

export const otpSchema = z.object({
  otp: z
    .string()
    .trim()
    .transform(normalizeDigits)
    .pipe(
      z
        .string()
        .regex(/^\d{6}$/, "کد تایید باید دقیقاً ۶ رقم باشد"),
    ),
});

export const staffLoginSchema = z.object({
  username: z
    .string()
    .trim()
    .regex(
      AUTH_PATTERNS.username,
      "نام کاربری باید با حرف شروع شود و ۳ تا ۳۰ کاراکتر باشد",
    ),
  password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
});

export const staffRegisterSchema = z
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
    username: z
      .string()
      .trim()
      .regex(
        AUTH_PATTERNS.username,
        "نام کاربری باید با حرف شروع شود و ۳ تا ۳۰ کاراکتر باشد",
      ),
    medicalCouncilCode: z
      .string()
      .trim()
      .regex(
        AUTH_PATTERNS.medicalCouncilCode,
        "کد نظام پزشکی باید ۵ تا ۸ رقم باشد",
      ),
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

export type PatientPhoneValues = z.infer<typeof patientPhoneSchema>;
export type OtpValues = z.infer<typeof otpSchema>;
export type StaffLoginValues = z.infer<typeof staffLoginSchema>;
export type StaffRegisterValues = z.infer<typeof staffRegisterSchema>;
