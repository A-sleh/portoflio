"use client";

import { useAppContext } from "@/context/app-context";
import { CgMenuGridR } from "react-icons/cg";

export default function ToggelOpenSidebar() {
  const { toggel_open_sidebar } = useAppContext();

  return (
    <button className="md:hidden" onClick={toggel_open_sidebar}>
      <CgMenuGridR
        size={45}
        className="p-2 rounded-full hover:bg-primary hover:text-white cursor-pointer transition-all"
      />
    </button>
  );
}
