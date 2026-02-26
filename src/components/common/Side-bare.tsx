"use client";

import { createPortal } from "react-dom";
import { IoMdClose } from "react-icons/io";
import ToggleLanguage from "../Toggle-language";
import ToggleTheme from "../Toggel-theme";
import Button from "../shared/Button";
import { useAppContext } from "@/context/app-context";

export default function SideBar() {
  const { openSideBare, toggel_open_sidebar, current_lang } = useAppContext();
  return (
    <aside
      className="fixed w-full h-screen p-4 z-50 bg-[#ffffffb6] dark:bg-[#000000d0] top-0"
      style={{
        clipPath: `circle(${openSideBare ? '200% ' : '0px'} at top right)`,
        transition: "0.3s ease-in-out",
      }}
    >
      <div className="my-4 flex justify-between items-center">
        <button onClick={toggel_open_sidebar}>
          <IoMdClose size={30} className="font-bold hover:text-red-500 transition-all cursor-pointer" />
        </button>
        <div className="flex gap-2">
          <ToggleLanguage />
          <ToggleTheme />
        </div>
      </div>
      <Button variant="solid" className="w-full mx-2">
        Get in touch
      </Button>
    </aside>
  );
}
