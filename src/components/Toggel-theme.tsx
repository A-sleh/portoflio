"use client";

import { useAppContext } from "@/context/app-context";
import { GoMoon } from "react-icons/go";
import { IoSunnyOutline } from "react-icons/io5";

const ICON_SIZE = 40;

export default function ToggleTheme() {
  const { toggel_current_theme, current_theme } = useAppContext();
  return (
    <>
      <button onClick={toggel_current_theme}>
        {current_theme == "light" ? (
          <IoSunnyOutline
            size={ICON_SIZE}
            className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"
          />
        ) : (
          <GoMoon
            size={ICON_SIZE}
            className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"
          />
        )}
      </button>
    </>
  );
}
