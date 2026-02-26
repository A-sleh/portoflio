"use client";

import { Courier_Prime } from "next/font/google";
import { assets } from "@/assets/index";
import Image from "next/image";
import Link from "next/link";
import { useAppContext } from "@/context/app-context";

const courier_Prime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function Logo() {
  const { current_theme } = useAppContext();
  return (
    <Link
      href="/"
      className={`text-2xl md:text-5xl lg:text-3xl font-bold relative flex items-center font-400 -translate-x-4 ${courier_Prime.className}`}
    >
      <Image
        src={
          current_theme == "dark"
            ? assets.logo_dark_mode
            : assets.logo_light_mode
        }
        alt="icon"
        className="translate-x-2 w-14 md:w-22 lg:w-16"
      />
      <span className="absolute text-primary text-[1.1rem] md:text-[1.9rem] lg:text-[1.4rem] top-2 md:top-4 lg:top-2 -right-3 md:-right-5 lg:-right-3">
        3
      </span>
      ASLEH
    </Link>
  );
}
