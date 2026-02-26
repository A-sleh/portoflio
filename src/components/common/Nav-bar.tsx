import ToggleTheme from "@/components/Toggel-theme";
import Button from "../shared/Button";
import Logo from "../Logo";

import { CgMenuGridR } from "react-icons/cg";
import ToggleLanguage from "../Toggle-language";
import { Suspense } from "react";

const ICON_SIZE = 40;

export default function NavBar() {
  return (
    <nav className="flex md:flex-col lg:flex-row justify-between items-center px-6 border-b dark:border-white">
      <Suspense
        fallback={
          <div className="w-32 h-10 my-5 bg-gray-200 rounded-md animate-pulse" />
        }
        children={<Logo />}
      />
      <div className="hidden md:flex gap-2 md:mb-3 lg:mb-0">
        <div className="flex gap-2">
          <ToggleLanguage />
          <ToggleTheme />
        </div>
        <Button className="ml-4" variant="solid">
          Get in tuch
        </Button>
      </div>
      <button className="md:hidden">
        <CgMenuGridR
          size={ICON_SIZE + 5}
          className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"
        />
      </button>
    </nav>
  );
}
