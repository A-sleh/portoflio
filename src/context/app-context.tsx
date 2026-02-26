"use client";

import { createContext, useCallback, useContext, useState } from "react";

interface AppContextType {
  current_lang: "ar" | "en";
  current_theme: "dark" | "light";
  openSideBare: boolean;
  toggel_current_lang: () => void;
  toggel_current_theme: () => void;
  toggel_open_sidebar: () => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [current_theme, setCurrent_theme] = useState<"dark" | "light">("dark");
  const [current_lang, setCurrent_lang] = useState<"ar" | "en">("en");
  const [openSideBare, setOpenSideBare] = useState<boolean>(false);

  const toggel_current_lang = useCallback(() => {
    setCurrent_lang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const toggel_current_theme = useCallback(() => {
    setCurrent_theme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const toggel_open_sidebar = useCallback(() => {
    setOpenSideBare((prev) => !prev);
  }, []);

  return (
    <AppContext.Provider
      value={{
        current_theme,
        openSideBare,
        current_lang,
        toggel_current_lang,
        toggel_current_theme,
        toggel_open_sidebar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
