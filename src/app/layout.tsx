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
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var key = "nevara-color-scheme";
                var stored = localStorage.getItem(key);
                var dark = stored === "dark" ||
                  (stored !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
                document.documentElement.classList.toggle("dark", dark);
                document.documentElement.style.colorScheme = dark ? "dark" : "light";
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
