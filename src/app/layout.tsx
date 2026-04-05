import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinanceHub - Personal Finance Dashboard",
  description: "Track your financial activity with an intuitive and beautifully designed finance dashboard. View balances, transactions, spending breakdowns, and insights.",
  keywords: ["finance", "dashboard", "personal finance", "expense tracker", "budget"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-950 text-slate-100 min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
