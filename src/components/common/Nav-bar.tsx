import { Suspense } from "react"
;
import ToggleTheme from "@/components/Toggel-theme";
import Button from "../shared/Button";
import Logo from "../Logo";

import ToggleLanguage from "../Toggle-language";
import ToggelOpenSidebar from "../Toggel-open-sidebar";

export default function NavBar() {
  return (
    <nav className="nav flex md:flex-col lg:flex-row justify-between items-center px-6 border-b dark:border-white sticky top-0">
      <Suspense
        fallback={
          <div className="w-32 h-8 md:h-10 my-3 md:my-5 bg-gray-200 rounded-md animate-pulse" />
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
      <ToggelOpenSidebar />
    </nav>
  );
}
