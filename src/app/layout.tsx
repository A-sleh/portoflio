import { Cabin } from "next/font/google";
import NavBar from "@/components/common/Nav-bar";
import "@/styles/globals.css";
import { Metadata } from "next";
import Logo from "@/assets/light-mode-logo.png";
import AppProvider from "@/context/app-context";
import { Suspense } from "react";
import SideBar from "@/components/common/Side-bare";

const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Abdulfatah Asleh - Frontend Engineer",
  description:
    "Abdulfatah Asleh's portfolio website showcasing frontend engineering skills and projects.",
  keywords: [
    "Abdulfatah Asleh",
    "Frontend Engineer",
    "React.js",
    "Next.js",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={
        cabin.className +
        "   dark:bg-[#232323] dark:text-white container mx-auto"
      }
    >
      <body>
        <AppProvider>
          <NavBar />
          <SideBar />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
