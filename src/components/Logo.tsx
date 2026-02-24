import { Courier_Prime } from "next/font/google";
import { assets } from "@/assets/index";
import Image from "next/image";
import Link from "next/link";

const courier_Prime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function Logo() {
  return (
    <Link
      href="/"
      className={`text-3xl font-bold relative flex items-center font-400 ${courier_Prime.className}`}
    >
      <Image
        src={assets.logo_light_mode}
        alt="icon"
        width={80}
        className="translate-x-3"
      />
      <span className="absolute text-primary text-[1.4rem] top-4 -right-3">
        3
      </span>
      ASLEH
    </Link>
  );
}
