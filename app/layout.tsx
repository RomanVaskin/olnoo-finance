import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OLNOO Finance — финансирование, капитал, активы",
  description: "Подбор финансовых решений для бизнеса и частного капитала: кредитование, факторинг, лизинг, частное финансирование и проблемные активы.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
