import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

const dmSans = DM_Sans({
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Sacrament Meeting Planner",
//   description: "Plan, organize, and view sacrament meeting details",
// };

export const metadata: Metadata = {
  title: {
    default: "Yain Huento | Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description: "Plan, organize, and view sacrament meeting details",
  metadataBase: new URL("https://sacrament-meetings-ruby-two.vercel.app"),
};

const today = new Date().toISOString().split("T")[0];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={dmSans.className}>
        <Header today={today} />
        <SessionProvider>{children}</SessionProvider>
        <Footer />
      </body>
    </html>
  );
}
