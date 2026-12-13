import type { Metadata } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Shviraya Exports | Bringing Tradition to the World",
    template: "%s | Shviraya Exports",
  },
  description:
    "Shviraya Exports connects wholesale buyers with everyday imports and Indian goods, including spices, rice, handicrafts and home products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${youngSerif.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
