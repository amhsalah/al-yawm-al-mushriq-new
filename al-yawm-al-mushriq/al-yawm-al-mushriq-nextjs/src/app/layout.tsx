import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "اليوم المشرق — مكتبة وقرطاسية | المدينة المنورة",
  description:
    "متجر اليوم المشرق للكتب، الدفاتر، الأدوات المدرسية والمكتبية، الرسم والفنون، وباقات العودة الدراسية مع توصيل واستلام سريع في المدينة المنورة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-[family-name:var(--font-cairo)] antialiased bg-[#F7F6F2] text-[#132A4A]">
        {children}
      </body>
    </html>
  );
}
