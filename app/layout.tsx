import type { Metadata } from "next";
import { Header } from "@/components/Header";
import "@fontsource-variable/figtree";
import "@fontsource-variable/stix-two-text";
import "./globals.css";

// Runs before the page paints, so a saved dark theme does not flash light first.
const themeScript = `try{if(localStorage.getItem("icse-at-ease:theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export const metadata: Metadata = {
  title: { default: "ICSE at Ease · Class 10", template: "%s · ICSE at Ease" },
  description: "Revise ICSE Class 10 Mathematics and Physics formulas, and practise Mathematics questions chapter by chapter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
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
