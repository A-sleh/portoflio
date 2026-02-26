"use client";

import { useAppContext } from "@/context/app-context";
import { MdLanguage } from "react-icons/md";

const ICON_SIZE = 40;

export default function ToggleLanguage() {
  const { toggel_current_lang } = useAppContext();
  return (
    <button onClick={toggel_current_lang}>
      <MdLanguage
        size={ICON_SIZE}
        className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"
      />
    </button>
  );
}
