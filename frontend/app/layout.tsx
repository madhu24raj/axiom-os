import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axiom OS — The VC Brain",
  description:
    "Merit-based venture pipeline: live GitHub network sourcing, 3-axis screening, trust-traced memos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
