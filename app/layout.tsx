import type { Metadata } from "next";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ICSE at Ease · Class 10 Mathematics", template: "%s · ICSE at Ease" },
  description: "Revise formulas and practise ICSE Class 10 Mathematics questions, chapter by chapter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="wrap flex-1 py-10 sm:py-14">{children}</main>
        <footer className="no-print border-t border-line py-6 text-sm text-muted">
          <div className="wrap">ICSE at Ease · An independent study aid, not affiliated with CISCE.</div>
        </footer>
      </body>
    </html>
  );
}
