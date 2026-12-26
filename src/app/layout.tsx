import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEVARA — پلتفرم جامع خدمات سلامت",
  description: "پلتفرم جامع خدمات سلامت برای کلینیک‌ها، پزشکان، آزمایشگاه‌ها و داروخانه‌ها",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
