import Link from "next/link";
import Button from "../shared/Button";
import Logo from "../Logo";

import { IoSunnyOutline } from "react-icons/io5";
import { GoMoon } from "react-icons/go";
import { MdLanguage } from "react-icons/md";

const ICON_SIZE = 40;

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center p-2 py-1 border-b dark:border-white">
      <Logo />
      <div className="flex gap-2">
        <div className=" hidden md:flex gap-2">
          <button>
            <MdLanguage size={ICON_SIZE} className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"/>
          </button>
          <button>
            <IoSunnyOutline size={ICON_SIZE} className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"/>
          </button>
        </div>
        <Button className="ml-4" variant="outline">
          Get in tuch
        </Button>
      </div>
    </nav>
  );
}
