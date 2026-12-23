import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bonnie Shop | เติมเกมออนไลน์",
  description: "ร้านเติมเกมออนไลน์ Bonnie Shop",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
